/* HAMSTER POP Graphics 6 (2026-12-28)
   2D 캔버스 게임에 3D 렌더링 기술 6가지를 우회 적용한다.
   우선순위 TOP3: 발광 오버레이(Emissive bloom) · 스테이지 톤 색보정(Color grading)
   · 파티클 캐시 밀도(Procedural instancing). 나머지도 가능한 범위에서 함께 적용:
   PBR-style 절차 질감/스페큘러, Planar reflection, Volumetric light.
   게임 로직·판정 색은 건드리지 않고 pointer-events:none 오버레이만 얹는다. */
(function(){
  "use strict";
  if(typeof document==="undefined"||!document.body)return;
  const VERSION="20261228-graphics6";
  const TECHNIQUES=["procedural-instancing","pbr-textures","planar-reflections","emissive-bloom","volumetric-light","color-grading"];
  const board=document.getElementById("board");
  const wrap=document.getElementById("boardWrap");
  if(!board||!wrap)return;

  const reduced=typeof matchMedia==="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData=!!(navigator.connection&&navigator.connection.saveData);
  let stored=null;try{stored=localStorage.getItem("hpGraphics6");}catch(e){}
  let enabled=stored!=="off";
  let quality=saveData?0:2; // 2=full, 1=reduced, 0=low
  let raf=0,lastTs=0,lastReflection=0,slowFrames=0,frameEma=16,frameNo=0;
  let reflectionUpdates=0,bloomUpdates=0,particleCount=0,webgl2=false,shaderOk=false;
  let gl=null,glProgram=null,glQuad=null,glInstances=null,glUniforms={},glAttribs={};
  let fallbackCtx=null;

  const reflection=document.createElement("canvas");
  reflection.className="gfx6-layer gfx6-reflection";reflection.setAttribute("aria-hidden","true");
  let webglCanvas=document.createElement("canvas");
  webglCanvas.className="gfx6-layer gfx6-webgl";webglCanvas.setAttribute("aria-hidden","true");
  [reflection,webglCanvas].forEach(el=>{el.style.position="absolute";el.style.pointerEvents="none";el.style.zIndex="2";});
  const grade=document.createElement("div");
  grade.className="gfx6-layer gfx6-grade";grade.setAttribute("aria-hidden","true");
  grade.style.position="absolute";grade.style.pointerEvents="none";grade.style.zIndex="2";
  const small=document.createElement("canvas");
  const reflectCtx=reflection.getContext("2d",{alpha:true});

  // 스테이지 톤: 레벨 구간마다 색보정 온도를 바꾼다. 판정 색 hue는 바꾸지 않고
  // 오버레이의 따뜻함/차가움과 비네트만 조절한다.
  function stageTone(){
    let level=0;
    try{level=Math.max(0,(window.__hpLevel?window.__hpLevel():0)|0);}catch(e){}
    const band=Math.floor(level/10)%5;
    return [
      {name:"meadow",warm:.52,cool:.30,vignette:.16,ray:.72},
      {name:"sunset",warm:.78,cool:.18,vignette:.20,ray:.92},
      {name:"forest",warm:.34,cool:.42,vignette:.22,ray:.62},
      {name:"palace",warm:.62,cool:.34,vignette:.24,ray:.80},
      {name:"night",warm:.24,cool:.68,vignette:.30,ray:.48}
    ][band];
  }

  function setBodyState(){
    document.body.classList.toggle("gfx6-on",enabled);
    document.body.dataset.gfx6=enabled?"on":"off";
    document.body.dataset.gfx6Webgl=webgl2?"2":(fallbackCtx?"fallback":"none");
    document.body.dataset.gfx6Instances=String(particleCount);
    document.body.dataset.gfx6Tone=stageTone().name;
    const btn=document.getElementById("gfx6Btn");
    if(btn){btn.textContent=enabled?"✨ 그래픽 ON":"✨ 그래픽 OFF";btn.setAttribute("aria-pressed",enabled?"true":"false");}
  }

  function syncGeometry(){
    const left=board.offsetLeft,top=board.offsetTop,w=board.clientWidth,h=board.clientHeight;
    if(!w||!h)return false;
    const dpr=Math.min(quality===2?1.35:1,window.devicePixelRatio||1);
    [reflection,webglCanvas,grade].forEach(el=>{
      el.style.left=left+"px";el.style.top=top+"px";
      el.style.width=w+"px";el.style.height=h+"px";
    });
    const rw=Math.max(2,Math.round(w*Math.min(1,dpr))),rh=Math.max(2,Math.round(h*Math.min(1,dpr)));
    if(reflection.width!==rw||reflection.height!==rh){reflection.width=rw;reflection.height=rh;lastReflection=0;}
    const gw=Math.max(2,Math.round(w*dpr)),gh=Math.max(2,Math.round(h*dpr));
    if(webglCanvas.width!==gw||webglCanvas.height!==gh){
      webglCanvas.width=gw;webglCanvas.height=gh;
      if(gl)gl.viewport(0,0,gw,gh);
    }
    return true;
  }

  function compile(type,src){
    const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){
      const log=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw new Error(log||"shader compile failed");
    }
    return sh;
  }
  function program(vs,fs){
    const p=gl.createProgram();
    gl.attachShader(p,compile(gl.VERTEX_SHADER,vs));
    gl.attachShader(p,compile(gl.FRAGMENT_SHADER,fs));
    gl.linkProgram(p);
    if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p)||"program link failed");
    return p;
  }

  const QUAD_VS=`#version 300 es
  layout(location=0) in vec2 aPos; out vec2 vUv;
  void main(){vUv=aPos*.5+.5;gl_Position=vec4(aPos,0.,1.);}`;
  // PBR-style 절차 질감(노이즈 노멀+roughness+GGX 근사), 볼류메트릭 광선,
  // 스테이지 톤 색보정(따뜻한 하이라이트/차가운 그림자/비네트)을 한 패스로 합성.
  const QUAD_FS=`#version 300 es
  precision highp float;
  in vec2 vUv; out vec4 frag;
  uniform float uTime; uniform vec2 uRes; uniform vec4 uTone; // warm, cool, vignette, ray
  float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
  float fbm(vec2 p){float v=0.,a=.55;for(int i=0;i<4;i++){v+=a*noise(p);p=p*2.03+11.7;a*=.5;}return v;}
  float heightAt(vec2 p){
    float grain=sin((p.x*34.+fbm(p*7.)*5.))* .5+.5;
    return fbm(p*vec2(18.,24.))*.72+grain*.28;
  }
  void main(){
    vec2 uv=vUv; vec2 p=uv; p.x*=uRes.x/max(uRes.y,1.);
    float t=uTime;
    // --- PBR textures (procedural): height -> normal, roughness map, GGX-ish specular
    float e=.012;
    float h=heightAt(p);
    float hx=heightAt(p+vec2(e,0.))-h;
    float hy=heightAt(p+vec2(0.,e))-h;
    vec3 N=normalize(vec3(-hx*2.4,-hy*2.4,1.));
    float roughness=clamp(.30+.48*fbm(p*13.+4.7),.22,.86);
    vec3 L=normalize(vec3(-.45+.18*sin(t*.23),.72,.62));
    vec3 V=vec3(0.,0.,1.); vec3 H=normalize(L+V);
    float ndh=max(dot(N,H),0.); float ndl=max(dot(N,L),0.);
    float a=roughness*roughness; float a2=a*a;
    float denom=ndh*ndh*(a2-1.)+1.;
    float D=a2/max(3.14159*denom*denom,.0001);
    float fres=.04+.96*pow(1.-max(dot(H,V),0.),5.);
    float spec=clamp(D*fres*ndl*.16,0.,.34);
    vec2 edgeD=min(uv,1.-uv);
    float edge=1.-smoothstep(0.,.16,min(edgeD.x,edgeD.y));
    float sheen=pow(max(0.,1.-abs((uv.x*.72+uv.y*.48)-(.62+.10*sin(t*.17)))),7.);
    vec3 pbr=vec3(1.,.86,.62)*spec*(.35+edge*.9)+vec3(1.,.94,.78)*sheen*.075;
    // --- Volumetric light: top-left god rays through dust
    vec2 src=vec2(.12,1.08);
    vec2 d=uv-src;
    float ang=atan(d.y,d.x);
    float rays=pow(max(0.,sin(ang*13.+fbm(uv*5.-t*.025)*4.2+t*.05)),3.);
    float shaft=rays*exp(-length(d)*1.55)*(1.-smoothstep(.12,1.05,uv.y));
    float dust=fbm(uv*vec2(9.,13.)+vec2(-t*.018,t*.011));
    vec3 volumetric=vec3(1.,.82,.52)*shaft*(.10+.16*dust)*uTone.w;
    // --- Emissive glints: sparse bright specks that read as bloom seeds
    float glint=smoothstep(.965,1.,noise(floor(uv*vec2(90.,120.))+floor(t*1.5)));
    vec3 emissive=vec3(1.,.88,.55)*glint*.20;
    // --- Color grading: stage tone split-tone + vignette (alpha overlay only)
    float lum=mix(uv.y,1.-length(uv-.5),.45);
    vec3 warm=vec3(1.,.62,.30)*uTone.x*smoothstep(.45,1.,lum)*.10;
    vec3 cool=vec3(.20,.42,.85)*uTone.y*(1.-smoothstep(.05,.72,lum))*.11;
    float vig=smoothstep(.42,.96,length((uv-.5)*vec2(1.08,1.22)))*uTone.z;
    vec3 col=pbr+volumetric+emissive+warm+cool;
    float alpha=clamp(max(max(col.r,col.g),col.b)*1.35+vig*.72,0.,.42);
    col=mix(col,vec3(.03,.05,.12),clamp(vig,0.,.72));
    frag=vec4(col,alpha);
  }`;
  const INST_VS=`#version 300 es
  layout(location=0) in vec2 aCorner;
  layout(location=1) in vec4 aSeed; // x,y,size,phase
  layout(location=2) in vec4 aStyle; // hue,speed,drift,shape
  uniform float uTime; uniform vec2 uRes; uniform float uDensity;
  out vec2 vLocal; out vec3 vColor; out float vAlpha; out float vShape;
  vec3 palette(float h){
    if(h<.25)return vec3(1.,.78,.30);
    if(h<.5)return vec3(.55,1.,.62);
    if(h<.75)return vec3(1.,.55,.78);
    return vec3(.55,.82,1.);
  }
  void main(){
    float t=uTime*aStyle.y+aSeed.w*6.28318;
    vec2 base=aSeed.xy;
    base.x+=sin(t*.7+aSeed.w*17.)*.018+aStyle.z*sin(uTime*.05+aSeed.w*9.);
    base.y=fract(base.y+uTime*.008*aStyle.y+aSeed.w);
    vec2 center=base*2.-1.;
    float tw=.55+.45*sin(t*2.3);
    float size=aSeed.z*(.65+.55*tw)*uDensity;
    vec2 offset=aCorner*size/max(uRes,vec2(1.))*2.;
    vLocal=aCorner; vColor=palette(aStyle.x); vShape=aStyle.w;
    vAlpha=(.22+.62*tw)*smoothstep(0.,.08,base.y)*(1.-smoothstep(.92,1.,base.y));
    gl_Position=vec4(center+offset,0.,1.);
  }`;
  const INST_FS=`#version 300 es
  precision highp float;
  in vec2 vLocal; in vec3 vColor; in float vAlpha; in float vShape; out vec4 frag;
  void main(){
    float d=length(vLocal);
    float circle=(1.-smoothstep(.08,1.,d));
    float diamond=(1.-smoothstep(.05,1.,abs(vLocal.x)+abs(vLocal.y)));
    float seed=(1.-smoothstep(.12,1.,length(vLocal*vec2(.72,1.25))));
    float shape=vShape<.34?circle:(vShape<.67?diamond:seed);
    float core=(1.-smoothstep(0.,.42,d));
    vec3 col=vColor*(.75+core*1.5)+vec3(1.,.96,.82)*core*.55; // emissive bloom core
    frag=vec4(col,shape*vAlpha);
  }`;

  function makeInstances(){
    // 파티클 캐시 밀도 우선: 한 번 만든 인스턴스 버퍼를 재사용하고,
    // 품질 저하 시에도 버퍼 재생성 없이 draw count만 줄인다.
    const max=quality===2?260:170;
    const data=new Float32Array(max*8);
    let s=20261228;
    const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
    for(let i=0;i<max;i++){
      const o=i*8;
      data[o]=rnd();data[o+1]=rnd();
      data[o+2]=2.2+Math.pow(rnd(),1.7)*7.5; // px radius-ish
      data[o+3]=rnd();
      data[o+4]=rnd();data[o+5]=.55+rnd()*1.15;
      data[o+6]=(rnd()-.5)*.05;data[o+7]=rnd();
    }
    particleCount=max;
    return data;
  }

  function initWebGL(){
    try{
      gl=webglCanvas.getContext("webgl2",{alpha:true,antialias:false,depth:false,stencil:false,powerPreference:"low-power"});
      if(!gl)throw new Error("WebGL2 unavailable");
      webgl2=true;
      const quadProg=program(QUAD_VS,QUAD_FS);
      const instProg=program(INST_VS,INST_FS);
      glProgram={quad:quadProg,inst:instProg};
      glQuad=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,glQuad);
      gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      glInstances=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,glInstances);
      gl.bufferData(gl.ARRAY_BUFFER,makeInstances(),gl.STATIC_DRAW);
      glUniforms={
        quadTime:gl.getUniformLocation(quadProg,"uTime"),
        quadRes:gl.getUniformLocation(quadProg,"uRes"),
        quadTone:gl.getUniformLocation(quadProg,"uTone"),
        instTime:gl.getUniformLocation(instProg,"uTime"),
        instRes:gl.getUniformLocation(instProg,"uRes"),
        instDensity:gl.getUniformLocation(instProg,"uDensity")
      };
      shaderOk=true;
    }catch(e){
      webgl2=false;shaderOk=false;gl=null;
      // WebGL 컨텍스트를 이미 얻은 캔버스에서는 2D 컨텍스트가 null일 수 있어 교체한다.
      const fb=document.createElement("canvas");
      fb.className=webglCanvas.className;fb.setAttribute("aria-hidden","true");
      fb.style.position="absolute";fb.style.pointerEvents="none";fb.style.zIndex="2";
      fb.style.left=webglCanvas.style.left;fb.style.top=webglCanvas.style.top;
      fb.style.width=webglCanvas.style.width;fb.style.height=webglCanvas.style.height;
      fb.width=webglCanvas.width;fb.height=webglCanvas.height;
      if(webglCanvas.parentNode)webglCanvas.parentNode.replaceChild(fb,webglCanvas);
      webglCanvas=fb;
      fallbackCtx=webglCanvas.getContext("2d",{alpha:true});
      particleCount=quality===2?150:90;
      if(typeof console!=="undefined")console.warn("[HAMSTER POP graphics6] WebGL2 fallback",e&&e.message);
    }
  }

  function drawWebGL(now){
    const t=reduced?12:now/1000;
    const tone=stageTone();
    if(gl&&shaderOk){
      gl.viewport(0,0,webglCanvas.width,webglCanvas.height);
      gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      // 1) PBR + volumetric + grading quad
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      gl.useProgram(glProgram.quad);
      gl.bindBuffer(gl.ARRAY_BUFFER,glQuad);
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);
      gl.uniform1f(glUniforms.quadTime,t);
      gl.uniform2f(glUniforms.quadRes,webglCanvas.width,webglCanvas.height);
      gl.uniform4f(glUniforms.quadTone,tone.warm,tone.cool,tone.vignette,tone.ray);
      gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
      // 2) Procedural instancing: cached particle instances, additive emissive bloom
      gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
      gl.useProgram(glProgram.inst);
      gl.bindBuffer(gl.ARRAY_BUFFER,glQuad);
      gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
      gl.bindBuffer(gl.ARRAY_BUFFER,glInstances);
      gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,0);gl.vertexAttribDivisor(1,1);
      gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.vertexAttribDivisor(2,1);
      gl.uniform1f(glUniforms.instTime,t);
      gl.uniform2f(glUniforms.instRes,webglCanvas.width,webglCanvas.height);
      gl.uniform1f(glUniforms.instDensity,quality===2?1:.78);
      const drawCount=quality===2?particleCount:Math.floor(particleCount*(quality===1?.62:.38));
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,drawCount);
      gl.vertexAttribDivisor(1,0);gl.vertexAttribDivisor(2,0);
      return;
    }
    if(!fallbackCtx)return;
    const ctx=fallbackCtx,w=webglCanvas.width,h=webglCanvas.height;
    ctx.clearRect(0,0,w,h);
    ctx.save();ctx.globalCompositeOperation="screen";
    for(let i=0;i<5;i++){
      const x=w*(.08+i*.13),grad=ctx.createLinearGradient(x,0,x+w*.42,h);
      grad.addColorStop(0,`rgba(255,214,140,${.10*tone.ray})`);grad.addColorStop(1,"rgba(255,214,140,0)");
      ctx.fillStyle=grad;ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x+w*.07,0);ctx.lineTo(x+w*.48,h);ctx.lineTo(x+w*.22,h);ctx.closePath();ctx.fill();
    }
    let s=987654321;const rnd=()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};
    const colors=["#ffd23f","#8dff9a","#ff8fb3","#8fd0ff"];
    for(let i=0;i<particleCount;i++){
      const x=rnd()*w,y=((rnd()+ (reduced?0:now/90000))%1)*h,r=1+rnd()*3.4;
      ctx.globalAlpha=.18+rnd()*.5;ctx.fillStyle=colors[i%4];
      ctx.shadowColor=colors[i%4];ctx.shadowBlur=9;
      ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
    }
    ctx.restore();
  }

  function drawReflectionAndBloom(now){
    if(!reflectCtx||!board.width||!board.height)return;
    const w=reflection.width,h=reflection.height,ctx=reflectCtx;
    ctx.clearRect(0,0,w,h);
    // Planar reflection: 보드 아래쪽을 평면 거울처럼 뒤집어 띠 단위로 반사.
    // 아래로 갈수록 진해지고 미세하게 흔들려 유리/물 표면처럼 보이게 한다.
    const strips=quality===0?8:14,bandH=h*.30,stripH=bandH/strips;
    ctx.save();ctx.globalCompositeOperation="screen";
    for(let i=0;i<strips;i++){
      const dy=h-bandH+i*stripH;
      const srcY=board.height*(1-(i+1)/strips*.30);
      const srcH=board.height*(.30/strips);
      const wobble=reduced?0:Math.sin(now/620+i*.75)*Math.min(3,w*.006)*(i/strips);
      ctx.globalAlpha=.018+(i/(strips-1))*.095;
      ctx.save();ctx.translate(wobble,dy+stripH);ctx.scale(1,-1);
      ctx.drawImage(board,0,srcY,board.width,srcH,0,0,w,stripH+1);ctx.restore();
    }
    ctx.restore();
    // Emissive bloom (TOP3): 밝은 부분만 남긴 저해상도 복사본을 블러해 screen 합성.
    const sw=Math.max(2,Math.round(w/4)),sh=Math.max(2,Math.round(h/4));
    if(small.width!==sw||small.height!==sh){small.width=sw;small.height=sh;}
    const sctx=small.getContext("2d",{alpha:true});
    if(sctx){
      sctx.clearRect(0,0,sw,sh);
      try{sctx.filter="brightness(1.28) contrast(1.72) saturate(1.38)";}catch(e){}
      sctx.drawImage(board,0,0,sw,sh);
      ctx.save();
      ctx.globalCompositeOperation="screen";
      ctx.globalAlpha=quality===0?.08:.13;
      try{ctx.filter=`blur(${Math.max(5,Math.round(w*.018))}px)`;}catch(e){}
      ctx.drawImage(small,0,0,w,h);
      ctx.restore();
      bloomUpdates++;
    }
    reflectionUpdates++;
  }

  function frame(now){
    if(!enabled)return;
    raf=requestAnimationFrame(frame);
    if(document.hidden)return;
    const dt=lastTs?now-lastTs:16;lastTs=now;
    frameEma=frameEma*.92+Math.min(dt,80)*.08;
    if(frameEma>27&&quality>0){if(++slowFrames>90){quality--;slowFrames=0;syncGeometry();}}
    else slowFrames=Math.max(0,slowFrames-2);
    if(!syncGeometry())return;
    frameNo++;
    if(quality>0||frameNo%2===0)drawWebGL(now); // 저품질에서는 셰이더를 절반 프레임만 실행
    const interval=quality===2?140:(quality===1?220:340);
    if(now-lastReflection>interval){lastReflection=now;drawReflectionAndBloom(now);}
  }
  function start(){if(enabled&&!raf){lastTs=0;raf=requestAnimationFrame(frame);}}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;lastTs=0;}
  function setEnabled(next,persist){
    enabled=!!next;
    [reflection,webglCanvas,grade].forEach(el=>{el.style.display=enabled?"block":"none";});
    if(persist!==false){try{localStorage.setItem("hpGraphics6",enabled?"on":"off");}catch(e){}}
    setBodyState();
    if(enabled){syncGeometry();drawReflectionAndBloom(performance.now());start();}
    else stop();
  }

  function injectButton(){
    const controls=document.getElementById("controls");
    if(!controls||document.getElementById("gfx6Btn"))return;
    const btn=document.createElement("button");
    btn.id="gfx6Btn";btn.type="button";btn.className="soundBtn";
    btn.setAttribute("aria-label","그래픽 효과 켜기 끄기");
    btn.onclick=()=>setEnabled(!enabled);
    const next=document.getElementById("nextBtn");
    if(next&&next.parentNode===controls)controls.insertBefore(btn,next);else controls.appendChild(btn);
  }

  try{
    wrap.appendChild(reflection);wrap.appendChild(webglCanvas);wrap.appendChild(grade);
    initWebGL();injectButton();syncGeometry();setEnabled(enabled,false);
    if(typeof ResizeObserver!=="undefined"){
      new ResizeObserver(()=>{syncGeometry();lastReflection=0;}).observe(board);
      new ResizeObserver(()=>{syncGeometry();lastReflection=0;}).observe(wrap);
    }
    window.addEventListener("resize",()=>{syncGeometry();lastReflection=0;},{passive:true});
    document.addEventListener("visibilitychange",()=>{lastTs=0;if(!document.hidden)start();});
  }catch(e){
    enabled=false;stop();
    [reflection,webglCanvas,grade].forEach(el=>{if(el.parentNode)el.parentNode.removeChild(el);});
    document.body.classList.remove("gfx6-on");document.body.dataset.gfx6="error";
    if(typeof console!=="undefined")console.warn("[HAMSTER POP graphics6] disabled",e&&e.message);
  }

  window.__hpGraphics6={
    version:VERSION,techniques:TECHNIQUES.slice(),
    get enabled(){return enabled;},setEnabled,
    stats(){return{enabled,quality,webgl2,shaderOk,particleCount,reflectionUpdates,bloomUpdates,tone:stageTone(),frameEma:Math.round(frameEma*10)/10};}
  };
})();
