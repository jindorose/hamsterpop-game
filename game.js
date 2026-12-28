"use strict";
/* ===== 엔진 (Node 테스트에서도 사용) ===== */
const HP2 = (() => {
  let W = 28, H = 22; const VW=28, VH=22; // v4.0 보드 크기 구간별 (픽셀 수로 난이도)
  const COLORS = {
    L:"#29b6f6", E:"#e8a33d", N:"#7c3f21", C:"#0277bd", G:"#2eab2e",
    Y:"#ffd400", R:"#d81b3a", B:"#1a35c9", P:"#b01fd6", K:"#ff5f96",
    D:"#20242f", W:"#ffffff", O:"#ff7300", T:"#00a878", S:"#5e35d6",
    M:"#a855f7", Q:"#00c853", Z:"#ffb300", V:"#ff4d8d",
    U:"#12294d", X:"#341a7d", J:"#0f4d24", F:"#8e1458",
    A:"#e09a5a", I:"#fff6dd"
  };
  const NAMES = {L:"하늘",E:"크림",N:"갈색",C:"청록파랑",G:"초록",Y:"노랑",R:"빨강",B:"파랑",P:"보라",K:"분홍",D:"검정",W:"흰색",O:"주황",T:"민트",S:"남보라",M:"연보라",Q:"연민트",Z:"연주황",V:"연분홍",U:"남색",X:"진보라",J:"진초록",F:"자주",A:"살구",I:"아이보리"};
  const SYMBOLS = {L:"●",E:"▽",N:"■",C:"◆",G:"▲",Y:"⚑",R:"♥",B:"⬟",P:"✿",K:"♡",D:"✖",W:"□",O:"☀",T:"⬢",S:"☾",M:"♣",Q:"♠",Z:"♦",V:"✚",U:"⚓",X:"♞",J:"⬣",F:"❀",A:"◍",I:"◎"}; // 색 구분 기호. 2026-12-26: 닮은 기호(◐◑◒◓)와 별 모양(★✦✧, 오너 "별표는 뭐야?") 제거, 모양이 확실히 다른 기호만

  // 그림 20종 (레벨마다 교체, 수집 이름 표시). v3.7에서 6종 추가, 기존 도감 이름은 그대로 유지.
  const PICTURES=[
    {name:"화가 팔레트",emoji:"🎨"},{name:"햄스터 얼굴",emoji:"🐹"},{name:"하트 풍선",emoji:"🎈"},
    {name:"꽃",emoji:"🌸"},{name:"로켓",emoji:"🚀"},{name:"케이크",emoji:"🎂"},
    {name:"딸기",emoji:"🍓"},{name:"고양이",emoji:"🐱"},{name:"나비",emoji:"🦋"},
    {name:"아이스크림",emoji:"🍦"},{name:"거북이",emoji:"🐢"},{name:"무지개",emoji:"🌈"},
    {name:"물고기",emoji:"🐠"},{name:"버섯",emoji:"🍄"},{name:"해바라기",emoji:"🌻"},
    {name:"펭귄",emoji:"🐧"},{name:"우주선",emoji:"🛸"},{name:"도넛",emoji:"🍩"},
    {name:"올빼미",emoji:"🦉"},{name:"무당벌레",emoji:"🐞"},{name:"코스모스밭 기차",emoji:"🌸"},
    {name:"농구 코트",emoji:"🏀"},{name:"줄타기",emoji:"🪢"},{name:"푸드트럭 축제",emoji:"🚚"},
    {name:"떡메치기",emoji:"🍡"},{name:"요트 마리나",emoji:"⛵"},{name:"국궁 활쏘기",emoji:"🏹"},
    {name:"노래방",emoji:"🎤"},{name:"단오 그네뛰기",emoji:"🎠"},{name:"크리스마스",emoji:"🎄"},
    {name:"모찌 축제",emoji:"🎉"},{name:"동물원",emoji:"🦁"},{name:"풍물놀이",emoji:"🥁"},
    {name:"축구장",emoji:"⚽"},{name:"거북선",emoji:"🐢"},{name:"문구점",emoji:"✏️"},
    {name:"해바라기밭",emoji:"🌻"},{name:"볼링장",emoji:"🎳"},{name:"추석 송편 빚기",emoji:"🥮"},
    {name:"소방서",emoji:"🚒"},{name:"도서관",emoji:"📚"},{name:"호작도 모던",emoji:"🐯"},
    {name:"아이스링크",emoji:"⛸️"},{name:"경주 첨성대",emoji:"🔭"},{name:"놀이공원",emoji:"🎡"},
    {name:"가야금 연주",emoji:"🎵"},{name:"서핑 해변",emoji:"🏄"},{name:"시장 포장마차",emoji:"🍢"},
    {name:"캠핑",emoji:"🏕️"},{name:"장승 솟대",emoji:"🗿"},{name:"해변 · 모찌",emoji:"🏖️"},
    {name:"해수욕장",emoji:"🏖️"},{name:"연등축제",emoji:"🏮"},{name:"찜질방",emoji:"🧖"},
    {name:"한과 다과상",emoji:"🍯"},{name:"택시 거리",emoji:"🚕"},{name:"한복 연날리기 모던",emoji:"🪁"},
    {name:"빙수 가게",emoji:"🍧"},{name:"단청 궁궐 모던",emoji:"🏯"},{name:"김밥 가게",emoji:"🍙"}
,
    /*PICTURES_1_60*/{name:"화조도 모던",emoji:"🏯"},{name:"컨테이너 항구",emoji:"🌆"},{name:"백자 달항아리",emoji:"🏯"},{name:"청자 매병",emoji:"🏯"},{name:"영화관",emoji:"🌆"},{name:"경복궁 광화문",emoji:"🏯"},{name:"수원화성 열기구",emoji:"🏯"},{name:"꽃집",emoji:"🌆"},{name:"태권도",emoji:"🏯"},{name:"벚꽃 소풍 모찌",emoji:"🐹"},{name:"어해도 모던",emoji:"🏯"},{name:"스마트팜",emoji:"🌆"},{name:"내장산 단풍",emoji:"🏯"},{name:"경주 다보탑",emoji:"🏯"},{name:"빵집",emoji:"🌆"},{name:"운룡도 모던",emoji:"🏯"},{name:"연꽃 연못",emoji:"🏯"},{name:"오피스",emoji:"🌆"},{name:"순천만 갈대밭 노을",emoji:"🏯"},{name:"전통시장 모찌",emoji:"🐹"},{name:"봉황 모던",emoji:"🏯"},{name:"부산 광안대교",emoji:"🌆"},{name:"설악산 케이블카",emoji:"🏯"},{name:"일월오봉도 모던",emoji:"🏯"},{name:"떡볶이 분식",emoji:"🌆"},{name:"처용무 궁중무용",emoji:"🏯"},{name:"매듭 노리개",emoji:"🏯"},{name:"버스 정류장",emoji:"🌆"},{name:"한지 공예 공방",emoji:"🏯"},{name:"제주 유채꽃 모찌",emoji:"🐹"},{name:"문자도 모던",emoji:"🏯"},{name:"수영장",emoji:"🌆"},{name:"설날 제기차기",emoji:"🏯"},{name:"도자기 물레",emoji:"🏯"},{name:"아파트 단지",emoji:"🌆"},{name:"매화 까치",emoji:"🏯"},{name:"크리스마스 마켓",emoji:"🌆"},{name:"KTX 기차역",emoji:"🌆"},{name:"십장생 모던",emoji:"🏯"},{name:"한옥마을 단풍 모찌",emoji:"🐹"},{name:"자개 공예",emoji:"🏯"},{name:"마라톤 대회",emoji:"🌆"},{name:"윷놀이",emoji:"🏯"},{name:"사물놀이",emoji:"🏯"},{name:"공항",emoji:"🌆"},{name:"강강술래",emoji:"🏯"},{name:"탈춤",emoji:"🏯"},{name:"홍대 네온 거리",emoji:"🌆"},{name:"전통 혼례",emoji:"🏯"},{name:"수족관 모찌",emoji:"🐹"},{name:"남산타워",emoji:"🏯"},{name:"현대 시장",emoji:"🌆"},{name:"제주 카페",emoji:"🌆"},{name:"무궁화 정원",emoji:"🏯"},{name:"장난감 가게",emoji:"🌆"},{name:"부채 공방",emoji:"🏯"},{name:"치킨집",emoji:"🌆"},{name:"전기차 충전",emoji:"🌆"},{name:"부채춤",emoji:"🏯"},{name:"열기구 축제 모찌",emoji:"🐹"}/*PICTURES_1_60_END*/
  ];
  // 배경 테마 8종 (레벨마다 교체). v3.7에서 3종 추가해 그림×테마 조합 반복을 늦춘다.
  const THEMES=[
    {id:"meadow",name:"초원",decor:["☁️","🌼","🌻","🦋","☁️","🌷"]},
    {id:"beach",name:"해변",decor:["☀️","🐚","🌊","🦀","☁️","⭐"]},
    {id:"sunset",name:"노을",decor:["🌇","☁️","🦅","🌙","⭐","☁️"]},
    {id:"forest",name:"숲",decor:["🌲","🍄","🌿","🦉","🌲","🍃"]},
    {id:"snow",name:"눈밭",decor:["❄️","⛄","❄️","🌲","❄️","☃️"]},
    {id:"lavender",name:"라벤더",decor:["🪻","🦋","☁️","🌸","⭐","🪻"]},
    {id:"mint",name:"민트정원",decor:["🌿","🍃","🦋","🌼","☁️","🌱"]},
    {id:"peach",name:"복숭아동산",decor:["🍑","🌸","☀️","🦋","☁️","🌷"]}
  ];
  // 플레이 시간 구간: 기본 1~2분 / 조금 어려움 3~5분 / 아주 어려움 약 10분.
  // 블록 겹수(layers)와 상자 크기·스폰 간격·동시 러너 상한으로 맞춘다.
  // v3.1: 이동 속도는 초반 수준(400px/s대)으로 올리고, 시간은 스폰 간격/왕복 쿨다운으로 맞춘다.
  // 볼주머니: 집마다 용량 cap(5~15)인 햄스터가 왕복하며 볼을 채워 운반한다.
  // 구간이 올라갈수록 용량 분포가 작아지고 동시 왕복이 줄어 시간이 길어진다.
  // v3.7 무한 진행: 28판 이후에는 조금 어려움(8판)→아주 어려움(6판) 구간을 순환한다.
  // 기본 구간으로 되돌아가지 않아 난이도 곡선은 유지되고, 10단위마다 특별판이 온다.
  function cycleLevel(level){
    level=Math.max(0,level|0);
    return level<28?level:6+((level-28)%14);
  }
  function tierForLevel(level){
    const phase=cycleLevel(level), display=level+1;
    // 특별판 (닷찌 추천): 10·30·50… 작은 볼 / 20·40·60… 짝꿍. 블록 수만 늘리지 않고 플레이가 달라진다.
    if(display>=10&&display%10===0){
      if((display/10)%2===1)return {id:"special"+display,special:"smallcheek",name:"특별판 "+display+" · 작은 볼",est:"옆길 먼저 열까?",layers:1,bw:40,bh:34,wantMin:22,wantSpan:16,spawnMs:500,cap:80,capMin:5,capMax:8,perSlot:1,tripCdMs:1700,colSwitch:0.12,trapCols:3,trapCut:0.35};
      return {id:"special"+display,special:"ribbon",name:"특별판 "+display+" · 짝꿍",est:"두 칸 비워둘까?",layers:1,bw:48,bh:42,wantMin:22,wantSpan:16,spawnMs:700,cap:55,capMin:5,capMax:10,perSlot:1,tripCdMs:2300,colSwitch:0.08,trapCols:3,trapCut:0.3};
    }
    if(phase<6)return {id:"basic",name:"기본",est:"약 1분",layers:1,bw:28,bh:22,wantMin:phase<3?38:30,wantSpan:18,spawnMs:350,cap:100,capMin:phase<3?14:12,capMax:15,perSlot:2,tripCdMs:1300,colSwitch:phase<3?0.9:0.8};
    if(display===61)return {id:"hard",name:"조금 어려움",est:"3~5분",layers:1,bw:40,bh:34,wantMin:22,wantSpan:16,spawnMs:500,cap:80,capMin:6,capMax:12,perSlot:1,tripCdMs:1700,colSwitch:0.12,trapCols:1,trapCut:0.35}; // 61판: 얼음 튜토리얼이라 함정 열 1개 (전체 그림판에서도 유지)
    if(phase<14)return {id:"hard",name:"조금 어려움",est:"3~5분",layers:1,bw:40,bh:34,wantMin:22,wantSpan:16,spawnMs:500,cap:80,capMin:6,capMax:12,perSlot:1,tripCdMs:1700,colSwitch:0.12,trapCols:3,trapCut:0.35};
    return {id:"veryhard",name:"아주 어려움",est:"5분+",layers:1,bw:48,bh:42,wantMin:26,wantSpan:20,spawnMs:700,cap:55,capMin:5,capMax:10,perSlot:1,tripCdMs:2300,colSwitch:0.08,trapCols:4,trapCut:0.35};
  }
  // 볼주머니 속도: 초반 수준으로 빠르게. 작은 햄스터가 약간 빠르고,
  // 볼이 차도 완만하게만 느려진다 (px/s, 1배속). 2배속 아이템은 그대로 2배.
  function cheekSpeed(cap,load){
    const base=300-(cap-5)*3; // cap5:300, cap15:270 (캐릭터 테스트: 보이게 속도 하향)
    const fill=cap>0?Math.min(1,load/cap):0;
    return base*(1-0.28*fill); // 가득 차면 72% 속도
  }
  // 러너 전체 배율: 몸집은 햄스터답게 거의 일정하게 유지한다 (v3.1).
  // 용량 구분은 몸집이 아니라 볼/입 크기로 한다 (hamSVG 참고).
  function cheekScale(cap,load){
    const fill=cap>0?Math.min(1,load/cap):0;
    return 0.92+(cap-5)*0.006+fill*0.04; // v4.2 햄스터로 읽히게 키움
  }
  // 볼 크기: 용량(cap)과 찬 정도(load)에 따라 확실히 커진다.
  // 빈 볼에서도 용량이 클수록 볼이 크고, 가득 차면 볼 빵빵.
  function cheekSize(cap,load){
    cap=cap||10; load=load||0;
    const capF=(cap-5)/10, fill=Math.min(1,load/cap);
    return {
      rx:1.7+capF*3.1+fill*(4.2+capF*4.8),   // v3.2 볼 구분 강화 cap5: 1.7→5.9, cap15: 4.8→13.8
      ry:1.3+capF*2.3+fill*(3.1+capF*3.6),   // cap5: 1.3→4.4, cap15: 3.6→10.3
      mouth:1.6+capF*2.8+fill*(4.0+capF*5.2) // 입 너비 cap5: 1.6→5.6, cap15: 4.4→13.6
    };
  }
  // 그림 배정: 1~60은 기존 순서 유지(검증 판 불변). 61~99는 신규 장면
  // 39종(1·2·3차 배치, 재등장 없음), 100판은 전용 장면이다.
  // 61~100 전 구간 신규 그림이라 돌려막기가 없다 (2026-12-22 3차 배치 통합).
  function pictureIndex(level){
    level=Math.max(0,level|0);
    if(level<60)return 60+level;        // 1~60 풀 배정 장면 (2026-12-24 업그레이드)
    if(level<70)return 20+(level-60);        // 61~70 신규 장면 10종
    if(level<80)return 31+(level-70);        // 71~80 신규 장면 10종
    if(level<99)return 41+(level-80);        // 81~99 신규 장면 19종
    if(level===99)return 30;                  // 100판 전용 장면 (모찌 축제)
    return ((level-100)*9+8)%20;             // 101판 이후 기존 그림 섞기
  }
  function pictureForLevel(level){return PICTURES[pictureIndex(level)];}
  // 그림 20종 × 테마 8종: 서로 다른 주기로 돌려 같은 조합이 40판 주기로만 돌아온다.
  function themeForLevel(level){return THEMES[(((level*3+1)%THEMES.length)+THEMES.length)%THEMES.length];}

  function rng(seed){let s=seed>>>0||1;return()=>{s=s+0x6D2B79F5>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
  const idx=(x,y)=>y*W+x;
  // 구멍 입구 두 칸의 열. 장면 판은 폭 45(홀수)라 W/2-1=21.5 같은 소수 좌표가
  // 되면 findPath BFS가 정수 목표 칸에 닿지 못해 러너가 한 마리도 안 나온다
  // (61판부터 진행 불가, 2026-12-22 실기기 피드백). 반드시 정수 열을 쓴다.
  function holeCols(){const c=Math.floor(W/2);return [c-1,c];}
  const inB=(x,y)=>x>=0&&y>=0&&x<W&&y<H;

  // 장면 데이터(data/*.json 표시/로직 분리 포맷) 디코드 캐시.
  // 로직 팔레트 RGB는 기존 먹는 색 문자 중 가장 가까운 서로 다른 색으로 매핑한다.
  const sceneCache={};
  // UI가 장면 판에서 COLORS를 로직 팔레트 색으로 바꿔 쓰므로, 문자 매핑은
  // 원래 팔레트 스냅샷으로만 계산한다 (매핑 결과가 판 전환에 흔들리지 않게).
  const BASE_COLORS={...COLORS};
  function decodeRLE(str,w,h){
    const rows=str.split(";").map(r=>{const out=[];r.split(",").forEach(p=>{const [v,n]=p.split(":");for(let i=0;i<+n;i++)out.push(+v);});return out;});
    return rows;
  }
  function sceneData(level){
    const raw=SCENE_DATA[level]; if(!raw)return null;
    if(sceneCache[level])return sceneCache[level];
    const letters=Object.keys(BASE_COLORS), used=new Set(), map=raw.lp.map(rgb=>{
      let best=null,bd=1e18;
      for(const L of letters){ if(used.has(L))continue;
        const n=parseInt(BASE_COLORS[L].slice(1),16);
        const d=(rgb[0]-(n>>16&255))**2+(rgb[1]-(n>>8&255))**2+(rgb[2]-(n&255))**2;
        if(d<bd){bd=d;best=L;} }
      used.add(best); return best;
    });
    const logicRows=decodeRLE(raw.lr,raw.lw,raw.lh);
    const board=[]; logicRows.forEach(r=>r.forEach(v=>board.push(map[v])));
    return sceneCache[level]={title:raw.title,board,lw:raw.lw,lh:raw.lh,
      display:{w:raw.dw,h:raw.dh,palette:raw.dp,rows:decodeRLE(raw.dr,raw.dw,raw.dh),lp:raw.lp,map}};
  }
  // 레벨 선택 썸네일용: 로직 디코드 없이 표시 픽셀만 반환 (지연 로딩)
  function sceneThumb(level){
    const raw=SCENE_DATA[level]; if(!raw)return null;
    return {title:raw.title,w:raw.dw,h:raw.dh,palette:raw.dp,rows:decodeRLE(raw.dr,raw.dw,raw.dh)};
  }
  function paint(level){
    const sc=sceneData(level);
    if(sc){W=sc.lw;H=sc.lh;return sc.board.slice();}
    const tier=tierForLevel(level); W=tier.bw||28; H=tier.bh||22;
    const b=paintVirtual(level);
    let out;
    if(W===VW&&H===VH)out=b.slice();
    else{
      out=new Array(W*H);
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)
        out[y*W+x]=b[Math.floor(y*VH/H)*VW+Math.floor(x*VW/W)];
    }
    // v4.4 그림 복잡도 (Colony Flow 참고): 단색 배경 한 덩어리면 둘레 색이
    // 한 가지라 순서 고민이 없다. 액자 테두리 패턴, 배경 동심원 색 띠,
    // 반짝이 점, 질감으로 색 영역을 잘게 섞어 그림 퀄리티와 난이도를 함께 올린다.
    {
      const detail=tier.id==="basic"?1:(tier.id==="hard"||tier.special==="smallcheek")?2:3;
      const cnt0={};out.forEach(c=>cnt0[c]=(cnt0[c]||0)+1);
      const bg=Object.keys(cnt0).sort((a,b)=>cnt0[b]-cnt0[a])[0];
      const PAL={L:["C","B","Y","O","W"],B:["S","L","Y","K","W"],P:["S","K","Y","T","W"],
        T:["G","Q","Y","O","W"],E:["Z","A","R","T","W"],C:["B","L","Y","O","W"],
        G:["T","Q","Y","O","W"],K:["P","V","Y","T","W"],Y:["O","Z","R","T","W"],
        R:["F","K","Y","T","W"],W:["I","Q","R","T","Y"]};
      const pal=PAL[bg]||["C","B","Y","O","W"];
      const cx=(W-1)/2, cy=(H-1)/2;
      for(let y=0;y<H;y++)for(let x=0;x<W;x++){
        const i=y*W+x, edge=(x===0||y===0||x===W-1||y===H-1);
        if(edge){ // 액자 테두리: 장면 그림은 나무 단색, 그 외 기본 단색/어려움 패턴
          out[i]=pictureIndex(level)>=20?"N":detail===1?pal[2]:(Math.floor((x+y)/3)%2?pal[2]:pal[3]);
          continue;
        }
        if(out[i]===bg){
          if(detail>=2&&pictureIndex(level)<20){ // 배경 동심원 띠 (장면 그림 제외)
            const d=Math.max(Math.abs(x-cx)/cx,Math.abs(y-cy)/cy);
            const ring=Math.floor(d*(detail===3?4:4))%3; // v4.6: 띠를 두껍게 해 닿는 색이 좁게 유지되는 구간을 길게
            if(ring===1)out[i]=pal[0]; else if(ring===2)out[i]=pal[1];
          }
          // 반짝이 점: 배경에 작은 다른 색 무늬 (장면 그림 제외)
          if(pictureIndex(level)<20&&((x*7+y*13+level*5)%(detail===3?23:detail===2?37:53))===0)out[i]=pal[4];
        }else if(detail===3&&pictureIndex(level)<20&&((x*11+y*5+level*3)%31)===0){
          out[i]=pal[4]; // 주인공 질감 점
        }
      }
    }
    // 볼주머니 최소 5개로 딱 떨어지게, 5개 미만 색은 이웃 색으로 합친다.
    for(let guard=0;guard<10;guard++){
      const cnt={};out.forEach(c=>cnt[c]=(cnt[c]||0)+1);
      const tiny=Object.keys(cnt).filter(c=>cnt[c]<5);
      if(!tiny.length)break;
      const main=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
      out=out.map((c,i)=>{
        if(!tiny.includes(c))return c;
        const x=i%W,y=Math.floor(i/W),nb={};
        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const nx=x+dx,ny=y+dy;
          if(nx<0||ny<0||nx>=W||ny>=H)continue;
          const nc=out[ny*W+nx];if(!tiny.includes(nc))nb[nc]=(nb[nc]||0)+1;
        }
        const best=Object.keys(nb).sort((a,b)=>nb[b]-nb[a])[0];
        return best||main;
      });
    }
    return out;
  }
  // v5.2 장면 데이터 (교체 지점): 별도 작업자의 장면 템플릿/데이터가 오면 이 표를 교체한다.
  // sky=하늘 3단 로직 색, ground=땅, prop=소품 종류. 로직 색은 기존 팔레트 안에서만 쓴다.
  const SCENE_SPECS=[
    {sky:["P","K","O"],sun:[22,5,"Y"],clouds:[[6,4],[15,3]],mountains:"B",ground:"M",path:"E",fence:true,bush:"G",flower:"K"}, // 노을 햄스터
    {sky:["L","L","E"],sun:[23,4,"Y"],clouds:[[14,3]],ground:"E",sea:true,prop:"lighthouse",hx:18}, // 바다 등대
    {sky:["C","L","W"],clouds:[[20,3]],ground:"W",prop:"cabin",hx:18,bush:"G",flower:"W"}, // 눈밭 오두막
    {sky:["L","L","E"],clouds:[[5,3],[22,4]],ground:"G",path:"E",prop:"tree",leaf:"K"}, // 벚꽃 길
    {sky:["E","Z","O"],sun:[5,4,"O"],ground:"O",path:"E",prop:"tree",leaf:"R",bush:"O",flower:"Y"}, // 가을 단풍
    {sky:["B","B","P"],moon:[23,4],stars:[[3,3],[8,2],[14,4],[19,2],[5,7],[25,8]],ground:"T",prop:"tent",hx:16}, // 밤하늘 캠핑
    {sky:["L","L","E"],sun:[13.5,3.5,"Y"],clouds:[[4,4],[23,4]],ground:"G",prop:"sunflower"}, // 해바라기 들판
    {sky:["C","C","L"],ground:"T",prop:"umbrella"}, // 비 오는 날
    {sky:["L","L","E"],clouds:[[4,10],[23,10]],rainbow:true,ground:"G",path:"E"}, // 무지개 언덕
    {sky:["B","B","C"],stars:[[3,3],[24,2],[14,3]],ground:"W",prop:"xmas",hx:17}, // 겨울 트리
    {sky:["P","K","E"],ground:"E",path:"K",prop:"festival",crown:true,hy:14} // 모찌 축제 (100판 전용)
  ];
/* 장면 데이터 구간별 지연 로딩 (PWA, 2026-12-24).
     scene_0/25/50/75.js 청크(25판씩)를 필요할 때 불러 SCENE_DATA에 등록한다.
     청크 포맷은 단일 파일판과 동일: 표시 픽셀 6비트, 로직 픽셀 4비트 패킹+base64. */
  const SCENE_DATA={};
  const __sceneLoaded=new Set(), __sceneLoading={};
  function __decodeSceneChunk(start,titles,packed){
    const T="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const b=new Uint8Array(packed.length*3/4);let bi=0,acc=0,bits=0;
    for(const ch of packed){if(ch==="=")break;acc=(acc<<6)|T.indexOf(ch);bits+=6;
      if(bits>=8){bits-=8;b[bi++]=(acc>>bits)&255;}}
    let p=0;
    const hex=()=>"#"+[b[p++],b[p++],b[p++]].map(v=>v.toString(16).padStart(2,"0")).join("");
    const rle=(pix,w)=>{const rows=[];for(let y=0;y<pix.length/w;y++){const parts=[];let run=1;
      for(let x=1;x<=w;x++){if(x<w&&pix[y*w+x]===pix[y*w+x-1])run++;
        else{parts.push(pix[y*w+x-1]+":"+run);run=1;}}rows.push(parts.join(","));}return rows.join(";");};
    for(let i=0;i<titles.length;i++){
      const dw=b[p++],dh=b[p++],lw=b[p++],lh=b[p++],dpN=b[p++],lpN=b[p++];
      const dp=[];for(let j=0;j<dpN;j++)dp.push(hex());
      const lp=[];for(let j=0;j<lpN;j++)lp.push([b[p++],b[p++],b[p++]]);
      const dn=dw*dh,dpix=new Array(dn);let a2=0,bt=0,di=0;
      while(di<dn){while(bt<6){a2=(a2<<8)|b[p++];bt+=8;}bt-=6;dpix[di++]=(a2>>bt)&63;}
      const ln=lw*lh,lpix=new Array(ln);
      for(let j=0;j<ln;j+=2){const v=b[p++];lpix[j]=v>>4;if(j+1<ln)lpix[j+1]=v&15;}
      SCENE_DATA[start+i]={title:titles[i],dw,dh,dp,dr:rle(dpix,dw),lw,lh,lp,lr:rle(lpix,lw)};
    }
    __sceneLoaded.add(start);
  }
  if(typeof window!=="undefined"){
    window.__registerSceneChunk=(start,titles,packed)=>{
      __decodeSceneChunk(start,titles,packed);
      if(window.__hpBooted&&window.__hpLevel&&Math.floor(window.__hpLevel()/25)*25===start)window.__hpSetup();
    };
  }
  let __sceneErrorHandler=null;
  function setSceneErrorHandler(fn){__sceneErrorHandler=(typeof fn==="function")?fn:null;}
  function loadSceneChunk(start){
    if(__sceneLoaded.has(start))return Promise.resolve(true);
    if(__sceneLoading[start])return __sceneLoading[start];
    if(typeof document==="undefined")return Promise.resolve(false);
    __sceneLoading[start]=new Promise(resolve=>{
      const s=document.createElement("script");
      s.src="scene_"+start+".js";s.async=true;
      s.onload=()=>{const ok=__sceneLoaded.has(start);if(!ok)delete __sceneLoading[start];resolve(ok);};
      s.onerror=()=>{delete __sceneLoading[start];if(__sceneErrorHandler){try{__sceneErrorHandler(start);}catch(e){}}resolve(false);};
      document.head.appendChild(s);
    });
    return __sceneLoading[start];
  }
  function sceneChunkReady(level){return __sceneLoaded.has(Math.floor(level/25)*25);}
  function paintVirtual(level){
    const W=VW,H=VH,idx=(x,y)=>y*W+x,inB=(x,y)=>x>=0&&y>=0&&x<W&&y<H;
    // v4.2: 그림 배경은 밝고 다양한 단색 (검정 배경 과다 제거). 검정은 눈/외곽선 정도만.
    const BG=["B","L","L","L","B","P","T","L","E","L","L","L","C","L","L","L","B","L","P","L","P","L","L","L","E","B","L","C","L","B","P","L","P","B","B","E","L","E","L","P","E"];
    const kind0=pictureIndex(level);
    const b=new Array(W*H).fill(BG[kind0]);
    const set=(x,y,c)=>{if(inB(x,y))b[idx(x,y)]=c;};
    const ellipse=(cx,cy,rx,ry,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1)set(x,y,c);}};
    const ring=(cx,cy,rx,ry,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1&&d>0.78)set(x,y,c);}};
    const heart=(cx,cy,s,c)=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++){const dx=(x-cx)/s,dy=(cy-y)/s;const v=(dx*dx+dy*dy-1)**3-dx*dx*dy*dy*dy;if(v<=0)set(x,y,c);}};
    const line=(x0,y0,x1,y1,w,c)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*2;for(let i=0;i<=n;i++){const x=Math.round(x0+(x1-x0)*i/n),y=Math.round(y0+(y1-y0)*i/n);for(let dy=-w;dy<=w;dy++)for(let dx=-w;dx<=w;dx++)if(Math.abs(dx)+Math.abs(dy)<=w)set(x+dx,y+dy,c);}};
    const rect=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)set(x,y,c);};
    const kind=pictureIndex(level);
    if(kind===0){ // 팔레트 (627판 오마주)
      ellipse(13.5,12,12.5,8.5,"E"); ring(13.5,12,12.5,8.5,"N");
      ellipse(20,9,2.2,1.8,"L");
      heart(7,11,2.6,"C"); heart(8,16,2.6,"G"); heart(13,17,2.6,"Y"); heart(18,16,2.8,"R"); heart(11,8,2.2,"P");
      line(8,2,23,17,1,"B"); line(9,2,24,17,0,"R");
      rect(7,1,9,4,"R"); rect(8,1,10,3,"Y"); rect(9,1,11,3,"G"); rect(10,1,11,4,"P");
    }else if(kind===1){ // 햄스터 얼굴
      ellipse(6,5,3.4,3.2,"E"); ellipse(21,5,3.4,3.2,"E");
      ellipse(6,5,1.8,1.6,"K"); ellipse(21,5,1.8,1.6,"K");
      ellipse(13.5,12,11,9,"E"); ring(13.5,12,11,9,"N");
      ellipse(13.5,15.5,6,4.2,"W");
      ellipse(9,11,1.3,1.7,"D"); ellipse(18,11,1.3,1.7,"D");
      ellipse(6.5,14,2.2,1.4,"K"); ellipse(20.5,14,2.2,1.4,"K");
      heart(13.5,13.5,1.5,"R");
      heart(4,19,2,"K"); heart(23,19,2,"K");
    }else if(kind===2){ // 하트 풍선
      heart(13.5,9,7.5,"R"); heart(11,7,3,"K");
      heart(4.5,5,2.4,"P"); heart(23,5,2.4,"C"); heart(4.5,15,2.4,"Y"); heart(23,15,2.4,"G");
      line(13,15,12,21,0,"N"); line(12,18,15,21,0,"N");
    }else if(kind===3){ // 꽃
      for(let i=0;i<6;i++){const a=i*Math.PI/3;ellipse(13.5+Math.cos(a)*6,8+Math.sin(a)*4.6,3.6,3,"K");}
      ellipse(13.5,8,3.4,3,"Y"); heart(13.5,8,1.6,"O");
      rect(13,12,14,21,"G"); ellipse(9,17,3.4,1.8,"G"); ellipse(18,18,3.4,1.8,"T");
      heart(4,4,2,"C"); heart(23,4,2,"P");
    }else if(kind===4){ // 로켓
      ellipse(13.5,10,4.6,8,"W"); ellipse(13.5,4.5,3,3,"R");
      ellipse(13.5,9,2,2,"C"); ring(13.5,9,2.4,2.4,"S");
      line(9,15,5,20,1,"R"); line(18,15,22,20,1,"R");
      ellipse(13.5,19,2.6,2.4,"O"); ellipse(13.5,20,1.5,1.6,"Y");
      [[3,3],[24,4],[5,10],[23,12],[3,18],[25,19],[8,2],[20,2]].forEach(([x,y])=>heart(x,y,1.1,"Y"));
      ellipse(23,17,3,2.6,"T"); ring(23,17,3.6,1.2,"P");
    }else if(kind===6){ // 딸기
      ellipse(13.5,13,8.5,8,"R"); ring(13.5,13,8.5,8,"F");
      ellipse(10,10,2.6,3.4,"K");
      [[9,13],[14,11],[18,14],[11,17],[16,18],[13.5,15]].forEach(([x,y])=>ellipse(x,y,0.8,1.1,"Y"));
      line(13,6,13,2,1,"N");
      ellipse(8,5,4.4,2,"G"); ellipse(19,5,4.4,2,"T"); ellipse(13.5,4,3.6,2.2,"G");
      heart(4,18,2,"K"); heart(23,18,2,"C");
    }else if(kind===7){ // 고양이
      line(6,7,4,1,2,"O"); line(21,7,23,1,2,"O");
      line(6,6,5,3,1,"K"); line(21,6,22,3,1,"K");
      ellipse(13.5,12,10.5,8.6,"O"); ring(13.5,12,10.5,8.6,"N");
      line(10,4,10,7,0,"N"); line(13.5,3.5,13.5,6.5,0,"N"); line(17,4,17,7,0,"N");
      ellipse(13.5,16,5.6,3.8,"W");
      ellipse(9,11.5,1.4,1.9,"D"); ellipse(18,11.5,1.4,1.9,"D");
      ellipse(6.5,14.5,2.1,1.3,"K"); ellipse(20.5,14.5,2.1,1.3,"K");
      heart(13.5,14.5,1.4,"R");
      line(2,13,7,14,0,"D"); line(25,13,20,14,0,"D"); line(2,16,7,15.4,0,"D"); line(25,16,20,15.4,0,"D");
    }else if(kind===8){ // 나비
      ellipse(7.5,7,5.6,4.2,"P"); ellipse(19.5,7,5.6,4.2,"C");
      ellipse(8,15,4.8,3.8,"K"); ellipse(19,15,4.8,3.8,"Y");
      ellipse(7.5,7,2.4,1.8,"M"); ellipse(19.5,7,2.4,1.8,"Q");
      ellipse(8,15,2,1.6,"V"); ellipse(19,15,2,1.6,"Z");
      ellipse(13.5,12,1.9,7,"N"); ellipse(13.5,4.5,2.2,2.2,"N");
      line(12.5,3,8,0,0,"N"); line(14.5,3,19,0,0,"N");
      heart(8,0.8,1.1,"R"); heart(19,0.8,1.1,"R");
      heart(3,20,1.8,"G"); heart(24,20,1.8,"G");
    }else if(kind===9){ // 아이스크림
      line(8,11,13.5,21,2,"A"); line(19,11,13.5,21,2,"A"); rect(8,10,19,12,"A");
      line(9,13,17,18,0,"N"); line(18,13,10,18,0,"N");
      ellipse(9,8,4.4,4,"K"); ellipse(18,8,4.4,4,"C"); ellipse(13.5,5.5,4.8,4.2,"W");
      heart(13.5,2.5,1.7,"R");
      [[8,7],[18,6],[13,9],[10,4],[17,10]].forEach(([x,y])=>ellipse(x,y,0.8,0.8,"Y"));
      heart(3.5,16,2,"P"); heart(23.5,16,2,"T");
    }else if(kind===10){ // 거북이
      ellipse(13,12,9.5,7.4,"G"); ring(13,12,9.5,7.4,"J");
      ellipse(13,12,6,4.6,"T"); ring(13,12,6,4.6,"J");
      heart(13,12,2.4,"Y");
      ellipse(24,10,2.8,2.6,"Q"); ellipse(24.8,9.4,0.7,0.9,"D"); ellipse(25.4,11.4,1.2,0.8,"K");
      ellipse(6,18,3,1.8,"Q"); ellipse(19,18.5,3,1.8,"Q"); ellipse(5,7,2.6,1.6,"Q");
      rect(0,20,27,21,"C"); heart(4,4,1.8,"C"); heart(23,3.5,1.8,"K");
    }else if(kind===11){ // 무지개
      ring(13.5,17,12.5,13,"R"); ring(13.5,17,10.8,11.2,"O"); ring(13.5,17,9.1,9.4,"Y");
      ring(13.5,17,7.4,7.6,"G"); ring(13.5,17,5.7,5.8,"C"); ring(13.5,17,4,4,"P");
      ellipse(4,18,4.4,2.6,"W"); ellipse(23,18,4.4,2.6,"W");
      ellipse(6,16.5,3,2,"W"); ellipse(21,16.5,3,2,"W");
      heart(13.5,19,2,"K"); heart(24,4,1.8,"Y"); heart(3,5,1.8,"Y");
    }else if(kind===12){ // 물고기
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)b[idx(x,y)]="C";
      ellipse(12,11,9,6,"O"); ring(12,11,9,6,"F");
      line(20,11,26,5,2,"Y"); line(20,11,26,17,2,"Y"); line(21,11,26,11,2,"O");
      ellipse(7.5,9.5,1.5,1.8,"W"); ellipse(7.5,9.5,0.8,1,"D");
      ellipse(5.5,13,2,1.3,"K");
      ring(11,11,3.4,5,"R"); ring(15.5,11,3,4.4,"Y");
      ellipse(12,17.5,3.4,1.8,"K");
      [[3,3],[8,2],[24,3],[20,19],[4,19]].forEach(([x,y])=>ring(x,y,1.3,1.3,"W"));
      rect(0,20,27,21,"N"); ellipse(3,18,1.8,3,"G"); ellipse(24.5,18,1.8,3,"T");
    }else if(kind===13){ // 버섯
      ellipse(13.5,8,10.5,6,"R"); ring(13.5,8,10.5,6,"F");
      [[7,6],[13,4.5],[19,6.5],[10,9.5],[17,10],[13.5,7.5]].forEach(([x,y])=>ellipse(x,y,1.9,1.5,"W"));
      rect(10,12,17,19,"E"); ellipse(13.5,19,4.4,2,"E");
      ellipse(11.8,15,1,1.3,"D"); ellipse(15.2,15,1,1.3,"D");
      ellipse(10.4,17,1.7,1.1,"K"); ellipse(16.6,17,1.7,1.1,"K");
      heart(13.5,16.8,1.2,"R");
      rect(0,20,27,21,"G"); ellipse(4,19,2.6,1.6,"T"); ellipse(23,19,2.6,1.6,"T");
      heart(4,4,1.8,"C"); heart(23,4,1.8,"P");
    }else if(kind===14){ // 해바라기
      for(let i=0;i<12;i++){const a=i*Math.PI/6;ellipse(13.5+Math.cos(a)*6.4,8+Math.sin(a)*5.2,3.2,2.2,"Y");}
      ellipse(13.5,8,4.6,4,"N"); ellipse(13.5,8,3.2,2.8,"A");
      [[11,7],[14,6.5],[16,8],[12,9.5],[15,9.5]].forEach(([x,y])=>ellipse(x,y,0.7,0.7,"D"));
      rect(13,13,14,21,"G"); ellipse(8.5,17,3.8,1.8,"T"); ellipse(18.5,18,3.8,1.8,"G");
      heart(4,4,1.8,"C"); heart(23,4,1.8,"K");
    }else if(kind===15){ // 펭귄
      ellipse(13.5,12,8.6,9.4,"B"); ring(13.5,12,8.6,9.4,"C");
      ellipse(13.5,14.5,5.4,6.4,"W"); ellipse(13.5,7,4.8,3.8,"W");
      ellipse(11.4,6.8,1,1.4,"D"); ellipse(15.6,6.8,1,1.4,"D");
      heart(13.5,9,1.5,"O"); ellipse(9.8,9.4,1.6,1,"K"); ellipse(17.2,9.4,1.6,1,"K");
      line(5.5,11,3,17,1,"B"); line(21.5,11,24,17,1,"B");
      ellipse(9.5,21,2.6,1.2,"O"); ellipse(17.5,21,2.6,1.2,"O");
      rect(0,20,27,21,"W"); heart(4,4,1.8,"C"); heart(23,4,1.8,"M");
    }else if(kind===16){ // 우주선
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)b[idx(x,y)]="B";
      ellipse(13.5,7,5.6,4.2,"Q"); ring(13.5,7,5.6,4.2,"C");
      ellipse(13.5,6.5,2.6,2.4,"E"); ellipse(12.6,6,0.7,1,"D"); ellipse(14.4,6,0.7,1,"D"); heart(13.5,7.8,1,"K");
      ellipse(13.5,12,11,3.4,"S"); ring(13.5,12,11,3.4,"M");
      [6,10,13.5,17,21].forEach((x,i)=>ellipse(x,12.4,1.3,1.1,i%2?"Y":"K"));
      line(10,15,7,21,1,"Q"); line(17,15,20,21,1,"Q"); ellipse(13.5,18,3.6,3,"M");
      [[3,3],[24,4],[5,10],[23,9],[3,18],[25,18]].forEach(([x,y])=>heart(x,y,1.1,"Y"));
    }else if(kind===17){ // 도넛
      ellipse(13.5,11,10,8.6,"A"); ring(13.5,11,10,8.6,"N");
      ellipse(13.5,10,9.2,7.6,"K"); ellipse(10,7,3.4,2.4,"V"); ellipse(18,13,3,2.2,"P");
      ellipse(13.5,11,3.6,3,"L"); ring(13.5,11,3.6,3,"N");
      [[7,7],[11,5],[17,6],[20,10],[8,14],[12,16],[18,15],[21,7]].forEach(([x,y],i)=>line(x,y,x+1.4,y+0.6,0,["C","Y","G","W","R","T","B","O"][i]));
      heart(4,19,1.8,"P"); heart(23,19,1.8,"C");
    }else if(kind===18){ // 올빼미
      line(7,5,5,1,2,"N"); line(20,5,22,1,2,"N");
      ellipse(13.5,12,9.4,9,"N"); ring(13.5,12,9.4,9,"F");
      ellipse(13.5,15.5,5.8,4.8,"E");
      ellipse(9.5,8.5,3.2,3.2,"W"); ellipse(17.5,8.5,3.2,3.2,"W");
      ellipse(9.5,8.5,1.3,1.7,"D"); ellipse(17.5,8.5,1.3,1.7,"D");
      heart(13.5,12,1.5,"O"); ellipse(6.8,12,1.8,1.1,"K"); ellipse(20.2,12,1.8,1.1,"K");
      line(5,14,3,18,1,"F"); line(22,14,24,18,1,"F");
      rect(2,20,25,21,"N"); ellipse(5,19,2.6,1.4,"G"); ellipse(22,19,2.6,1.4,"T");
    }else if(kind===19){ // 무당벌레
      ellipse(13.5,12,9.6,8.4,"R"); ring(13.5,12,9.6,8.4,"N");
      rect(13,5,14,20,"N");
      ellipse(13.5,4.8,4.4,3,"N"); ellipse(11.8,4.4,0.8,1.1,"W"); ellipse(15.2,4.4,0.8,1.1,"W");
      [[8,9],[18.5,8.5],[7,15],[19.5,14.5],[10.5,17.5],[16.5,17]].forEach(([x,y])=>ellipse(x,y,1.7,1.5,"N"));
      ellipse(9,7,2.4,1.6,"K");
      line(5,10,2,8,0,"N"); line(22,10,25,8,0,"N"); line(5,16,2,18,0,"N"); line(22,16,25,18,0,"N");
      rect(0,20,27,21,"G"); heart(4,4,1.8,"Y"); heart(23,4,1.8,"C");
    }else if(kind>=20){ // v5.2 장면 그림 (SCENE_SPECS 데이터로 조립, 교체 지점)
      const SC=SCENE_SPECS[kind-20];
      // 하늘 그라데이션 띠 (로직 색 3단)
      rect(0,0,27,4,SC.sky[0]); rect(0,5,27,8,SC.sky[1]); rect(0,9,27,12,SC.sky[2]);
      if(SC.sun)ellipse(SC.sun[0],SC.sun[1],2.6,2.4,SC.sun[2]);
      if(SC.moon){ellipse(SC.moon[0],SC.moon[1],2.2,2.1,"Y");ellipse(SC.moon[0]+1.1,SC.moon[1]-0.5,1.8,1.8,SC.sky[0]);}
      (SC.clouds||[]).forEach(([cx,cy])=>{ellipse(cx,cy,2.7,1.1,"W");ellipse(cx+1.8,cy+0.4,1.9,0.85,"W");});
      (SC.stars||[]).forEach(([x,y])=>heart(x,y,0.9,"W"));
      if(SC.rainbow){["R","O","Y","G","C","P"].forEach((c,i)=>ring(13.5,15,12-i*1.4,10-i*1.2,c));}
      if(SC.mountains){ellipse(3.5,14.5,5.5,3.2,SC.mountains);ellipse(24,14.5,5.5,3.2,SC.mountains);ellipse(3.5,12.6,2,1.2,"W");ellipse(24,12.6,2,1.2,"W");}
      // 땅 + 길
      rect(0,16,27,21,SC.ground);
      if(SC.path){line(11,21,13,16,1,SC.path);line(16,21,14.5,16,1,SC.path);}
      if(SC.sea){rect(0,15,27,21,"B");rect(0,15,27,16,"C");[3,9,17,24].forEach(x=>line(x,18,x+3,18,0,"W"));}
      if(SC.fence){rect(0,13,27,13,"N");[1,5,9,18,22,26].forEach(x=>rect(x,12,x,15,"N"));}
      if(SC.bush){ellipse(3,17,3.6,3,SC.bush);ellipse(24.5,17.5,3.2,2.6,SC.bush);
        [[2,15],[4.5,16.5],[3,19],[23,16],[25.5,18]].forEach(([x,y])=>ellipse(x,y,1,0.9,SC.flower||"K"));}
      // 소품
      if(SC.prop==="lighthouse"){rect(3,6,6,15,"W");rect(3,8,6,9,"R");rect(3,12,6,13,"R");rect(2,5,7,5,"R");ellipse(4.5,4,1.2,1.1,"Y");}
      if(SC.prop==="cabin"){rect(3,11,10,16,"N");line(2,11,6.5,7,1,"R");line(6.5,7,11,11,1,"R");rect(5,13,7,16,"E");ellipse(8.5,12.5,1,1,"Y");}
      if(SC.prop==="tree"){rect(4,12,5,17,"N");ellipse(4.5,9,4.4,4,SC.leaf);ellipse(23,10,3.6,3.4,SC.leaf);rect(22.5,13,23.5,17,"N");}
      if(SC.prop==="tent"){line(2,16,7,10,1,"O");line(7,10,12,16,1,"O");line(5,16,7,13,1,"N");line(7,13,9,16,1,"N");ellipse(20,17,1.6,1.4,"O");heart(20,15.5,1.2,"Y");}
      if(SC.prop==="sunflower"){[3,7,21,25].forEach(x=>{rect(x,13,x,18,"G");ellipse(x,11,2,1.9,"Y");ellipse(x,11,1,0.9,"N");});}
      if(SC.prop==="umbrella"){ellipse(13.5,7.5,7,3.4,"R");ellipse(13.5,7.5,4,2,"K");line(13.5,7,13.5,13,0,"N");
        [2,6,21,25,9,18].forEach(x=>line(x,2,x-1,5,0,"W"));ellipse(5,20,3,1,"L");ellipse(22,20,3,1,"L");}
      if(SC.prop==="xmas"){line(5,16,8,6,2,"G");line(8,6,11,16,2,"G");heart(8,4.5,1.3,"Y");
        [[6.5,10],[9.5,12],[7.5,14],[9,8]].forEach(([x,y],i)=>ellipse(x,y,0.8,0.8,["R","Y","P","C"][i]));
        rect(18,17,20,19,"R");rect(21,18,23,20,"P");}
      if(SC.prop==="festival"){line(0,2,13.5,5,0,"N");line(27,2,13.5,5,0,"N");
        [[3,3,"R"],[7,4,"Y"],[11,4.6,"C"],[16,4.6,"G"],[20,4,"P"],[24,3,"O"]].forEach(([x,y,c])=>heart(x,y+1,1.1,c));
        [[2,8],[25,8],[5,12],[22,12]].forEach(([x,y],i)=>heart(x,y,1.2,["K","Y","C","O"][i]));}
      // 주인공 햄스터 (흰 햄스터)
      const hx=SC.hx||13.5, hy=SC.hy||14.5;
      ellipse(hx-4.4,hy-5.6,2.1,2,"W"); ellipse(hx+4.4,hy-5.6,2.1,2,"W");
      ellipse(hx-4.4,hy-5.6,1.1,1,"K"); ellipse(hx+4.4,hy-5.6,1.1,1,"K");
      ellipse(hx,hy,6,5.4,"W"); ring(hx,hy,6,5.4,"N");
      ellipse(hx,hy+2.4,3.6,2.4,"E");
      ellipse(hx-2.2,hy-0.8,0.8,1.05,"D"); ellipse(hx+2.2,hy-0.8,0.8,1.05,"D");
      ellipse(hx-4,hy+1.1,1.4,0.9,"K"); ellipse(hx+4,hy+1.1,1.4,0.9,"K");
      heart(hx,hy+0.6,1,"R");
      if(SC.crown){rect(hx-2.4,hy-7.6,hx+2.4,hy-6.4,"Y");heart(hx,hy-8.2,1.1,"Y");}
    }else{ // 케이크 (kind 5)
      rect(4,15,23,20,"N"); rect(4,15,23,16,"W");
      rect(6,10,21,14,"K"); rect(6,10,21,11,"W");
      rect(9,6,18,9,"E"); rect(9,6,18,7,"R");
      [10,13,16].forEach(x=>{rect(x,3,x,5,"C");heart(x,2,1,"Y");});
      heart(8,18,1.8,"R"); heart(13.5,18,1.8,"Y"); heart(19,18,1.8,"P");
      heart(4,4,2,"P"); heart(23,4,2,"C");
    }
    // 같은 그림이 돌아와도 색 조합이 바뀌게: 주기마다 강조색 순환 교체
    const cycle=kind>=20?0:Math.floor(level/20)%4;
    if(cycle>0){
      const SWAP=cycle===1?{R:"P",P:"R",C:"T",T:"C",Y:"O",O:"Y",K:"M",M:"K"}
                :cycle===2?{G:"T",T:"G",Y:"K",K:"Y",B:"S",S:"B",O:"R",R:"O"}
                          :{L:"M",M:"L",G:"Q",Q:"G",R:"O",O:"R",C:"B",B:"C",P:"K",K:"P"};
      for(let i=0;i<b.length;i++)if(SWAP[b[i]])b[i]=SWAP[b[i]];
    }
    if(kind<20&&Math.floor(level/20)%2===1){ // 좌우 반전 변형
      const m=b.slice();
      for(let y=0;y<H;y++)for(let x=0;x<W;x++)b[idx(x,y)]=m[idx(W-1-x,y)];
    }
    // v4.0 색 통합: 비슷한 색조는 대표 단색으로 합쳐 한 판 색을 확 구분되게
    // v5.2: 61판 이후 그림 반복 티 줄이기 — 색 교환을 한 번 더 하고 81판부터 상하 반전.
    if(level>=60&&kind<20){
      const SWAP2={R:"O",O:"R",B:"P",P:"B",G:"C",C:"G",Y:"K",K:"Y"};
      for(let i=0;i<b.length;i++)if(SWAP2[b[i]])b[i]=SWAP2[b[i]];
      if(level>=80){const m=b.slice();for(let y=0;y<H;y++)for(let x=0;x<W;x++)b[idx(x,y)]=m[idx(x,H-1-y)];}
    }
    const CANON={M:"P",Q:"T",Z:"O",V:"K",A:"E",I:"E",S:"B",U:"B",X:"P",J:"G",F:"P"};
    for(let i=0;i<b.length;i++)if(CANON[b[i]])b[i]=CANON[b[i]];
    // 초반 레벨은 색 수를 줄여 튜토리얼급으로 쉽게 (레벨1~3: 6색, 4~6: 8색)
    if(level<6){
      const MAP6={L:"L",M:"L",Q:"G",Z:"Y",V:"R",E:"Y",A:"Y",I:"Y",N:"N",C:"B",G:"G",Y:"Y",R:"R",B:"B",P:"R",K:"R",D:"N",W:"Y",O:"R",T:"G",S:"B",U:"B",X:"R",J:"G",F:"R"};
      const MAP8={L:"L",M:"P",Q:"G",Z:"Y",V:"P",E:"Y",A:"O",I:"Y",N:"N",C:"B",G:"G",Y:"Y",R:"R",B:"B",P:"P",K:"P",D:"N",W:"Y",O:"O",T:"G",S:"B",U:"B",X:"P",J:"G",F:"R"};
      const map=level<3?MAP6:MAP8;
      for(let i=0;i<b.length;i++)b[i]=map[b[i]]||b[i];
    }
    return b;
  }

  // 사이드 길 모드: 초반 사방 열림, 중반 좌우 울타리, 후반 아래 입구만
  // level은 0부터. 표시 레벨 1~6 open, 7~14 sides, 15~ bottom.
  function modeForLevel(level){const phase=cycleLevel(level);return phase<6?"open":phase<14?"sides":"bottom";}
  // 판 바깥 칸(x=-1/W, y=-1/H)을 지나갈 수 있는가
  function outsidePassable(x,y,mode){
    if(x<-1||y<-1||x>W||y>H)return false;
    if(mode==="open")return true;
    if(mode==="sides")return y===H||(y===-1&&x>=0&&x<W); // 아래+위만, 좌우 울타리
    return y===H; // bottom: 아래 입구 줄만
  }
  // 구멍 입구에서 열린 바깥길/빈 칸으로 닿을 수 있는 가장자리 블록 집합
  // BFS 도달 집합 (v3.2: 타입 배열로 빠르게 — 생성 검증 반복 호출이 폰에서 멈춤처럼 보였음)
  function reachGrid(board,mode){
    const GW=W+2, reach=new Uint8Array(GW*(H+2)), q=new Int32Array(GW*(H+2));
    let qh=0,qt=0;
    const push=(x,y)=>{
      if(x<-1||y<-1||x>W||y>H)return;
      const k=(y+1)*GW+(x+1);
      if(reach[k])return;
      const outside=x<0||y<0||x>=W||y>=H;
      if(outside?!outsidePassable(x,y,mode):!!board[idx(x,y)])return;
      reach[k]=1;q[qt++]=k;
    };
    holeCols().forEach(x=>push(x,H));
    while(qh<qt){
      const k=q[qh++],x=(k%GW)-1,y=Math.floor(k/GW)-1;
      push(x+1,y);push(x-1,y);push(x,y+1);push(x,y-1);
    }
    return reach;
  }
  function accessible(board,mode,obstacles){
    mode=mode||"open";
    const GW=W+2, reach=reachGrid(board,mode), acc=new Set();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      if(!board[idx(x,y)])continue;
      if(obstacles&&obstacles[idx(x,y)])continue; // v5.2 얼음/?/숫자 칸은 열리기 전엔 못 먹는다
      const k=(y+1)*GW+(x+1);
      if(reach[k+1]||reach[k-1]||reach[k+GW]||reach[k-GW])acc.add(idx(x,y));
    }
    return acc;
  }
  function reachableEmpty(board,mode){
    mode=mode||"open";
    const GW=W+2, reach=reachGrid(board,mode), cells=new Set();
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)
      if(reach[(y+1)*GW+(x+1)])cells.add(idx(x,y));
    return cells;
  }

  // 구멍(판 아래 가운데) -> 바깥/빈 칸만 지나 목표 블록까지의 경로 (BFS)
  // 반환: [{x,y}...] 격자 좌표 (판 바깥은 -1/W/H), 마지막은 목표 칸. 경로 없으면 null.
  // 블록이 있는 칸은 목표 칸을 제외하고 통과하지 않는다.
  function findPath(board,target,mode){
    mode=mode||"open";
    const tx=target%W, ty=Math.floor(target/W);
    const passable=(x,y)=>{
      if(x<-1||y<-1||x>W||y>H)return false;
      if(x===tx&&y===ty)return true; // 목표 칸은 도착점으로만 허용
      if(x<0||y<0||x>=W||y>=H)return outsidePassable(x,y,mode); // 열린 바깥길만
      return !board[idx(x,y)]; // 빈 칸만
    };
    if(!passable(tx,ty))return null;
    const key=(x,y)=>(y+1)*(W+2)+(x+1);
    const prev=new Map(), q=[];
    // 입구: 판 아래 가운데 두 칸 (구멍 위치)
    for(const sx of holeCols()){
      if(!prev.has(key(sx,H))){prev.set(key(sx,H),null);q.push([sx,H]);}
    }
    let head=0, found=false;
    while(head<q.length){
      const [x,y]=q[head++];
      if(x===tx&&y===ty){found=true;break;}
      for(const [dx,dy] of [[0,-1],[-1,0],[1,0],[0,1]]){
        const nx=x+dx, ny=y+dy;
        if(!passable(nx,ny)||prev.has(key(nx,ny)))continue;
        // 목표 칸에는 인접한 빈/바깥 칸에서만 들어간다 (BFS 특성상 자동 보장)
        prev.set(key(nx,ny),[x,y]);q.push([nx,ny]);
      }
    }
    if(!found&&!prev.has(key(tx,ty)))return null;
    const path=[];let cur=[tx,ty];
    while(cur){path.push({x:cur[0],y:cur[1]});cur=prev.get(key(cur[0],cur[1]));}
    path.reverse();
    return path;
  }

  // 현재 칸 -> 다음 목표 칸 경로 (빈 칸/열린 바깥길만, 시작·목표 칸 허용)
  function bfsPath(board,starts,isGoal,mode){
    mode=mode||"open";
    const key=(x,y)=>(y+1)*(W+2)+(x+1);
    const prev=new Map(), q=[];
    for(const [sx,sy] of starts){
      if(!prev.has(key(sx,sy))){prev.set(key(sx,sy),null);q.push([sx,sy]);}
    }
    const startKeys=new Set(starts.map(([x,y])=>key(x,y)));
    let head=0, goal=null;
    while(head<q.length){
      const [x,y]=q[head++];
      if(isGoal(x,y)&&!startKeys.has(key(x,y))){goal=[x,y];break;}
      for(const [dx,dy] of [[0,-1],[-1,0],[1,0],[0,1]]){
        const nx=x+dx, ny=y+dy;
        if(nx<-1||ny<-1||nx>W||ny>H||prev.has(key(nx,ny)))continue;
        const outside=nx<0||ny<0||nx>=W||ny>=H;
        const ok=isGoal(nx,ny)||(outside?outsidePassable(nx,ny,mode):!board[idx(nx,ny)]);
        if(!ok)continue;
        prev.set(key(nx,ny),[x,y]);q.push([nx,ny]);
      }
    }
    if(!goal)return null;
    const path=[];let cur=goal;
    while(cur){path.push({x:cur[0],y:cur[1]});cur=prev.get(key(cur[0],cur[1]));}
    path.reverse();
    return path;
  }
  function findPathBetween(board,fromIdx,toIdx,mode){
    const fx=fromIdx%W, fy=Math.floor(fromIdx/W), tx=toIdx%W, ty=Math.floor(toIdx/W);
    if(fromIdx===toIdx)return [{x:fx,y:fy}];
    return bfsPath(board,[[fx,fy]],(x,y)=>x===tx&&y===ty,mode);
  }
  function findPathToHole(board,fromIdx,mode){
    const fx=fromIdx%W, fy=Math.floor(fromIdx/W);
    const hc=holeCols();
    return bfsPath(board,[[fx,fy]],(x,y)=>y===H&&(x===hc[0]||x===hc[1]),mode);
  }

  // 볼에 넣을 다음 먹이 선택: 집은 뒤에도 같은 색 길이 최대한 열려 있는 칸을 고른다.
  // (가장자리부터 잘못 벗기면 안쪽이 봉인돼 막히는 것을 방지)
  // 볼에 넣을 다음 먹이 선택 (v4.2): 현재 위치에서 가장 가까운 닿는 같은 색부터 먹는다.
  // 좌우를 왔다 갔다 하지 않게 BFS 실제 이동 거리로 고르고, 비슷한 거리(+2칸) 안에서는
  // 길이 더 열리는 칸을 우선해 안쪽 봉인을 막는다. fromIdx가 없으면 구멍 입구 기준.
  // ===== v5.2 격자 장애물 (참고 사진의 얼음·?·숫자 블록) =====
  // obstacles[i]: null | "ice" | "q" | 숫자(남은 카운트>0)
  //  - 얼음: 못 먹는다. 주변 8칸 중 하나가 지워지면 녹아 원래 색이 된다.
  //  - ?: 색 숨김. 길이 닿으면(닿는 빈 칸과 인접) 색이 공개되고 먹을 수 있다.
  //  - 숫자: 못 먹는다. 주변 8칸이 지워질 때마다 1씩 줄고 0이 되면 열린다.
  // 색/개수는 그대로라 집 숫자(용량 배수)는 변하지 않는다.
  // 잠금 장치는 "10개 크기" 한 덩어리다 (2026-12-27 오너 정정: 블랙처리
  // 10개 이상 가리라는 말을 잠금 블럭을 많이 만들라는 뜻으로 오해하면 안 됨).
  // 흩어진 잠금 칸 25~41개 대신 10칸짜리 잠금 구역 1~2개만 둔다.
  // 블랙 커튼(닿지 않는 열 전체 가림)은 별개 혜택으로 그대로 유지한다.
  function obstaclePlan(level){
    const d=level+1;
    if(d<61)return null;
    if(d<=70)return {ice:d===61?0.008:0.016,lockClusters:0,lockSize:10}; // 61 얼음 튜토리얼
    if(d<=80)return {ice:0.016,lockClusters:1,lockSize:10};              // 잠금 구역 1개(10칸)
    if(d<=90)return {ice:0.014,lockClusters:2,lockSize:10};              // 잠금 구역 2개(각 10칸)
    return {ice:0.018,lockClusters:2,lockSize:10};                       // 91~100 조합
  }
  function placeObstacles(level,board,rand){
    const plan=obstaclePlan(level);
    const obs=new Array(board.length).fill(null);
    if(!plan)return obs;
    const total=board.filter(Boolean).length;
    const wantIce=Math.round(total*plan.ice);
    const cand=[];
    for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(board[idx(x,y)])cand.push(idx(x,y));
    for(let i=cand.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[cand[i],cand[j]]=[cand[j],cand[i]];}
    const taken=new Set();
    // 잠금 구역: 10칸 한 덩어리로 자란다. 안쪽(가장자리 2칸 제외)에서 시작해
    // 덩어리와 많이 붙은 칸을 우선해 뭉툭한 모양으로, 구역끼리는 떨어뜨린다.
    // 첫 구역은 q(길이 닿으면 열림), 둘째 구역은 단계 잠금(주변을 지울수록 풀림).
    const clusterSeeds=[];
    for(let c=0;c<plan.lockClusters;c++){
      const seed=cand.find(i=>{
        const x=i%W,y=Math.floor(i/W);
        if(x<2||y<2||x>=W-2||y>=H-2||obs[i])return false;
        return clusterSeeds.every(s=>Math.abs((s%W)-x)+Math.abs(Math.floor(s/W)-y)>=8);
      });
      if(seed===undefined)break;
      clusterSeeds.push(seed);
      const cells=new Set([seed]);
      while(cells.size<plan.lockSize){
        const frontier=new Map();
        cells.forEach(j=>{
          const x=j%W,y=Math.floor(j/W);
          for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
            const nx=x+dx,ny=y+dy;
            if(nx<1||ny<1||nx>=W-1||ny>=H-1)continue;
            const k=idx(nx,ny);
            if(!board[k]||obs[k]||cells.has(k))continue;
            frontier.set(k,(frontier.get(k)||0)+1);
          }
        });
        if(!frontier.size)break;
        const opts=[...frontier.entries()].map(e=>[e[0],e[1],rand()]).sort((a,b)=>b[1]-a[1]||a[2]-b[2]); // 동률 난수는 미리 부여(엔진별 정렬 차이로 배치가 달라지지 않게, Codex 검수)
        cells.add(opts[0][0]);
      }
      cells.forEach(i=>{obs[i]=c===0?"q":2+Math.floor(rand()*2);taken.add(i);});
    }
    // 얼음: 잠금 구역과 붙지 않게 흩어 놓는다(뭉치면 서로 못 녹인다).
    const farEnough=(i)=>{const x=i%W,y=Math.floor(i/W);
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(taken.has(idx(x+dx,y+dy)))return false;return true;};
    let placedIce=0;
    for(const i of cand){
      if(placedIce>=wantIce)break;
      if(obs[i]||!farEnough(i))continue;
      obs[i]="ice";taken.add(i);placedIce++;
    }
    return obs;
  }
  // ? 공개: 닿는 빈 칸/열린 바깥길과 인접한 ? 칸은 색이 드러난다.
  function refreshQuestion(state){
    if(!state.obstacles)return [];
    const reach=reachGrid(state.board,state.mode),GW=W+2,changed=[];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const i=idx(x,y);
      if(state.obstacles[i]!=="q"||!state.board[i])continue;
      const k=(y+1)*GW+(x+1);
      if(reach[k+1]||reach[k-1]||reach[k+GW]||reach[k-GW]){state.obstacles[i]=null;changed.push(i);}
    }
    return changed;
  }
  // 칸 하나가 지워진 뒤 주변 장애물 갱신. 바뀐 칸 목록 반환(화면 다시 그리기용).
  function onCellCleared(state,cell){
    if(!state.obstacles)return [];
    const x=cell%W,y=Math.floor(cell/W),changed=[];
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
      if(!dx&&!dy)continue;
      const nx=x+dx,ny=y+dy;
      if(!inB(nx,ny))continue;
      const i=idx(nx,ny),o=state.obstacles[i];
      if(!o||!state.board[i])continue;
      if(o==="ice"||o==="q"){state.obstacles[i]=null;changed.push(i);}
      else if(typeof o==="number"){state.obstacles[i]=o-1>0?o-1:null;changed.push(i);}
    }
    return changed.concat(refreshQuestion(state));
  }
  function pickSafeCell(board,layers,color,mode,reserved,fromIdx,obstacles){
    const accSet=accessible(board,mode,obstacles);
    const acc=[...accSet].filter(i=>board[i]===color&&!(reserved&&reserved.has(i)));
    if(!acc.length)return -1;
    let sameBefore=0; accSet.forEach(i=>{if(board[i]===color)sameBefore++;});
    // BFS 거리: 빈 칸/열린 바깥길만 지나고, 후보 칸은 도착점으로만 허용
    const cand=new Set(acc), GW=W+2;
    const dist=new Int32Array(GW*(H+2)).fill(-1), q=new Int32Array(GW*(H+2));
    let qh=0,qt=0;
    const push=(x,y,d)=>{
      if(x<-1||y<-1||x>W||y>H)return;
      const k=(y+1)*GW+(x+1);
      if(dist[k]>=0)return;
      const outside=x<0||y<0||x>=W||y>=H;
      const ok=outside?outsidePassable(x,y,mode):(!board[idx(x,y)]||cand.has(idx(x,y)));
      if(!ok)return;
      dist[k]=d;q[qt++]=k;
    };
    if(fromIdx!=null&&fromIdx>=0)push(fromIdx%W,Math.floor(fromIdx/W),0);
    else holeCols().forEach(x=>push(x,H,0));
    while(qh<qt){
      const k=q[qh++],x=(k%GW)-1,y=Math.floor(k/GW)-1,d=dist[k];
      if(inB(x,y)&&cand.has(idx(x,y))&&d>0)continue; // 후보 칸을 통과해 가지 않는다
      push(x+1,y,d+1);push(x-1,y,d+1);push(x,y+1,d+1);push(x,y-1,d+1);
    }
    let minDist=Infinity;
    const info=acc.map(cell=>{
      const x=cell%W,y=Math.floor(cell/W);
      let d=dist[(y+1)*GW+(x+1)]; if(d<0)d=9999;
      if(d<minDist)minDist=d;
      let same=sameBefore;
      if(!layers||layers[cell]<=1){
        same--;
        for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
          const nx=x+dx,ny=y+dy;
          if(inB(nx,ny)&&board[idx(nx,ny)]===color&&!accSet.has(idx(nx,ny)))same++;
        }
      }
      return {cell,d,same};
    });
    // 가장 가까운 무리(+2칸) 안에서 길 열림이 가장 좋은 칸, 동점이면 더 가까운 칸
    const near=info.filter(o=>o.d<=minDist+2);
    near.sort((a,b)=>b.same-a.same||a.d-b.d);
    return near[0].cell;
  }
  // 난이도 구조 (2026-12-24): 열 배정 = 솔루션 깊이 블록 + 창(window) 섞기.
  // 창 크기가 깊이 분산 정도를 바꾸며, 효과는 그림/시드와 상호작용한다. 판별 값은
  // 오프라인 게이트(힌트 완주 + 환자형 reach/blind 승률 구간) 탐색으로 정했다.
  const DIFF_WINDOWS=[
    16,16,12,2,20,12,12,8,20,4,
    24,12,4,16,24,8,2,12,16,16,
    6,6,10,3,3,16,16,3,4,6,
    16,2,12,2,3,4,4,4,3,10,
    2,8,8,12,6,8,16,10,3,16,
    2,10,3,12,3,3,8,4,4,12,
    6,8,4,2,6,16,16,3,10,8,
    8,16,10,16,4,10,12,10,2,8,
    8,10,8,3,3,6,3,6,16,10,
    12,6,2,3,8,4,12,16,12,8
  ];
  function diffWindowFor(level){
    if(level>=0&&level<DIFF_WINDOWS.length)return DIFF_WINDOWS[level];
    const d=level+1;return d<=20?16:(d<=60?10:8);
  }
  // 생성: 벗겨내기 시뮬레이션으로 클리어 순서(솔루션)를 만들며 상자 생성
  function makeOnce(level,seedSalt){
    const mode=modeForLevel(level);
    const tier=tierForLevel(level);
    const board=paint(level);
    // 겹수: 구간이 올라갈수록 그림이 두꺼워져 운반 횟수가 늘어난다 (플레이 시간 구성)
    const layers=board.map(c=>c?tier.layers:0);
    const total=layers.reduce((a,n)=>a+n,0);
    const rand=rng((level+1)*2654435761+seedSalt*104729);
    const sim=board.slice(), simLayers=layers.slice(), seq=[]; let id=0, guard=0;
    while(sim.some(Boolean)&&guard++<500){
      const acc=accessible(sim,mode);
      const byColor={};
      acc.forEach(i=>{const c=sim[i];(byColor[c]=byColor[c]||[]).push(i);});
      let colors=Object.keys(byColor);
      if(!colors.length)break;
      // 큰 상자가 되도록 닿는 블록이 충분한 색을 우선 선택
      const big=colors.filter(c=>byColor[c].length>=10);
      if(big.length)colors=big;
      let pick=colors[0],best=-1;
      for(const c of colors){const score=byColor[c].length*(0.35+rand());if(score>best){best=score;pick=c;}}
      const want=tier.wantMin+Math.floor(rand()*tier.wantSpan);
      // 같은 색을 벗겨내며 want개까지 한 상자로 묶는다 (상자 수 감소 = 결정 부담 감소).
      // 벗기는 동안 길이 열리므로 안쪽 같은 색도 같은 상자에 들어간다.
      let take=0, guard2=0;
      while(take<want&&guard2++<10000){
        const acc2=accessible(sim,mode);
        const cells=[...acc2].filter(i=>sim[i]===pick&&simLayers[i]>0);
        if(!cells.length)break;
        let progressed=false;
        for(const cell of cells){
          if(take>=want)break;
          while(take<want&&simLayers[cell]>0){
            simLayers[cell]--;take++;progressed=true;
            if(simLayers[cell]<=0){sim[cell]=null;break;}
          }
        }
        if(!progressed)break;
      }
      if(take<=0)break;
      const cap=tier.capMin+Math.floor(rand()*(tier.capMax-tier.capMin+1));
      seq.push({id:id++,c:pick,n:take,cap});
    }

    // 볼주머니 딱 떨어짐: 모든 집 숫자를 용량의 배수로 맞춘다.
    // 같은 색 다음 집으로 나머지를 넘기는 것은 안전하다(열린 칸은 계속 열려 있음).
    // 마지막 집은 용량 배수인 부분들로 나눠 어느 귀환도 덜 차지 않게 한다.
    function splitExact(n,lo,hi){
      if(n<=0)return [];
      const best=new Array(n+1).fill(null);best[0]=[];
      for(let s=1;s<=n;s++){
        for(let part=s;part>=1;part--){
          if(!best[s-part])continue;
          let cap=0;
          for(let c=hi;c>=lo;c--)if(part%c===0){cap=c;break;}
          if(!cap)continue;
          const cand=[...best[s-part],{n:part,cap}];
          if(!best[s]||cand.length<best[s].length)best[s]=cand;
        }
      }
      return best[n];
    }
    {
      const byColor={};
      seq.forEach(b=>(byColor[b.c]=byColor[b.c]||[]).push(b));
      const drop=new Set(), extraAfter=new Map();
      for(const c of Object.keys(byColor)){
        const list=byColor[c];
        for(let i=0;i<list.length-1;i++){
          const b=list[i], next=list[i+1];
          b.cap=tier.capMin+Math.floor(rand()*(tier.capMax-tier.capMin+1));
          if(b.n<b.cap){next.n+=b.n;drop.add(b);}
          else{const excess=b.n%b.cap;if(excess){b.n-=excess;next.n+=excess;}}
        }
        const last=list[list.length-1];
        let parts=splitExact(last.n,tier.capMin,tier.capMax)||splitExact(last.n,5,15);
        if(!parts){
          // 마지막이 5개 미만이면 앞 집에서 빌려와 양쪽 다 딱 떨어지게 맞춘다.
          const prev=list.slice(0,-1).filter(b=>!drop.has(b)).pop();
          if(prev){
            for(let x=1;x<prev.n&&!parts;x++){
              const pn=prev.n-x, ln=last.n+x;
              let pcap=0;for(let cc=15;cc>=5;cc--)if(pn%cc===0){pcap=cc;break;}
              const lp=splitExact(ln,5,15);
              if(pcap&&lp){prev.n=pn;prev.cap=pcap;last.n=ln;parts=lp;}
            }
          }
        }
        if(!parts)parts=[{n:last.n,cap:last.n}]; // 색 전체가 5개 미만인 극단만 용량=숫자
        last.n=parts[0].n;last.cap=parts[0].cap;
        if(parts.length>1)extraAfter.set(last,parts.slice(1).map(p=>({id:0,c:last.c,n:p.n,cap:p.cap})));
      }
      const normalized=[];
      for(const b of seq){
        if(drop.has(b))continue;
        normalized.push(b);
        if(extraAfter.has(b))normalized.push(...extraAfter.get(b));
      }
      seq.length=0;seq.push(...normalized);
      seq.forEach((b,i)=>b.id=i);
    }
    // 난이도 구조 (2026-12-24): 솔루션 깊이 블록 열 배정.
    // seq(벗겨내기 솔루션 순서)를 창(window) 단위로 섞은 뒤 연속 구간 4덩어리를
    // 열로 나눠, 열마다 깊이 정체성(얕은 열/깊은 열)을 만든다. 앞집 깊이가
    // 분산돼 "닿는 집만 보내기"만으로는 대기 5칸이 부분 stranded 집으로 차서
    // 막히고, 어느 열을 먼저 팔지 고민해야 한다. 창이 클수록 깊이가 섞여 쉬워진다.
    // 옛 방식(colSwitch 순서 배정+함정 열 회전+앞집 같은 색 중복 강제)은
    // 앞집이 거의 항상 닿아 reach-random 승률 86~100%였다 (difficulty 분석).
    const cols=[[],[],[],[]];
    const colOf={};
    {
      const win=Math.max(1,diffWindowFor(level)|0);
      const jittered=[];
      for(let i=0;i<seq.length;i+=win){
        const chunk=seq.slice(i,i+win);
        for(let j=chunk.length-1;j>0;j--){const k=Math.floor(rand()*(j+1));[chunk[j],chunk[k]]=[chunk[k],chunk[j]];}
        jittered.push(...chunk);
      }
      // 열 길이 균형(차이 최대 1)으로 연속 구간 배정, 열 순서는 시드로 섞어
      // 깊은 열이 항상 같은 위치에 오지 않게 한다.
      const base=Math.floor(jittered.length/4), rem=jittered.length%4;
      const blocks=[];let at=0;
      for(let c=0;c<4;c++){const size=base+(c<rem?1:0);blocks.push(jittered.slice(at,at+size));at+=size;}
      const order=[0,1,2,3];
      for(let i=3;i>0;i--){const j=Math.floor(rand()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
      order.forEach((bi,ci)=>{cols[ci]=blocks[bi];});
      cols.forEach((c,ci)=>c.forEach(b=>colOf[b.id]=ci));
    }
    // v4.4 최종 점검: 용량 배수가 아니거나 용량보다 작은 집이 남으면
    // (예: 2개·볼주머니 8개) 출동 조건에 걸려 영구히 막힌다. 반드시 제거한다.
    for(let i=seq.length-1;i>=0;i--){
      const b=seq[i];
      if(b.n>=b.cap&&b.cap>=5&&b.cap<=15&&b.n%b.cap===0)continue;
      let fixed=false;
      for(let c=Math.min(15,b.n);c>=5;c--)if(b.n%c===0){b.cap=c;fixed=true;break;}
      if(fixed)continue;
      // v4.6: 같은 색 전체를 딱 떨어지는 부분들로 다시 나눈다.
      // seq뿐 아니라 이미 만들어진 cols에서도 불량 집을 반드시 제거한다
      // (예전 코드는 seq에서만 지워 2개·용량2 집이 열에 남을 수 있었다).
      const same=seq.filter(o=>o.c===b.c);
      const total=same.reduce((a,o)=>a+o.n,0);
      const parts=splitExact(total,5,15);
      if(parts&&same.length){
        const first=same[0];
        const colIdx=cols.findIndex(c=>c.includes(first));
        const posInCol=colIdx>=0?cols[colIdx].indexOf(first):-1;
        for(const o of same){
          const si=seq.indexOf(o);if(si>=0)seq.splice(si,1);
          for(const c of cols){const ci2=c.indexOf(o);if(ci2>=0)c.splice(ci2,1);}
        }
        const newBoxes=parts.map(p=>({id:0,c:b.c,n:p.n,cap:p.cap}));
        seq.push(...newBoxes);
        if(colIdx>=0)cols[colIdx].splice(Math.max(0,posInCol),0,...newBoxes);
        else cols[0].push(...newBoxes);
        i=seq.length; // seq가 바뀌었으니 처음부터 다시 점검
      }else b.cap=b.n; // 색 전체가 5개 미만인 극단만 용량=숫자로 딱 맞춤
    }
    seq.forEach((b,i)=>b.id=i);
    // 🎀 짝꿍 리본 (레벨 8부터 가끔): 인접 열에서 같은 행에 있는 두 집,
    // 또는 솔루션 순서에서 연속이며 인접 열에 있는 두 집을 묶는다.
    // 깊이 블록 배정에서는 연속 seq 쌍이 드물어 같은 행 쌍이 주 후보이며,
    // 어느 쌍이든 clearGreedy probe를 통과한 배치만 채택한다.
    const pairCandidates=()=>{
      const seen=new Set(),out=[];
      const add=(a,b)=>{if(!a||!b||a===b)return;const k=Math.min(a.id,b.id)+'-'+Math.max(a.id,b.id);
        if(seen.has(k))return;seen.add(k);out.push([a,b]);};
      for(let ci=0;ci+1<cols.length;ci++)
        for(let p=0;p<Math.min(cols[ci].length,cols[ci+1].length);p++)add(cols[ci][p],cols[ci+1][p]);
      for(let i=0;i+1<seq.length;i++)
        if(Math.abs(colOf[seq[i].id]-colOf[seq[i+1].id])===1)add(seq[i],seq[i+1]);
      return out;
    };
    let ribbon=null;
    if(tier.special==="ribbon"){
      // ⭐20판: 짝꿍 리본을 여러 쌍 명시 배치 — 두 칸을 미리 비워둘지 고민하게.
      // 솔루션 순서에서 연속되고 인접 열인 쌍만, 클리어 검증 통과분만 채택.
      ribbon=[];
      const used=new Set();
      const cands=pairCandidates();
      cands.sort((x,y)=>(y[0].n+y[1].n)-(x[0].n+x[1].n));
      let probeTries=0;
      for(const [a,b] of cands){
        if(ribbon.length>=6||probeTries>=24)break; // 최대 3쌍, 큰 쌍부터 (두 칸 점유 리스크)
        if(used.has(a.id)||used.has(b.id))continue;
        probeTries++;
        a.pair="r"+a.id;a.partner=b.id;b.pair="r"+a.id;b.partner=a.id;
        const probe={board:board.slice(),layers:layers.slice(),cols:JSON.parse(JSON.stringify(cols)),
          slots:[null,null,null,null,null],mode,solution:seq.map(x=>x.id),ribbon:[...ribbon,a.id,b.id]};
        if(clearGreedy(probe)){used.add(a.id);used.add(b.id);ribbon.push(a.id,b.id);}
        else{delete a.pair;delete a.partner;delete b.pair;delete b.partner;}
      }
      if(!ribbon.length)ribbon=null;
    }else if(!tier.special&&level>=7&&level%3!==1&&rand()<0.8){ // 레벨 8부터, 세 레벨 중 두 레벨꼴로 가끔 (특별판 제외)
      const cands=pairCandidates();
      if(cands.length){
        // 작은 상자 쌍을 우선 (대기칸 2개를 오래 점유하지 않게)
        cands.sort((x,y)=>(x[0].n+x[1].n)-(y[0].n+y[1].n));
        const pool=cands.slice(0,Math.max(1,Math.ceil(cands.length/2)));
        const [a,b]=pool[Math.floor(rand()*pool.length)];
        a.pair="r"+a.id;a.partner=b.id;
        b.pair="r"+a.id;b.partner=a.id;
        ribbon=[a.id,b.id];
        // 닿는 색 우선으로 함께 출동해도 클리어되는 배치만 채택
        const probe={board:board.slice(),layers:layers.slice(),cols:JSON.parse(JSON.stringify(cols)),
          slots:[null,null,null,null,null],mode,solution:seq.map(x=>x.id),ribbon};
        if(!clearGreedy(probe)){
          delete a.pair;delete a.partner;delete b.pair;delete b.partner;
          ribbon=null;
        }
      }
    }
    // v5.2 장애물 (참고 이미지의 ?/잠금 블록): ? 집은 맨 앞에 오기 전까지
    // 색/숫자를 숨겨 정보 난이도를 올리고(로직 무변경), 잠금 집은 남은
    // 블록이 기준 이하로 줄어야 출동할 수 있어 열을 급히 파는 전략을 막는다.
    // 잠금은 솔루션 순서 후반 집에만 걸고 해제 기준에 여유를 둬, 고민하면
    // 깨지는 구조와 검증된 시드의 클리어 경로를 유지한다.
    if(level>=6){
      seq.forEach(b=>{if(!b.pair&&(b.id*7+level)%3===0)b.mystery=true;});
    }
    // v5.2: 61판부터 격자 장애물. 배치는 시드 결정적이라 증명된 시드 표로 재현된다.
    // 잠금 구역 위치 고정표: strict 5칸(clearGreedy+clearRealPlay 5칸) 통과를
    // 오프라인 탐색으로 확인한 판만 장애물 배치 시드를 바꾼다 (2026-12-27).
    const OBSTACLE_SALT={80:4,83:9,86:2,87:8,88:4,91:23,93:3,94:34,95:14};
    const obstacles=placeObstacles(level,board,rng((level+1)*40503+seedSalt*7919+13+(OBSTACLE_SALT[level]||0)*104729));
    refreshQuestion({board,mode,obstacles}); // 시작부터 길에 닿은 ?는 공개 상태로 시작
    const sc2=sceneData(level);
    return {level,mode,tier,picture:pictureForLevel(level),theme:themeForLevel(level),
      board,originalBoard:board.slice(),layers,cols,slots:[null,null,null,null,null],solution:seq.map(s=>s.id),total,ribbon,obstacles,
      display:sc2?sc2.display:null};
  }
  // 정책별 승률 (v4.6): 실제 플레이처럼 대기칸이 비는 대로 집을 보내고,
  // 상자는 볼 용량 x 동시 왕복만큼만 한 웨이브에 운반한다 (대기칸 점유 반영).
  // policy: random(막 누르기) / newColor(그림 안 보고 새 색만 계속 넣기 —
  // Jindorose님 실기기에서 거의 다 깨지던 단순 전략) / leftmost /
  // picture(그림 인지: 닿는 색 중 영역을 여는 집 우선, 같은 색 반복 출동 허용,
  // 닿지 않는 집은 대기 중 집이 없을 때만)
  function policyWinRate(g,policy,trials,seed,maxWins,screen){
    const rand=rng(seed);let win=0;
    const perSlot=g.tier?g.tier.perSlot:1;
    for(let t=0;t<trials;t++){
      const st=JSON.parse(JSON.stringify({board:g.board,layers:g.layers,cols:g.cols,slots:g.slots,mode:g.mode,obstacles:g.obstacles}));
      let guard=0,carriedTotal=0;const totalCells=g.total||st.board.filter(Boolean).length;
      while(guard++<20000){
        if(!st.board.some(Boolean)){win++;break;}
        while(st.slots.includes(null)&&st.cols.some(c=>c.length)){
          // 지금 실제로 출동 가능한 맨 앞 집만 후보로 삼는다.
          // 출동 불가한 짝꿍(짝이 맨 앞이 아니거나 빈칸<2)을 뽑았다고
          // 다른 집을 보낼 수 있는데도 패배로 세면 승률이 과소평가된다 (닷찌 검수).
          const free=st.slots.filter(x=>!x).length;
          const cands=[];
          st.cols.forEach((c,ci)=>{
            const box=c[0]; if(!box||isLocked(st,box))return;
            if(box.pair){
              const pcol=st.cols.findIndex(cc=>cc[0]&&cc[0].id===box.partner);
              if(free>=2&&pcol>ci)cands.push({ci,box,partner:st.cols[pcol][0]});
            }else if(free>=1)cands.push({ci,box});
          });
          if(!cands.length)break;
          let pick=null;
          if(policy==="leftmost")pick=cands[0];
          else if(policy==="newColor"){
            const slotColors=new Set(st.slots.filter(Boolean).map(b=>b.c));
            const fresh=cands.filter(x=>!slotColors.has(x.box.c)||(x.partner&&!slotColors.has(x.partner.c)));
            const pool=fresh.length?fresh:cands;
            pick=pool[Math.floor(rand()*pool.length)];
          }else if(policy==="picture"){
            const acc=accessible(st.board,st.mode,st.obstacles);const reach={};
            acc.forEach(i=>reach[st.board[i]]=(reach[st.board[i]]||0)+1);
            cands.forEach(x=>x.reach=(reach[x.box.c]||0)+(x.partner?(reach[x.partner.c]||0):0));
            const ok=cands.filter(x=>x.reach>0);
            if(!ok.length){
              if(st.slots.some(Boolean))break; // 길 열릴 때까지 기다린다
              pick=cands.slice().sort((a,b)=>a.box.n-b.box.n)[0];
            }else{
              for(const x of ok){
                // 이 집 색들의 닿는 칸을 제거했을 때 새로 닿는 칸(영역 열림) 추정
                const board2=st.board.slice();
                let budget=x.box.n+(x.partner?x.partner.n:0);
                for(const i of acc){
                  if(budget<=0)break;
                  if(board2[i]===x.box.c||(x.partner&&board2[i]===x.partner.c)){board2[i]=null;budget--;}
                }
                const opened=accessible(board2,st.mode,st.obstacles).size-acc.size;
                const need=x.box.n+(x.partner?x.partner.n:0);
                x.score=x.reach*100-need+opened*0.01;
              }
              pick=ok.sort((a,b)=>b.score-a.score)[0];
            }
          }else pick=cands[Math.floor(rand()*cands.length)];
          if(!pick)break;
          const box=st.cols[pick.ci][0];
          if(box.pair){
            const pcol=st.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
            const partner=st.cols[pcol].shift();st.cols[pick.ci].shift();
            st.slots[st.slots.indexOf(null)]={...box,left:box.n};
            st.slots[st.slots.indexOf(null)]={...partner,left:partner.n};
            collapseCol(st,Math.max(pick.ci,pcol));collapseCol(st,Math.min(pick.ci,pcol));
          }else{
            st.cols[pick.ci].shift();
            st.slots[st.slots.indexOf(null)]={...box,left:box.n};
            collapseCol(st,pick.ci);
          }
        }
        const acc=accessible(st.board,st.mode,st.obstacles);
        const reserved=new Set();let carried=0;
        for(let si=0;si<5;si++){
          const box=st.slots[si];if(!box||box.left<=0)continue;
          let take=0;const limit=Math.min(box.left,(box.cap||10)*perSlot);
          for(const cell of acc){
            if(take>=limit)break;
            if(st.board[cell]!==box.c||reserved.has(cell))continue;
            reserved.add(cell);
            while(take<limit&&st.layers[cell]>0){
              st.layers[cell]--;take++;
              if(st.layers[cell]<=0){st.board[cell]=null;onCellCleared(st,cell);break;}
            }
          }
          box.left-=take;carried+=take;
        }
        for(let si=0;si<5;si++)if(st.slots[si]&&st.slots[si].left<=0)st.slots[si]=null;
        carriedTotal+=carried;
        if(screen&&carriedTotal>totalCells*0.55){win++;break;} // 선별 근사: 55% 넘게 운반하면 승으로 간주
        if(!st.board.some(Boolean)){win++;break;}
        if(carried===0){
          if(policy!=="picture")break; // 막힘
          // 그림 인지: 아무도 못 먹으면 앞 집 하나를 보내 뒤를 연다 (clearGreedy와 동일)
          const free2=st.slots.filter(x=>!x).length;
          const fronts=st.cols.map((c,ci)=>({ci,box:c[0]})).filter(x=>x.box&&!isLocked(st,x.box))
            .filter(x=>!x.box.pair||(free2>=2&&st.cols.some(c=>c[0]&&c[0].id===x.box.partner)));
          if(!(free2>0&&fronts.length))break;
          const pick2=fronts[0],box2=st.cols[pick2.ci][0];
          if(box2.pair){
            const pcol2=st.cols.findIndex(c=>c[0]&&c[0].id===box2.partner);
            const partner2=st.cols[pcol2].shift();st.cols[pick2.ci].shift();
            st.slots[st.slots.indexOf(null)]={...box2,left:box2.n};
            st.slots[st.slots.indexOf(null)]={...partner2,left:partner2.n};
            collapseCol(st,Math.max(pick2.ci,pcol2));collapseCol(st,Math.min(pick2.ci,pcol2));
          }else{
            st.cols[pick2.ci].shift();
            st.slots[st.slots.indexOf(null)]={...box2,left:box2.n};
            collapseCol(st,pick2.ci);
          }
        }
      }
      if(maxWins!==undefined&&win>maxWins)return win/trials; // 선별용 조기 종료(하한값)
    }
    return win/trials;
  }
  function randomWinRate(g,trials,seed){return policyWinRate(g,"random",trials,seed);}
  // v4.7 증명된 시드 표 (닷찌 v4.5 검수 P1): 1~100판은 오프라인에서
  // 힌트 정책 웨이브(clearGreedy)+실제 왕복 재생(clearRealPlay 5칸 단독)+
  // 힌트 즉시 적용+난이도 정책(무작위/새 색)까지 검증한 시드만 쓴다.
  // 옛 make()는 시간 예산에 따라 후보가 달라지고, 실제 재생 통과 후보가
  // 없으면 검증 안 된 cands[0]나 makeOnce(level,999)를 반환했다
  // (실제 재생 55/60, 60판 1,992개 남기고 lost). 그 폴백은 전부 제거했다.
  // 같은 레벨은 항상 같은 판이라 재도전 학습도 되고, 생성은 makeOnce 1회뿐이라 빠르다.
  const PROVEN_SEEDS=[
    96,65,349,23,184,8,142,791,102,226,
    129,38,8,177,22,191,149,493,479,20,
    174,879,432,30,36,180,732,509,278,138,
    202,90,74,68,200,265,71,47,54,105,
    472,137,96,258,224,58,374,248,62,182,
    18,7,182,92,762,234,81,62,180,251,
    1039,1041,1030,2045,1000,1021,2073,2031,1077,1011,
    1029,1038,1070,1005,1006,1023,1003,1063,1072,1060,
    1040,1002,2045,1068,2101,1024,1033,1072,1077,2085,
    1021,5094,1065,1020,2039,1037,5035,1037,1006,5043
  ]; // 난이도 구조 재탐색 (2026-12-24): 깊이 블록 열 배정 + 판별 창(DIFF_WINDOWS), 게이트=힌트 환자형 완주+clearGreedy+clearRealPlay(5칸)+reach/blind 구간 (full_demo_work/difficulty/apply)
  function clearVerified(g){
    // 5칸 단독 기준. 4칸(예비 칸 남기기) 통과를 PASS로 치지 않는다
    // (닷찌 v5.1 검수 지적 + 61·64판이 4칸으로만 통과하던 과장 정정, 2026-12-22).
    return clearGreedy(g)&&clearRealPlay(g,5).won;
  }
  // v5.2 잠금 집 채택: 후보 배치마다 힌트 웨이브+실제 재생으로 검증해
  // 통과한 배치만 잠근다. 통과 후보가 없으면 잠금 없이 출하한다
  // (미검증 잠금이 클리어 경로를 막는 일 방지 — 닷찌 검수 원칙).
  const LOCK_TABLE={"6":[[26, 308]],"7":[[29, 330]],"8":[[24, 376]],"9":[[25, 354]],"10":[[26, 272]],"11":[[25, 334]],"12":[[27, 334]],"13":[[28, 276]],"14":[[34, 298], [25, 537]],"15":[[38, 258], [26, 527]],"16":[[33, 299], [23, 554]],"17":[[37, 264], [26, 499]],"18":[[29, 351], [20, 644]],"19":[[38, 361], [30, 530]],"20":[[35, 329], [25, 620]],"21":[[33, 367], [23, 657]],"22":[[34, 270], [25, 540]],"23":[[38, 237], [27, 527]],"24":[[35, 240], [25, 532]],"25":[[37, 244], [28, 538]],"26":[[34, 254], [24, 567]],"27":[[33, 284], [25, 571]],"28":[[40, 502]],"29":[[37, 550]],"30":[[41, 544]],"31":[[37, 538]],"32":[[41, 471]],"33":[[42, 517]],"34":[[41, 534]],"35":[[39, 527]],"36":[[44, 267], [31, 661]],"37":[[42, 269], [27, 728]],"38":[[39, 335], [26, 708]],"39":[[47, 303], [29, 734]],"40":[[40, 322], [27, 683]],"41":[[45, 360], [32, 730]],"42":[[44, 540]],"43":[[43, 513]],"44":[[42, 637]],"45":[[45, 604]],"46":[[48, 633]],"47":[[44, 576]],"48":[[46, 570]],"49":[[42, 585]],"50":[[52, 357], [38, 729]],"51":[[49, 403], [34, 846]],"52":[[43, 410], [29, 834]],"53":[[48, 331], [34, 744]],"54":[[50, 470], [37, 742]],"55":[[50, 336], [36, 723]],"56":[[46, 606]],"57":[[43, 576]],"58":[[49, 612]],"59":[[49, 361], [35, 744]],"60":[[52, 509], [37, 878]],"61":[[50, 418], [38, 755]],"62":[[57, 354], [40, 788]],"63":[[56, 390], [41, 775]],"64":[[51, 304], [40, 619], [29, 933]],"65":[[52, 305], [41, 582], [31, 904]],"66":[[50, 325], [41, 601], [31, 929]],"67":[[51, 333], [40, 629], [29, 939]],"68":[[50, 276], [38, 560], [28, 861]],"69":[[50, 389], [35, 795]],"70":[[56, 365], [41, 763]],"71":[[52, 400], [39, 737]],"72":[[56, 416], [40, 808]],"73":[[51, 399], [39, 763]],"74":[[55, 506], [40, 887]],"75":[[51, 373], [36, 789]],"76":[[59, 315], [39, 760]],"77":[[55, 396], [40, 800]],"78":[[53, 295], [42, 567], [31, 934]],"79":[[55, 285], [42, 616], [30, 953]],"80":[[44, 280], [34, 559], [24, 911]],"81":[[51, 287], [40, 635], [29, 1008]],"82":[[49, 299], [39, 598], [31, 866]],"83":[[54, 282], [43, 577], [32, 970]],"84":[[51, 395], [38, 726]],"85":[[52, 410], [38, 794]],"86":[[53, 435], [39, 774]],"87":[[54, 397], [39, 778]],"88":[[56, 356], [40, 803]],"89":[[50, 436], [36, 823]],"90":[[48, 453], [36, 780]],"91":[[53, 353], [38, 771]],"92":[[51, 408], [39, 731], [28, 1043]],"93":[[54, 281], [42, 545], [30, 852]],"94":[[52, 285], [41, 552], [32, 861]],"95":[[51, 310], [40, 603], [31, 887]],"96":[[54, 299], [43, 534], [33, 838]],"97":[[47, 347], [38, 583], [28, 931]],"98":[[50, 427], [37, 800]],"99":[[56, 288], [43, 626], [31, 952]]}; // 오프라인 검증 통과 잠금 배치 (0-based level: [[집id,해제기준],...], 7~100판 전판 임베드해 런타임 탐색 제거)
  function applyLockVerified(g,level){
    if(level<6)return g;
    if(LOCK_TABLE[level]){const byId={};g.cols.flat().forEach(b=>byId[b.id]=b);LOCK_TABLE[level].forEach(([id,until])=>{if(byId[id])byId[id].lockUntil=until;});return g;}
    const tier=g.tier,total=g.total;
    const cum={};let accN=0;
    for(const id of g.solution){const b=g.cols.flat().find(x=>x.id===id);if(b){cum[id]=total-accN;accN+=b.n;}}
    const lockCount=(tier.id==="veryhard"||tier.special==="ribbon")?2:1;
    const cands=[];
    g.cols.forEach(c=>c.forEach((b,ri)=>{if(ri>=2&&!b.pair&&cum[b.id]<total*0.62)cands.push(b);}));
    cands.sort((a,b)=>cum[a.id]-cum[b.id]);
    if(!cands.length)return g;
    for(const margin of [0.12,0.2,0.3,0.4]){
      for(let shift=0;shift<3;shift++){
        const picks=[];
        for(let k=0;k<lockCount;k++){
          const b=cands[Math.min(cands.length-1,Math.floor(cands.length*(k+1)/(lockCount+1))+shift)];
          if(b&&!picks.includes(b))picks.push(b);
        }
        picks.forEach(b=>b.lockUntil=Math.min(total-1,Math.floor(cum[b.id]+total*margin)));
        if(clearGreedy(g)&&clearRealPlay(g,5).won)return g; // 잠금 적용 후 5칸 실제 재생까지 최종 검증 (닷찌 v5.1 검수)
        picks.forEach(b=>delete b.lockUntil);
      }
    }
    return g;
  }
  function make(level){
    level=Math.max(0,level|0);
    if(level<PROVEN_SEEDS.length)return applyLockVerified(makeOnce(level,PROVEN_SEEDS[level]),level);
    // 101판 이후: 결정적 순서로 시드를 탐색해 검증 통과 판만 반환한다.
    // 시간 예산으로 끊고 미검증 판을 내보내는 경로는 없다.
    for(let salt=0;salt<400;salt++){
      const g=makeOnce(level,salt);
      if(clearVerified(g))return applyLockVerified(g,level);
    }
    // 400개 시드가 전부 탈락하는 극단(통과율 수 % 이상이라 사실상 없음)에는
    // 미검증 판 대신 검증된 1~60판 중 하나를 반복한다.
    const g=make(level%PROVEN_SEEDS.length);g.level=level;return g;
  }

  // v3.2: 열을 다 쓰면 열 자체를 없애고 나머지 열을 당겨 붙인다.
  // 대기 상자의 원래 열 번호(col)도 함께 당겨 집어내기가 어긋나지 않게 한다.
  function collapseCol(state,col){
    if(!state.cols[col]||state.cols[col].length)return false;
    state.cols.splice(col,1);
    state.slots.forEach(b=>{if(b&&b.col!==undefined){if(b.col>col)b.col--;else if(b.col===col)b.col=undefined;}});
    return true;
  }
  // 이산 시뮬레이션: 상자 출동 시 닿는 같은 색을 최대 n개까지 즉시 운반(검증용)
  function dispatchSim(state,col){
    if(!state.cols[col]||!state.cols[col].length)return false;
    const box=state.cols[col][0];
    if(isLocked(state,box))return false; // v5.2 잠금 집
    if(box.pair){
      // 짝꿍도 맨 앞이어야 하고 빈 대기칸이 2개 있어야 함께 출동
      const pcol=state.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
      if(pcol<0)return false;
      if(state.slots.filter(x=>!x).length<2)return false;
      const partner=state.cols[pcol].shift();
      state.cols[col].shift();
      state.slots[state.slots.indexOf(null)]={...box,left:box.n,col};
      state.slots[state.slots.indexOf(null)]={...partner,left:partner.n,col:pcol};
      collapseCol(state,Math.max(col,pcol));collapseCol(state,Math.min(col,pcol));
      settle(state);
      return true;
    }
    const slot=state.slots.indexOf(null);
    if(slot<0)return false;
    state.cols[col].shift();
    state.slots[slot]={...box,left:box.n,col};
    collapseCol(state,col);
    settle(state);
    return true;
  }
  function settle(state){
    let moved=true,guard=0;
    while(moved&&guard++<10000){
      moved=false;
      for(let s=0;s<5;s++){
    if(runners.length>=(g.tier?g.tier.cap:100))break;
    if(runners.some(r=>r.special)&&runners.length>=5)break; // 스폰 중에도 특별 포함 5마리 상한 유지
        const box=state.slots[s]; if(!box)continue;
        if(box.left<=0){state.slots[s]=null;moved=true;continue;}
        const acc=accessible(state.board,state.mode,state.obstacles);
        const cells=[...acc].filter(i=>state.board[i]===box.c);
        if(cells.length){
          let take=0;
          while(take<box.left){
            let progressed=false;
            for(const cell of cells){
              if(take>=box.left)break;
              if(state.layers&&state.layers[cell]<=0)continue;
              if(state.layers)state.layers[cell]--;
              take++;progressed=true;
              if(!state.layers||state.layers[cell]<=0){state.board[cell]=null;onCellCleared(state,cell);}
            }
            if(!progressed)break;
          }
          if(take>0){box.left-=take; moved=true;}
          if(box.left<=0)state.slots[s]=null;
        }
      }
    }
  }
  // 지금 실제로 출동 가능한 맨 앞 집 목록 (v4.6, 닷찌 v4.3 검수):
  // 일반 집은 빈 대기칸 1개, 짝꿍은 양쪽 모두 맨 앞 + 빈칸 2개일 때만.
  // 짝꿍 쌍은 한 번만 반환한다(partner 포함).
  function remainingBlocks(state){
    return state.layers?state.layers.reduce((a,n)=>a+n,0):state.board.filter(Boolean).length;
  }
  function isLocked(state,box){
    return !!(box&&box.lockUntil!==undefined&&remainingBlocks(state)>box.lockUntil);
  }
  function dispatchableFronts(state){
    const free=state.slots.filter(x=>!x).length,out=[];
    state.cols.forEach((c,ci)=>{
      const box=c[0];if(!box||isLocked(state,box))return;
      if(box.pair){
        const pcol=state.cols.findIndex(cc=>cc[0]&&cc[0].id===box.partner);
        if(free>=2&&pcol>ci&&!isLocked(state,state.cols[pcol][0]))out.push({col:ci,box,partnerCol:pcol,partner:state.cols[pcol][0]});
      }else if(free>=1)out.push({col:ci,box});
    });
    return out;
  }
  // 길 안내 후보: 새로 열린 색(pendingColors) 중 지금 출동 가능한 맨 앞 집만.
  // 빈칸이 없거나 짝꿍이 맨 앞이 아니면 후보가 아니므로 안내를 소모하지 않는다.
  function pathOpenedCandidates(state,pendingColors){
    const pending=new Set(pendingColors||[]);
    return dispatchableFronts(state).filter(x=>pending.has(x.box.c)||(x.partner&&pending.has(x.partner.c)));
  }
  function status(state){
    if(!state.board.some(Boolean))return "won";
    // v4.6: 출동 조건과 판정을 맞춘다. 대기 집이 먹을 수 있거나
    // 지금 출동 가능한 맨 앞 집이 있으면 진행 중, 둘 다 없으면 막힘.
    // (예: 짝꿍만 맨 앞인데 빈칸 1개 + 대기 집이 못 먹으면 lost)
    if(state.slots.some(box=>box&&box.left<=0))return "playing"; // 해제 대기 슬롯
    const acc=accessible(state.board,state.mode,state.obstacles);
    const canEat=state.slots.some(box=>box&&box.left>0&&[...acc].some(i=>state.board[i]===box.c));
    if(!canEat&&!dispatchableFronts(state).length)return "lost";
    return "playing";
  }
  // 🏠 집어내기: 대기칸 상자의 남은 수를 원래 열 맨 앞으로 되돌린다.
  // 러너가 왕복 중인 상자는 화면 쪽에서 막는다 (id 유지로 솔루션 검증이 깨지지 않게).
  function pickup(state,slotIdx){
    const box=state.slots[slotIdx];
    if(!box||box.left<=0)return false;
    if(box.pair)return false; // 🎀 짝꿍은 함께 움직이는 단위라 집어내기 불가
    // v4.4: 남은 수가 용량 배수가 아니면 딱 떨어지는 용량으로 교체, 없으면 집어내기 불가
    let cap=box.cap||10;
    if(box.left%cap!==0){
      cap=0;
      for(let c=Math.min(15,box.left);c>=5;c--)if(box.left%c===0){cap=c;break;}
      if(!cap)return false;
    }
    state.slots[slotIdx]=null;
    // 원래 열이 이미 당겨져 사라졌으면 새 열로 되돌린다
    if(box.col===undefined||!state.cols[box.col])state.cols.push([{id:box.id,c:box.c,n:box.left,cap}]);
    else state.cols[box.col].unshift({id:box.id,c:box.c,n:box.left,cap});
    return true;
  }
  // 솔루션 순서대로 출동해 클리어되는지 시뮬레이션 검증
  function clearBySolution(state){
    if(!state.solution)return false;
    const st=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,solution:state.solution,ribbon:state.ribbon,obstacles:state.obstacles}));
    for(const id of st.solution){
      settle(st);
      const col=st.cols.findIndex(c=>c[0]&&c[0].id===id);
      if(col>=0){
        if(!st.slots.includes(null))return false;
        dispatchSim(st,col);
      }else if(st.cols.some(c=>c.some(b=>b.id===id))){
        return false; // 맨 앞에 없어 솔루션 순서로 못 보냄
      } // 대기칸에 있거나 이미 끝난 상자는 통과
    }
    settle(st);
    return status(st)==="won";
  }
  // 동시 출동 검증: 실제 플레이처럼 대기칸이 비는 대로 솔루션 순서로 보내도
  // 막히지 않는지 확인 (짝꿍 리본이 대기칸 2개를 기다리다 막히는 경우 방지)
  function clearConcurrent(state){
    if(!state.solution)return false;
    const st=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,solution:state.solution,ribbon:state.ribbon,obstacles:state.obstacles}));
    let idx2=0, guard=0;
    while(guard++<5000){
      settle(st);
      if(status(st)==="won")return true;
      let dispatched=false;
      while(idx2<st.solution.length){
        const id=st.solution[idx2];
        const col=st.cols.findIndex(c=>c[0]&&c[0].id===id);
        if(col<0){
          if(st.cols.some(c=>c.some(b=>b.id===id)))return false;
          idx2++;continue;
        }
        if(!dispatchSim(st,col))break;
        idx2++;dispatched=true;
        settle(st);
        if(status(st)==="won")return true;
      }
      if(!dispatched){
        // 더 보낼 수 없고 남은 블록이 있으면 막힌 것
        return status(st)==="won";
      }
    }
    return status(st)==="won";
  }
  // 웨이브 검증: 실제 플레이처럼 닿는 색 집을 보내고, 한 웨이브에 상자당
  // 최대 6개씩만 운반되는 근사 시뮬레이션으로 막힘(대기칸 점유) 배치를 거른다.
  function clearWave(state){
    if(!state.solution)return false;
    const st=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,solution:state.solution,ribbon:state.ribbon,obstacles:state.obstacles}));
    const ord=new Map(st.solution.map((id,i)=>[id,i]));
    let guard=0;
    while(guard++<20000){
      if(!st.board.some(Boolean))return true;
      // 출동: 닿는 색 맨 앞 집 중 솔루션 순서가 앞선 것부터
      let dispatched=true;
      while(dispatched){
        dispatched=false;
        const acc=accessible(st.board,st.mode,st.obstacles);
        const reach={};acc.forEach(i=>{reach[st.board[i]]=(reach[st.board[i]]||0)+1;});
        const free=st.slots.filter(x=>!x).length;
        const cands=[];
        st.cols.forEach((c,ci)=>{
          const box=c[0];if(!box||isLocked(st,box))return;
          if(box.pair){
            const pcol=st.cols.findIndex(cc=>cc[0]&&cc[0].id===box.partner);
            if(pcol<0||free<2)return;
            const partner=st.cols[pcol][0];
            cands.push({ci,pcol,box,partner,reach:(reach[box.c]||0)+(reach[partner.c]||0),ord:ord.get(box.id)});
          }else if(free>=1){
            cands.push({ci,box,reach:reach[box.c]||0,ord:ord.get(box.id)});
          }
        });
        const pick=cands.filter(c=>c.reach>0).sort((a,b)=>a.ord-b.ord)[0];
        if(pick){
          if(pick.box.pair){
            const partner=st.cols[pick.pcol].shift();st.cols[pick.ci].shift();
            st.slots[st.slots.indexOf(null)]={...pick.box,left:pick.box.n};
            st.slots[st.slots.indexOf(null)]={...partner,left:partner.n};
          }else{
            st.cols[pick.ci].shift();
            st.slots[st.slots.indexOf(null)]={...pick.box,left:pick.box.n};
          }
          dispatched=true;
        }
      }
      // 한 웨이브 운반: 상자당 최대 6개, 같은 칸 중복 예약 금지
      const acc=accessible(st.board,st.mode,st.obstacles);
      const reserved=new Set();let carried=0;
      for(let si=0;si<5;si++){
        const box=st.slots[si];if(!box||box.left<=0)continue;
        let take=0;
        for(const cell of acc){
          if(take>=Math.min(6,box.left))break;
          if(st.board[cell]!==box.c||reserved.has(cell))continue;
          reserved.add(cell);
          if(st.layers)st.layers[cell]--;
          if(!st.layers||st.layers[cell]<=0){st.board[cell]=null;onCellCleared(st,cell);}
          take++;
        }
        box.left-=take;carried+=take;
      }
      for(let si=0;si<5;si++)if(st.slots[si]&&st.slots[si].left<=0)st.slots[si]=null;
      if(!st.board.some(Boolean))return true;
      if(carried===0){
        // 닿는 집이 없고 운반도 멈춤: 빈 칸이 넉넉하면 솔루션 다음 집을 강제로 보내 본다
        const free=st.slots.filter(x=>!x).length;
        const front=st.cols.map((c,ci)=>({ci,box:c[0]})).filter(x=>x.box)
          .sort((a,b)=>ord.get(a.box.id)-ord.get(b.box.id))[0];
        if(front&&free>=2&&!front.box.pair){
          st.cols[front.ci].shift();
          st.slots[st.slots.indexOf(null)]={...front.box,left:front.box.n};
          continue;
        }
        return false;
      }
    }
    return !st.board.some(Boolean);
  }
  // v4.7 힌트 정책 웨이브 검증: chooseHint 추천을 그대로 반복 적용하는
  // 플레이(출동 1회 -> 볼 용량 x 동시 왕복만큼 운반 웨이브)로 클리어되는지.
  // 생성 채택 조건이라, 출하 판은 힌트만 따라가도 패배하지 않음이 보장된다.
  // 닿는 집이 없으면 힌트가 기다리기/조건부 열기를 판단한다(닷찌 v4.5 P1).
  function clearGreedy(state,maxSlots){
    maxSlots=maxSlots||5;
    const st=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,obstacles:state.obstacles}));
    const perSlot=state.tier?state.tier.perSlot:1;
    let guard=0;
    const doDispatch=(ci)=>{
      const box=st.cols[ci][0]; if(!box)return false;
      if(box.pair){
        const pcol=st.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
        if(pcol<0||st.slots.filter(x=>!x).length<2)return false;
        const partner=st.cols[pcol].shift(); st.cols[ci].shift();
        st.slots[st.slots.indexOf(null)]={...box,left:box.n};
        st.slots[st.slots.indexOf(null)]={...partner,left:partner.n};
        collapseCol(st,Math.max(ci,pcol)); collapseCol(st,Math.min(ci,pcol));
        return true;
      }
      if(!st.slots.includes(null))return false;
      st.cols[ci].shift();
      st.slots[st.slots.indexOf(null)]={...box,left:box.n};
      collapseCol(st,ci);
      return true;
    };
    const waveEat=()=>{
      const acc=accessible(st.board,st.mode,st.obstacles);
      const reserved=new Set(); let carried=0;
      for(let si=0;si<5;si++){
        const box=st.slots[si]; if(!box||box.left<=0)continue;
        let take=0; const limit=Math.min(box.left,(box.cap||10)*perSlot);
        for(const cell of acc){
          if(take>=limit)break;
          if(st.board[cell]!==box.c||reserved.has(cell))continue;
          reserved.add(cell);
          while(take<limit&&st.layers[cell]>0){
            st.layers[cell]--; take++;
            if(st.layers[cell]<=0){st.board[cell]=null;onCellCleared(st,cell);break;}
          }
        }
        box.left-=take; carried+=take;
      }
      for(let si=0;si<5;si++)if(st.slots[si]&&st.slots[si].left<=0)st.slots[si]=null;
      return carried;
    };
    while(guard++<20000){
      if(!st.board.some(Boolean))return true;
      const pick=chooseHint(st,null,{maxSlots});
      if(pick.col>=0){
        if(!doDispatch(pick.col))return false;
        waveEat();
      }else{
        // 기다리기/막힘: 운반이 진행되면 길이 열릴 수 있다. 운반도 없으면 실패.
        if(!waveEat())return !st.board.some(Boolean);
      }
    }
    return !st.board.some(Boolean);
  }
  // 실제 출동/왕복 재생 검증 (v3.8, 닷찌 v3.7.1 검수 반영):
  // 화면 쪽 spawnStep/nextTargetFor/frame 픽업을 그대로 흉내 낸다 —
  // 슬롯 상자마다 perSlot 러너, pickSafeCell로 한 칸씩 cap까지, 예약/쿼터,
  // 볼 차거나 닿는 칸 없으면 귀환, spawn 간격·tripCd·cheekSpeed 시간 모델.
  // 출동 정책: 닿는 색 맨 앞 집 중 솔루션 순서가 앞선 것부터 빈 대기칸을 채운다.
  // (솔루션 순서만 고집하면 닿지 않는 상자가 대기칸 5개를 채워 막힐 수 있다 — 41판 재현)
  // 반환: {won, seconds, remaining}
  // BFS 거리만 (경로 재구성 없음) — 생성 검증 속도용
  function bfsDist(board,fromIdx,toIdx,mode){
    const GW=W+2, dist=new Int32Array(GW*(H+2)).fill(-1), q=new Int32Array(GW*(H+2));
    let qh=0,qt=0;
    const push=(x,y,d)=>{
      if(x<-1||y<-1||x>W||y>H)return;
      const k=(y+1)*GW+(x+1);
      if(dist[k]>=0)return;
      const outside=x<0||y<0||x>=W||y>=H;
      const ok=outside?outsidePassable(x,y,mode):(!board[idx(x,y)]||idx(x,y)===toIdx||idx(x,y)===fromIdx);
      if(!ok)return;
      dist[k]=d;q[qt++]=k;
    };
    if(fromIdx==null)holeCols().forEach(x=>push(x,H,0));
    else push(fromIdx%W,Math.floor(fromIdx/W),0);
    const tx=toIdx%W, ty=Math.floor(toIdx/W);
    while(qh<qt){
      const k=q[qh++],x=(k%GW)-1,y=Math.floor(k/GW)-1,d=dist[k];
      if(x===tx&&y===ty)return d;
      push(x+1,y,d+1);push(x-1,y,d+1);push(x,y+1,d+1);push(x,y-1,d+1);
    }
    return -1;
  }
  function clearRealPlay(state,maxSlots){
    if(!state.solution)return {won:false,seconds:0,remaining:-1};
    const st=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,solution:state.solution,obstacles:state.obstacles}));
    const tier=state.tier||tierForLevel(state.level||0);
    const perSlot=tier.perSlot||1, cellPx=380/W;
    const ord=new Map(st.solution.map((id,i)=>[id,i]));
    let runners=[],reserved=new Set(),slotCd={},now=0,spawnAt=0,guard=0,travel=0;
    const remaining=()=>st.layers.reduce((a,n)=>a+n,0);
    function dispatch(col){
      const box=st.cols[col][0];if(!box)return false;
      if(box.pair){
        const pcol=st.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
        if(pcol<0||st.slots.filter(x=>!x).length<2)return false;
        const partner=st.cols[pcol].shift();st.cols[col].shift();
        st.slots[st.slots.indexOf(null)]={...box,left:box.n,col};
        st.slots[st.slots.indexOf(null)]={...partner,left:partner.n,col:pcol};
        collapseCol(st,Math.max(col,pcol));collapseCol(st,Math.min(col,pcol));
        return true;
      }
      if(!st.slots.includes(null))return false;
      st.cols[col].shift();
      st.slots[st.slots.indexOf(null)]={...box,left:box.n,col};
      collapseCol(st,col);
      return true;
    }
    function tryDispatch(){
      // v4.7: 실제 재생 출동도 힌트 정책(chooseHint)을 그대로 따른다.
      // 닿는 수 우선, 없으면 대기 집이 먹을 때 기다리고, 아무도 못 먹을 때만
      // 마지막 여유칸을 남기고 조건부로 연다. maxSlots=4면 예비 칸 하나를
      // 남기는 플레이까지 함께 검증한다.
      while(st.slots.includes(null)&&st.slots.filter(Boolean).length<(maxSlots||5)){
        const acc=accessible(st.board,st.mode,st.obstacles);
        const reach={};acc.forEach(i=>{reach[st.board[i]]=(reach[st.board[i]]||0)+1;});
        const pick=chooseHint(st,reach,{maxSlots:maxSlots||5});
        if(pick.col<0||!dispatch(pick.col))break;
      }
    }
    function spawnStep(){
      if(runners.length>=(tier.cap||100))return;
      for(let s=0;s<5;s++){
        const box=st.slots[s];if(!box||box.left<=0)continue;
        if(runners.filter(r=>r.slotId===box.id).length>=perSlot)continue;
        const goR=runners.filter(r=>r.slotId===box.id&&r.phase!=="back");
        if(box.left>0&&box.left<(box.cap||10)&&!goR.length)box.cap=box.left; // 잔량 가드
        const cap0=box.cap||10;
        if(box.left+goR.reduce((a,r)=>a+r.load,0)<(goR.length+1)*cap0)continue; // 가득 찬 귀환만: 새 러너 몫까지 딱 있을 때만 출동
        if(slotCd[box.id]&&now<slotCd[box.id])continue;
        const target=pickSafeCell(st.board,st.layers,box.c,st.mode,reserved,null,st.obstacles);
        if(target<0)continue;
        const fd=bfsDist(st.board,null,target,st.mode);
        if(fd<0)continue; // v4.6: 화면 spawnStep처럼 경로 없으면 출동하지 않는다
        const path={length:fd};
        travel+=path.length;
        reserved.add(target);
        slotCd[box.id]=now+tier.tripCdMs/1000;
        runners.push({slotId:box.id,color:box.c,target,phase:"go",cap:box.cap||10,load:0,
          arrive:now+path.length*cellPx/cheekSpeed(box.cap||10,0)});
      }
    }
    function nextTarget(r){
      const box=st.slots.find(b=>b&&b.id===r.slotId);
      if(!box||box.left<=0||r.load>=r.cap)return null;
      const cell=pickSafeCell(st.board,st.layers,r.color,st.mode,reserved,r.target,st.obstacles);
      if(cell<0)return "wait"; // 덜 차면 돌아가지 않고 길이 열릴 때까지 기다린다
      const fd=bfsDist(st.board,r.target,cell,st.mode);
      if(fd<0)return "wait"; // v4.6: 닿는 칸이 있어도 현재 위치에서 길이 없으면 덜 찬 채 귀환하지 않는다
      return {cell,path:{length:fd}};
    }
    tryDispatch();
    while(guard++<2000000){
      if(!st.board.some(Boolean))return {won:true,seconds:now,remaining:0,travel};
      if(now>=spawnAt){spawnStep();spawnAt=now+tier.spawnMs/1000;}
      if(!runners.length){
        st.slots=st.slots.map(b=>b&&b.left<=0?null:b);
        tryDispatch();spawnStep();
        if(!runners.length){
          const future=[spawnAt,...st.slots.filter(Boolean).map(b=>slotCd[b.id]||0)].filter(t=>t>now);
          const acc=accessible(st.board,st.mode,st.obstacles);
          const canEat=st.slots.some(b=>b&&b.left>0&&[...acc].some(i=>st.board[i]===b.c&&!reserved.has(i)));
          if(future.length&&canEat){now=Math.min(...future);continue;}
          return {won:!st.board.some(Boolean),seconds:now,remaining:remaining(),travel};
        }
        continue;
      }
      if(runners.every(r=>r.phase==="wait")){
        tryDispatch();spawnStep();
        if(runners.every(r=>r.phase==="wait"))return {won:false,seconds:now,remaining:remaining(),travel};
      }
      const nextT=Math.min(...runners.map(r=>r.arrive));
      if(spawnAt>now&&spawnAt<nextT){now=spawnAt;continue;}
      now=Math.max(now,nextT);
      for(const r of runners.filter(r=>r.arrive<=now+1e-9)){
        if(!runners.includes(r))continue;
        if(r.phase==="wait"){
          const next=nextTarget(r);
          if(next==="wait"){r.arrive=now+0.25;}
          else if(next){reserved.add(next.cell);r.target=next.cell;r.phase="go";travel+=next.path.length;r.arrive=now+next.path.length*cellPx/cheekSpeed(r.cap,r.load);}
          else{r.phase="back";const backLen=Math.abs(r.target%W-W/2)+(H-Math.floor(r.target/W))+2;r.arrive=now+(backLen+2)*cellPx/cheekSpeed(r.cap,r.load);}
        }else if(r.phase==="go"){
          const box=st.slots.find(b=>b&&b.id===r.slotId);
          if(st.layers[r.target]>0){st.layers[r.target]--;if(st.layers[r.target]<=0){st.board[r.target]=null;onCellCleared(st,r.target);}}
          if(box&&box.left>0)box.left--;
          r.load++;
          reserved.delete(r.target);
          const next=nextTarget(r);
          if(next==="wait"){
            r.phase="wait";r.arrive=now+0.25;
          }else if(next){
            reserved.add(next.cell);r.target=next.cell;
            travel+=next.path.length;
            r.arrive=now+next.path.length*cellPx/cheekSpeed(r.cap,r.load);
          }else{
            r.phase="back";
            const backLen=Math.abs(r.target%W-W/2)+(H-Math.floor(r.target/W))+2;
            r.arrive=now+(backLen+2)*cellPx/cheekSpeed(r.cap,r.load);
          }
        }else{
          runners=runners.filter(x=>x!==r);
          st.slots=st.slots.map(b=>b&&b.left<=0&&!runners.some(x=>x.slotId===b.id)?null:b);
          tryDispatch();
        }
      }
    }
    return {won:false,seconds:now,remaining:remaining(),travel};
  }
  // 🔀 섞기: 맨 앞 상자들의 열 위치만 재배치. 솔루션 순서 클리어가
  // 유지되는 재배치만 채택하고, 없으면 false (아이템 소모 없음).
  function shuffleFronts(state,rand){
    rand=rand||Math.random;
    const frontCols=state.cols.map((c,i)=>c.length?i:-1).filter(i=>i>=0);
    if(frontCols.length<2)return false;
    if(frontCols.some(i=>state.cols[i][0].pair))return false; // 🎀 리본 쌍은 섞지 않는다
    const fronts=frontCols.map(i=>state.cols[i][0]);
    // 가능한 재배치를 전부 모아 무작위 순서로 검사 (무작위 시도보다 성공률 높음)
    const perms=[];
    (function gen(rest,cur){
      if(!rest.length){if(cur.some((b,i)=>b!==fronts[i]))perms.push(cur.slice());return;}
      rest.forEach((b,i)=>{cur.push(b);gen(rest.filter((_,k)=>k!==i),cur);cur.pop();});
    })(fronts,[]);
    for(let i=perms.length-1;i>0;i--){const j=Math.floor(rand()*(i+1));[perms[i],perms[j]]=[perms[j],perms[i]];}
    for(const perm of perms){
      const trial=JSON.parse(JSON.stringify({board:state.board,layers:state.layers,cols:state.cols,slots:state.slots,mode:state.mode,solution:state.solution,ribbon:state.ribbon,obstacles:state.obstacles}));
      frontCols.forEach((ci,k)=>{trial.cols[ci][0]=JSON.parse(JSON.stringify(perm[k]));});
      if(clearGreedy(trial)){
        frontCols.forEach((ci,k)=>{state.cols[ci][0]=perm[k];});
        return true;
      }
    }
    return false;
  }
  // ===== 메타/수집 (v3.5): 저장·도감 순수 로직 (Node 테스트 가능) =====
  // v3.6 꾸미기: 클리어/도감 수집으로 해금되는 액세서리 (과금/광고 없음)
  const ACCESSORIES=[
    {id:"none",name:"없음",emoji:"🐹",need:"처음부터"},
    {id:"ribbon",name:"분홍 리본",emoji:"🎀",need:"1판 클리어",clears:1},
    {id:"hat",name:"밀짚모자",emoji:"👒",need:"3판 클리어",clears:3},
    {id:"glasses",name:"동글 안경",emoji:"👓",need:"그림 4종 수집",pictures:4},
    {id:"flower",name:"꽃핀",emoji:"🌸",need:"7판 클리어",clears:7},
    {id:"scarf",name:"목도리",emoji:"🧣",need:"그림 8종 수집",pictures:8},
    {id:"crown",name:"왕관",emoji:"👑",need:"14판 클리어",clears:14}
  ];
  // v4.6: 옛 먹이 합산 bestCombo는 버리고 연속 귀환 마릿수 bestReturnStreak로 분리한다.
  function defaultStats(){return {plays:0,clears:0,bestReturnStreak:0,cheekPops:0};}
  function defaultSave(){return {level:0,speed:1,cleared:[],collection:{},highestUnlocked:0,tutorialDone:false,
    accessory:"none",stats:defaultStats(),daily:{},specialMochi:0,specialMochiMilestones:0};}
  function unlockedAccessories(save){
    const s=sanitizeSave(save);
    return ACCESSORIES.filter(a=>(!a.clears||s.stats.clears>=a.clears)&&
      (!a.pictures||Object.keys(s.collection).length>=a.pictures)).map(a=>a.id);
  }
  function sanitizeSave(raw){
    const d=defaultSave(); if(!raw||typeof raw!=="object")return d;
    d.level=Math.max(0,Math.min(999999,raw.level|0));
    d.speed=raw.speed===2?2:1;
    d.highestUnlocked=Math.max(d.level,Math.min(999999,raw.highestUnlocked|0));
    if(Array.isArray(raw.cleared))d.cleared=[...new Set(raw.cleared.filter(n=>Number.isInteger(n)&&n>=0&&n<1000000))].sort((a,b)=>a-b);
    if(raw.collection&&typeof raw.collection==="object"){
      for(const pic of PICTURES){
        const e=raw.collection[pic.name]; if(!e||typeof e!=="object")continue;
        d.collection[pic.name]={emoji:pic.emoji,name:pic.name,
          count:Math.max(1,e.count|0),
          themes:Array.isArray(e.themes)?[...new Set(e.themes.filter(t=>typeof t==="string"))].slice(0,THEMES.length):[],
          levels:Array.isArray(e.levels)?[...new Set(e.levels.filter(n=>Number.isInteger(n)&&n>=0))].slice(0,999):[]};
      }
    }
    d.tutorialDone=!!raw.tutorialDone;
    d.specialMochi=Math.max(0,Math.min(99,raw.specialMochi|0));
    d.specialMochiMilestones=Math.max(0,Math.min(9999,raw.specialMochiMilestones|0));
    // v3.6: 액세서리 선택·통계·오늘의 판 기록 (구 저장에는 없어도 기본값)
    if(raw.stats&&typeof raw.stats==="object")
      for(const k of Object.keys(d.stats))d.stats[k]=Math.max(0,Math.min(999999,raw.stats[k]|0));
    if(raw.daily&&typeof raw.daily==="object"){
      for(const k of Object.keys(raw.daily)){
        if(!/^\d{4}-\d{2}-\d{2}$/.test(k))continue;
        const e=raw.daily[k]; if(!e||typeof e!=="object")continue;
        d.daily[k]={cleared:!!e.cleared,count:Math.max(0,e.count|0)};
      }
    }
    if(ACCESSORIES.some(a=>a.id===raw.accessory))d.accessory=raw.accessory;
    // 아직 해금 안 된 액세서리가 저장돼 있으면 기본으로 되돌린다
    const ok=ACCESSORIES.filter(a=>(!a.clears||d.stats.clears>=a.clears)&&
      (!a.pictures||Object.keys(d.collection).length>=a.pictures)).map(a=>a.id);
    if(!ok.includes(d.accessory))d.accessory="none";
    return d;
  }
  // 클리어 기록: cleared/collection 갱신. 새로 모은 그림이면 isNew=true.
  function recordClear(save,level,picture,theme){
    const s=sanitizeSave(save);
    if(!s.cleared.includes(level)){s.cleared.push(level);s.cleared.sort((a,b)=>a-b);}
    const key=picture.name, isNew=!s.collection[key];
    const e=s.collection[key]||{emoji:picture.emoji,name:picture.name,count:0,themes:[],levels:[]};
    e.count++; if(theme&&theme.name&&!e.themes.includes(theme.name))e.themes.push(theme.name);
    if(!e.levels.includes(level))e.levels.push(level);
    s.collection[key]=e;
    s.stats.clears++;
    return {save:s,isNew,entry:e};
  }
  // 선택 가능한 최고 레벨(0부터): 깬 최고 레벨+1, 저장된 현재 레벨 중 큰 쪽
  function unlockedLevel(save){
    const s=sanitizeSave(save);
    const best=s.cleared.length?Math.max(...s.cleared)+1:0;
    return Math.max(best,s.level,s.highestUnlocked);
  }
  // ===== 오늘의 판 (v3.6): 날짜 시드로 하루 한 판, 레벨 진행과 분리 =====
  function dailyKey(date){
    const d=date||new Date();
    const pad=n=>String(n).padStart(2,"0");
    return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
  }
  function hashStr(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
  // 날짜가 같으면 그림/테마/판 구성이 항상 같다. 솔루션 클리어 검증 통과 판만 채택.
  function makeDaily(dateStr){
    const key=/^\d{4}-\d{2}-\d{2}$/.test(dateStr||"")?dateStr:dailyKey();
    const h=hashStr("hamsterpop-daily-"+key);
    let level=4+(h%16); // 기본~아주 어려움 초반, 10단위 특별판은 피한다
    if((level+1)%10===0)level++;
    const theme=THEMES[h%THEMES.length];
    for(let attempt=0;attempt<400;attempt++){
      const g=makeOnce(level,(h%100000)+attempt*7919);
      if(clearVerified(g)){
        g.daily=key; g.theme=theme;
        return g;
      }
    }
    // v4.7: 미검증 폴백(makeOnce 999) 제거. 극단에서는 검증된 해당 레벨 판을 쓴다.
    const g=make(level); g.daily=key; g.theme=theme; return g;
  }
  // 오늘의 판 클리어 기록: cleared/collection(레벨 진행)은 건드리지 않는다
  function recordDailyClear(save,dateStr){
    const s=sanitizeSave(save);
    const e=s.daily[dateStr]||{cleared:false,count:0};
    const isNew=!e.cleared;
    e.cleared=true; e.count++;
    s.daily[dateStr]=e; s.stats.clears++;
    return {save:s,isNew,entry:e};
  }
  // 통계 누적 (순수): kind = plays|cheekPops, bestReturnStreak는 최고값 갱신.
  // 옛 bestCombo(먹이 합산)는 마이그레이션에서 버리므로 여기서도 무시한다.
  function bumpStat(save,kind,value){
    const s=sanitizeSave(save);
    if(kind==="bestReturnStreak")s.stats.bestReturnStreak=Math.max(s.stats.bestReturnStreak,value|0);
    else if(kind==="plays"||kind==="cheekPops")s.stats[kind]+=Math.max(1,value|0);
    return s;
  }
  // v4.7 힌트 선택 (닷찌 v4.5 검수 P1): 닿는 수 우선 + 남은 칸/뒤 집 평가.
  // 옛 힌트는 닿는 앞집이 없을 때 해답 순서만 보고 먹을 수 없는 집을 계속
  // 추천해 대기 5칸을 T·P·R·R·R로 채우고 패배시켰다(7판 재현).
  // 새 규칙:
  //  1) 닿는 앞집 중 이미 대기 중인 같은 색 몫을 빼고도 새로 먹을 몫
  //     (marginal)이 있는 집을 닿는 수·새 몫·뒤 열림 순으로 고른다.
  //  2) 닿는 앞집이 없고 대기 집이 먹을 수 있으면 출동하지 말고 기다린다
  //     (wait-eat). 길이 열리면 그때 다시 힌트.
  //  3) 아무도 못 먹을 때만 조건부로 연다: 뒤에 닿는 색 집이 가까운 열,
  //     작은 앞집 우선. 단, 먹을 수 없는 집으로 마지막 여유칸 1개는
  //     채우지 않는다(wait-reserve) — 뒤에서 드러날 닿는 집 몫으로 남긴다.
  //  4) 마지막 칸을 채우는 출동은 지금 닿는 양으로 집을 끝낼 수 없으면
  //     대기 집이 길을 열 때까지 미룬다.
  function chooseHint(g,cnt,opts){
    opts=opts||{};
    if(!cnt||!Object.keys(cnt).length){
      cnt={};
      if(g.board)accessible(g.board,g.mode,g.obstacles).forEach(i=>{cnt[g.board[i]]=(cnt[g.board[i]]||0)+1;});
    }
    const occupied=g.slots.filter(Boolean).length;
    let free=g.slots.filter(x=>!x).length;
    if(opts.maxSlots)free=Math.min(free,Math.max(0,opts.maxSlots-occupied));
    const fronts=dispatchableFronts(g).filter(x=>free>=(x.partner?2:1));
    if(!fronts.length){
      const rawFree=g.slots.filter(x=>!x).length;
      const pairFront=g.cols.map(c=>c[0]).find(b=>b&&b.pair);
      if(pairFront&&rawFree<2&&g.cols.some(c=>c[0]&&c[0].id===pairFront.partner))
        return {col:-1,box:null,reason:"pair-slots"};
      if(pairFront&&rawFree>=2)return {col:-1,box:null,reason:"pair-wait"};
      return {col:-1,box:null,reason:occupied?"blocked":"blocked"};
    }
    const slotCanEat=g.slots.some(b=>b&&b.left>0&&(cnt[b.c]||0)>0);
    const committed={};
    g.slots.forEach(b=>{if(b)committed[b.c]=(committed[b.c]||0)+b.left;});
    const cands=fronts.map(x=>{
      const boxes=x.partner?[x.box,x.partner]:[x.box];
      const reach=boxes.reduce((a,b)=>a+(cnt[b.c]||0),0);
      const marginal=boxes.reduce((a,b)=>a+Math.max(0,Math.min(cnt[b.c]||0,b.n)-(committed[b.c]||0)),0);
      const n=boxes.reduce((a,b)=>a+b.n,0),cost=boxes.length;
      // 뒤 집 평가: 이 열을 열면 몇 번째 뒤에 지금 닿는 색 집이 드러나는가,
      // 뒤 집 색이 대기 중인 집 색과 겹치는가(같은 게이트를 여는 열).
      let behindScore=0,behindDepth=99;
      for(const ci of (x.partner?[x.col,x.partnerCol]:[x.col])){
        const col=g.cols[ci]||[];
        for(let d=1;d<Math.min(col.length,7);d++){
          const r=cnt[col[d].c]||0;
          if(r>0){behindDepth=Math.min(behindDepth,d);behindScore+=r/(d*d);break;}
        }
        for(let d=1;d<Math.min(col.length,5);d++)
          if(g.slots.some(s=>s&&s.c===col[d].c))behindScore+=2/d;
      }
      return {col:x.col,box:x.box,partner:x.partner||null,boxes,reach,marginal,n,cost,behindScore,behindDepth};
    });
    const reachable=cands.filter(c=>c.reach>0&&c.marginal>0);
    if(reachable.length){
      reachable.forEach(c=>c.score=c.reach+c.marginal*3+c.behindScore*0.2-(c.cost-1)*3);
      reachable.sort((a,b)=>b.score-a.score||a.n-b.n||a.col-b.col);
      const pick=reachable[0];
      // v5.2: 마지막 여유칸(짝꿍은 2칸)을 채우는 출동은 지금 닿는 몫만으로
      // 집을 끝낼 수 있을 때만. reach가 커도 대기 중인 같은 색이 먼저 먹으면
      // 실제로는 못 끝내 5칸이 막힌다(80판). marginal 기준으로 판단한다.
      if(slotCanEat&&free-pick.cost<1&&(pick.reach<pick.n||(opts.reserveLast&&pick.cost===2&&pick.marginal<pick.n&&pick.marginal<pick.reach)))
        return {col:-1,box:null,reason:"wait-eat"};
      return {col:pick.col,box:pick.box,reason:"dispatch",reach:pick.reach};
    }
    if(slotCanEat)return {col:-1,box:null,reason:"wait-eat"};
    const housesLeft=g.cols.reduce((a,c)=>a+c.length,0);
    let pool=cands.filter(c=>free-c.cost>=1||housesLeft<=c.cost);
    // v5.2 힌트: 아무도 못 먹는 상태에선 기다려도 길이 안 열린다.
    // 마지막 여유칸이라도 열어 진행한다(38판 wait-reserve 교착 해소).
    if(!pool.length&&opts.reserveLast)pool=cands;
    if(!pool.length)return {col:-1,box:null,reason:"wait-reserve"};
    pool.forEach(c=>c.score=c.behindScore*5-c.n*0.2-c.behindDepth*2-(c.cost-1)*20+(opts.reserveLast&&g.slots.some(b=>b&&b.c===c.box.c)?30:0));
    pool.sort((a,b)=>b.score-a.score||a.n-b.n||a.col-b.col);
    return {col:pool[0].col,box:pool[0].box,reason:"open",reach:0};
  }

  // ===== 특별 모찌 (2026-12-26 확정 설계 v1) =====
  // 막혔을 때 뒤 카드 한 장을 영구 삭제하는 대가로 모찌 본인이 등장해
  // 랜덤 용량·랜덤 색(닿는 색 중) 먹이를 한 개씩 운반한다.
  // 용량 하한은 min(희생 용량,10)까지만 보장 (전액 보장은 너무 강하고,
  // 보장 없음은 큰 대가 대비 허탈하다는 절충안). 상한 15.
  const SPECIAL_MOCHI_MAX=99;
  function specialMochiCapRange(sacCap){
    return {low:Math.max(5,Math.min(10,sacCap||5)),high:15};
  }
  function rollSpecialMochiCap(sacCap,rand){
    const {low,high}=specialMochiCapRange(sacCap);
    const r=typeof rand==="function"?rand():Math.random();
    const x=Math.max(0,Math.min(0.999999,Number.isFinite(r)?r:0));
    return low+Math.floor(x*(high-low+1));
  }
  // 희생 후보: 뒤 카드(열의 2번째부터)만. 짝꿍 카드는 한쪽만 지우면
  // 짝이 영구히 출동 불가가 되므로 제외한다.
  function specialMochiCandidates(state){
    const out=[];
    (state.cols||[]).forEach((col,ci)=>(col||[]).forEach((box,row)=>{
      if(row>=1&&box&&!box.pair)out.push({col:ci,row,box});
    }));
    return out;
  }
  function defaultSpecialCandidate(cands){
    if(!cands||!cands.length)return null;
    return [...cands].sort((a,b)=>b.row-a.row||b.col-a.col)[0]; // 가장 뒤 카드
  }
  // ===== 특별 모찌 카드 삭제 정산 (2026-12-27 레벨81 98%·남은25 오류 수정) =====
  // 카드를 삭제만 하면 그 카드 몫(n개)만큼 같은 색 블록이 고아가 되고,
  // 모찌가 다른 색을 먹으면 먹은 색 집 몫까지 어긋나 끝에서 막힌다.
  // 그래서 삭제한 카드 몫은 같은 색 다른 카드/대기 집으로 옮기고,
  // 모찌가 실제로 먹은 만큼은 먹은 색 수요에서 차감해 색별 총량을 맞춘다.
  function specialDemandSources(state,color,excludeId){
    const out=[];
    (state.cols||[]).forEach((col,ci)=>(col||[]).forEach((box,row)=>{
      if(box&&box.c===color&&box.id!==excludeId&&box.n>0)
        out.push({kind:"col",col:ci,row,box,amount:box.n});
    }));
    (state.slots||[]).forEach((box,si)=>{
      if(box&&box.c===color&&box.id!==excludeId&&box.left>0)
        out.push({kind:"slot",slot:si,row:-1,box,amount:box.left});
    });
    return out;
  }
  function specialSourceRank(s){
    // 뒤 카드(짝꿍 아님·잠금 아님·미스터리 아님) → 앞 카드 → 대기 집 → 짝꿍 순
    let rank=s.kind==="slot"?4:(s.row>=1?0:1);
    if(s.box.lockUntil!==undefined)rank+=2;
    if(s.box.mystery)rank+=1;
    if(s.box.pair)rank+=5;
    return rank;
  }
  function specialSacrificeEligible(state,cand){
    return !!(cand&&cand.box&&specialDemandSources(state,cand.box.c,cand.box.id).length);
  }
  function transferSpecialSacrifice(state,removed){
    if(!removed)return null;
    const target=specialDemandSources(state,removed.c,removed.id)
      .sort((a,b)=>specialSourceRank(a)-specialSourceRank(b)||b.row-a.row||b.col-a.col)[0];
    if(!target)return null;
    if(target.kind==="slot")target.box.left+=removed.n;else target.box.n+=removed.n;
    return target;
  }
  function reduceSpecialColorDemand(state,color,amount){
    let remaining=Math.max(0,amount|0);
    const total=remaining;
    while(remaining>0){
      const src=specialDemandSources(state,color,null)
        .sort((a,b)=>((b.amount>remaining)-(a.amount>remaining))
          ||specialSourceRank(a)-specialSourceRank(b)||b.row-a.row||b.col-a.col)[0];
      if(!src)break;
      const take=Math.min(remaining,src.amount);
      if(src.kind==="slot"){src.box.left-=take; // 0이 돼도 러너 정리 전까지 슬롯 유지
        if(src.box.left<=0&&src.box.pair){
          const partner=[...(state.cols||[]).flat(),...(state.slots||[])].find(b=>b&&b.id===src.box.partner);
          if(partner){delete partner.pair;delete partner.partner;}
        }}
      else{
        src.box.n-=take;
        if(src.box.n<=0){
          if(src.box.pair){ // 짝꿍 한쪽이 사라지면 남은 쪽은 일반 카드로 전환 (출동 불가 방지)
            const partner=[...(state.cols||[]).flat(),...(state.slots||[])].find(b=>b&&b.id===src.box.partner);
            if(partner){delete partner.pair;delete partner.partner;}
          }
          state.cols[src.col].splice(src.row,1);collapseCol(state,src.col);
        }
      }
      remaining-=take;
    }
    return total-remaining;
  }
  function reachableColors(state){
    const acc=accessible(state.board,state.mode,state.obstacles),set=new Set();
    acc.forEach(i=>{if(state.board[i])set.add(state.board[i]);});
    return [...set];
  }
  function rollSpecialMochiColor(colors,rand){
    if(!colors||!colors.length)return null;
    const r=typeof rand==="function"?rand():Math.random();
    const x=Math.max(0,Math.min(0.999999,Number.isFinite(r)?r:0));
    return colors[Math.floor(x*colors.length)];
  }
  // 지급: 서로 다른 레벨 25/50/75/100판 클리어마다 1마리 (마일스톤당 1회).
  // 보유 상한 99 초과분은 지급하지 않되 capped로 알려 몰래 소멸시키지 않는다.
  function grantSpecialMochi(saveIn){
    const s=sanitizeSave(saveIn);
    const earned=Math.min(4,Math.floor(s.cleared.length/25)); // 25·50·75·100판까지
    let granted=0,capped=0;
    while(s.specialMochiMilestones<earned){
      s.specialMochiMilestones++;
      if(s.specialMochi<SPECIAL_MOCHI_MAX){s.specialMochi++;granted++;}
      else capped++;
    }
    return {save:s,granted,capped,earned};
  }
  return {get W(){return W;},get H(){return H;},COLORS,NAMES,SYMBOLS,PICTURES,THEMES,ACCESSORIES,defaultSave,sanitizeSave,recordClear,specialMochiCapRange,rollSpecialMochiCap,specialMochiCandidates,defaultSpecialCandidate,specialDemandSources,specialSacrificeEligible,transferSpecialSacrifice,reduceSpecialColorDemand,reachableColors,rollSpecialMochiColor,grantSpecialMochi,SPECIAL_MOCHI_MAX,unlockedLevel,unlockedAccessories,dailyKey,makeDaily,recordDailyClear,bumpStat,paint,pictureForLevel,pictureIndex,themeForLevel,cycleLevel,tierForLevel,modeForLevel,outsidePassable,accessible,reachableEmpty,findPath,findPathBetween,findPathToHole,cheekSpeed,cheekScale,cheekSize,pickSafeCell,make,makeOnce,PROVEN_SEEDS,DIFF_WINDOWS,diffWindowFor,clearVerified,dispatchSim,settle,status,pickup,shuffleFronts,clearBySolution,clearConcurrent,clearWave,clearGreedy,clearRealPlay,randomWinRate,policyWinRate,collapseCol,chooseHint,dispatchableFronts,pathOpenedCandidates,isLocked,remainingBlocks,obstaclePlan,placeObstacles,onCellCleared,refreshQuestion,applyLockVerified,sceneData,sceneThumb,holeCols,loadSceneChunk,sceneChunkReady,setSceneErrorHandler};
})();
if(typeof module!=="undefined")module.exports=HP2;

/* ===== 화면 ===== */
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);
const {COLORS,NAMES,SYMBOLS,loadSceneChunk,sceneChunkReady}=HP2; let W=HP2.W,H=HP2.H;
let level=0,speed=1,paused=false;
let save=HP2.defaultSave(),pendingSpecialGrant=null;
try{ // v3.5 저장(hp35save), 없으면 구 hp21save에서 마이그레이션
  const raw=JSON.parse(localStorage.getItem("hpFullDemoSave")||"null");
  save=HP2.sanitizeSave(raw);save.highestUnlocked=Math.max(save.highestUnlocked,99);level=(raw&&Number.isInteger(raw.level))?Math.max(0,Math.min(999,raw.level)):60;speed=save.speed;
  if(!raw){ // 본 저장이 없으면 특별 모찌 백업에서 보유 수만 복구 (0 초기화 방지)
    const bk=JSON.parse(localStorage.getItem("hpSpecialMochiBackup")||"null");
    if(bk){save.specialMochi=Math.max(0,Math.min(99,bk.count|0));save.specialMochiMilestones=0;}
  }
}catch(e){
  try{const bk=JSON.parse(localStorage.getItem("hpSpecialMochiBackup")||"null");
    if(bk){save.specialMochi=Math.max(0,Math.min(99,bk.count|0));save.specialMochiMilestones=0;}}catch(e2){}
}
{ // 기능 도입 전 이미 25판 단위를 깬 경우 소급 지급 (첫 판에서 안내)
  const gr=HP2.grantSpecialMochi(save);
  if(gr.granted||gr.capped){save=gr.save;pendingSpecialGrant=gr;}
}
let g,runners=[],particles=[],history=[],reserved=new Set(),spawnTimer=0,lastTs=null,streakPopupAt=0,hintedCol=-1,hintedPartnerCol=-1,hintStatusUntil=0,bannerTimer=null;
let previewColors=null,previewDirty=false,edgesDirty=false,lastPreviewDraw=0,previewExpiresAt=0,previewHold=false,previewTimer=null,pointerIsDown=false,pointerSeq=0;
// 멀티터치: 포인터별로 추적한다. 한 손가락을 떼도 다른 손가락의 길게누르기/미리보기가
// 꺼지지 않고, 옛 타이머가 새 입력을 지우지 않는다 (닷찌/Codex 필수 지적).
const activePointers=new Map(); // pointerId -> {seq,col,timer}
let previewOwnerId=null; // 길게누르기 미리보기를 켠 포인터
const suppressClickCols=new Map(); // "col:pointerId" -> 손 뗀 시각(0=아직 누르는 중)
function armClickSuppress(col,pid){const now=performance.now();
  suppressClickCols.forEach((rel,k)=>{if(rel&&now-rel>=700)suppressClickCols.delete(k);});
  suppressClickCols.set(col+":"+pid,0);}
function releaseClickSuppress(col,pid){const k=col+":"+pid;
  if(suppressClickCols.has(k))suppressClickCols.set(k,performance.now());}
// 미리보기 켜기/끄기는 반드시 이 두 함수로만 한다. 끄기는 (a) 손 떼기 (b) 화면 아무 곳이나 누르기
// (c) setTimeout 만료(프레임/일시정지와 무관) 중 먼저 오는 것으로 보장한다.
function showPreview(colors,hold,ms,ownerId){
  previewColors=colors;previewHold=!!hold;previewOwnerId=hold?(ownerId??null):null;previewExpiresAt=performance.now()+ms;previewDirty=false;
  if(previewTimer)clearTimeout(previewTimer);
  previewTimer=setTimeout(()=>clearPreview(),ms);
  const b=$("previewBadge");if(b)b.classList.add("on");
  drawBoard();
}
function clearPreview(){
  const hadHint=hintedCol>=0||hintedPartnerCol>=0;
  if(!previewColors&&!previewHold&&!hadHint)return;
  previewColors=null;previewHold=false;previewOwnerId=null;previewExpiresAt=0;previewDirty=false;
  if(previewTimer){clearTimeout(previewTimer);previewTimer=null;}
  const b=$("previewBadge");if(b)b.classList.remove("on");
  // 힌트 배지(💡 여기!)도 미리보기와 함께 끈다. 남겨 두면 미리보기가 꺼진
  // 뒤에도 운반 내내 가이드가 노출된다.
  hintedCol=-1;hintedPartnerCol=-1;
  drawBoard();
  if(hadHint&&typeof g!=="undefined"&&g&&$("cols").children.length)drawCols();
} // 미리보기는 길게 누르는 동안/힌트 직후 잠깐만 — 해제 누락 시 검은 화면으로 남지 않게 만료시각 필수 // 집 길게 누르기/힌트 시 먹을 로직 색 영역 미리보기
/* 연속 귀환 보너스 (2026-12-24 사용자 제안·승인, 같은 날 통일·수치 확정):
   연속 귀환은 하나로 통일한다 — 막힘 없이 구멍으로 연속 귀환한 블록 수.
   구멍 귀환 팝업("연속 귀환 N개")과 아래 카운터가 같은 숫자(streakBlocks)를 보여준다.
   옛 마릿수 콤보(1.7초 윈도우 리셋)는 폐지. 시간 경과만으로는 끊기지 않고 팝업만 사라진다.
   단계 (2026-12-24 난이도 조정: 30/60/100/150 → 80/180/320/500 → 150/350/600/900
     → 300/600/900/1200. 실측: 98판은 닿는 집만 보내도 추천 해금 100%·가능 개수
     94.5%라 혜택이 진행도 게이트에 가까웠다):
     300개 👇추천 / 600개 가능 개수 / 900개 미리보기 / 1200개 블랙처리(클릭 차단).
     61판 1,575개 기준 진행도 약 19%/38%/57%/76% 지점이다.
   추천은 상시 정답 표시가 되지 않게 출동 후 20초 쿨다운 + 연속 150개 재장전을
   둔다 (아래 GUIDE_REARM_BLOCKS, 튜토리얼 안내는 예외).
   지속 방식은 "연속 유지 동안"을 유지한다 — 사용자가 그렇게 정했고, 기간 소모 방식은
   잘하고 있는데 혜택이 꺼져 다시 얻으려면 연속을 일부러 끊어야 하는 역설이 생긴다.
   대신 수치 상향+추천 쿨다운으로 혜택 범위를 줄인다.
   2배속 2배 적립은 제거했다 — 해금이 너무 빨라지는 원인이었다. 2배속은 귀환 자체가
   빨라져 연속이 시간상 빨리 쌓이는 것 자체가 보상이다.
   끊김 조건: (1) 지금 닿지 않는 색 구멍을 출동시킴(잘못 보냄)
              (2) 대기 5칸이 꽉 차고 움직이는 러너가 없어 교착(lost)
              (3) 되돌리기·집어내기·섞기 같은 복구 아이템 사용
   혜택은 연속 유지 동안만 켜지고 끊기면 꺼진다.
   테스트 모드(bonusMode=false)에서는 블랙처리를 제외한 혜택이 켜진다.
   블랙처리는 테스트 모드에서도 일반 규칙(연속 귀환 40%)대로만 열린다. 기본은 보너스 모드. */
/* 2026-12-24 재조정: 고정 300/600/900/1200은 가능 개수·미리보기가 너무 늦었다.
   판 전체 블록 수 비율로 해금해 작은 판에서도 진행도 50% 전에 열린다.
   추천 7% · 가능 개수 15% · 미리보기 25% · 블랙처리 40% (연속이 안 끊긴 기준). */
const STREAK_TIERS=[{frac:.07,key:"guide",label:"👇 추천",icon:"👇"},{frac:.15,key:"count",label:"가능 개수",icon:"🔢"},{frac:.25,key:"preview",label:"미리보기",icon:"👀"},{frac:.40,key:"black",label:"블랙처리",icon:"⬛"}];
function tierAt(t){const total=(typeof g!=="undefined"&&g&&g.total)||1575;return Math.max(20,Math.round(total*t.frac));}
const GUIDE_COOLDOWN_MS=20000;let guideCooldownUntil=0,unlockTimer=null;
/* 추천 재장전 (2026-12-24 난이도 3차): 시간 쿨다운만으로는 기다려서 매 결정마다
   👇를 따라갈 수 있어 답안지가 됐다 (그림 인지 정책+추천 대기 모델 완주 74%,
   추천 사용 판당 평균 44회). 추천이 떠 있는 상태에서 출동하면, 연속 귀환이
   그 시점보다 150개 더 쌓여야 다음 추천이 뜬다 — 시간으로는 못 기다린다.
   테스트 모드(전부 켜짐)에는 적용하지 않는다. */
const GUIDE_REARM_BLOCKS=150;let guideNextStreak=0;
function guideReady(){return !bonusMode||(benefitOn("guide")&&streakBlocks>=guideNextStreak);}
let streakBlocks=0,bonusMode=true;
try{bonusMode=localStorage.getItem("hpDemoBonusMode")!=="test";}catch(e){}
function benefitOn(key){const t=STREAK_TIERS.find(x=>x.key===key);if(!t)return false;if(!bonusMode&&key!=="black")return true;return streakBlocks>=tierAt(t);} // 블랙은 마스터 모드에서도 자동 켜짐 없음
/* 마스터(테스트) 모드: 특별 모찌 잠금해제 — 보유 수와 무관하게 무제한 사용, 차감 없음.
   보너스 모드에서는 기존 25판 지급·보유 차감 규칙 그대로. */
function specialMochiUnlimited(){return !bonusMode;}
function specialMochiAvailable(){return specialMochiUnlimited()||(save.specialMochi||0)>0;}
function drawStreak(){
  const el=$("streakText"),btn=$("bonusModeBtn");if(!el)return;
  if(btn){btn.textContent=bonusMode?"🧪 마스터 모드 켜기":"🧪 마스터 모드 켜짐 · 끄기";btn.setAttribute("aria-pressed",bonusMode?"false":"true");
    btn.setAttribute("aria-label",bonusMode?"마스터 모드 켜기: 블랙처리 제외 혜택 켜짐, 특별 모찌 무제한":"마스터 모드 끄고 보너스 모드 단계 해금으로 전환");}
  const sc=$("specialCount");if(sc)sc.textContent=specialMochiUnlimited()?"∞":(save.specialMochi||0);
  const sb2=$("specialBtn");if(sb2){sb2.disabled=paused||specialBusy;sb2.classList.toggle("unlimited",specialMochiUnlimited());}
  if(!bonusMode){const bt=STREAK_TIERS.find(t=>t.key==="black");el.textContent=`🧪 마스터 모드 · 블랙 제외 켜짐 · ✨ 특별 모찌 ∞ · 🔥 연속 귀환 ${streakBlocks}개${benefitOn("black")?" · ⬛ 블랙처리 켜짐":` · ⬛ 블랙처리까지 ${tierAt(bt)-streakBlocks}개`}`;return;}
  const next=STREAK_TIERS.find(t=>streakBlocks<tierAt(t));
  const on=STREAK_TIERS.filter(t=>streakBlocks>=tierAt(t)).map(t=>t.label);
  const rearm=benefitOn("guide")&&streakBlocks<guideNextStreak?` · 👇 추천은 연속 ${guideNextStreak}개부터 다시`:"";
  el.innerHTML=`🔥 연속 귀환 ${streakBlocks}개${on.length?` · <span class="tierOn">${on.join("·")} 켜짐</span>`:""}${next?` · ${next.label}까지 ${tierAt(next)-streakBlocks}개`:" · 전부 켜짐 🎉"}${rearm}`;
}
function showCombo(){
  const cb=$("combo");if(!cb)return;
  // 구멍 귀환 팝업과 아래 카운터는 같은 숫자(연속 귀환 블록 수)를 보여준다.
  if(streakBlocks>=2){cb.textContent=streakBlocks>=100?`🔥 ${Math.floor(streakBlocks/100)}연쇄 · 연속 귀환 ${streakBlocks}개`:`연속 귀환 ${streakBlocks}개`;cb.classList.add("show");}
  else cb.classList.remove("show");
}
function breakStreak(reason){
  const had=STREAK_TIERS.filter(t=>(bonusMode||t.key==="black")&&streakBlocks>=tierAt(t));
  const was=streakBlocks;
  streakBlocks=0;guideNextStreak=tierAt(STREAK_TIERS[0]);drawStreak();showCombo();colsDirty=true;
  if(had.length){banner("💔 연속 끊김");SoundFX.play("stuck");
    setStatus(`💔 연속 귀환이 끊겼어요 (${reason}). ${had.map(t=>t.label).join("·")} 혜택이 꺼졌어요`,true);}
  else if(reason&&was>0)setStatus(`연속 귀환이 끊겼어요 (${reason})`);
}
function showUnlock(opened){
  const pop=$("unlockPop");if(!pop)return;
  const top=opened[opened.length-1],lv=STREAK_TIERS.indexOf(top)+1; // 1~4, 블랙처리가 가장 화려
  $("unlockIcon").textContent=top.icon;
  $("unlockTitle").textContent=`${opened.map(t=>t.label).join("·")} 해금!`;
  $("unlockSub").textContent=`연속 귀환 ${streakBlocks}개 달성 · 연속 유지 동안 켜져요`;
  pop.querySelectorAll(".confetti").forEach(e=>e.remove());
  const colors=["#ffd23f","#ff6b9d","#69f0ae","#4dc3ff","#ff9d2e","#b388ff"];
  const n=18+lv*16; // 단계마다 컨페티 증가, 블랙처리 82개
  for(let i=0;i<n;i++){const c=document.createElement("div");c.className="confetti";
    c.style.left=(Math.random()*100)+"%";c.style.background=colors[i%colors.length];
    c.style.setProperty&&c.style.setProperty("--dx",(Math.random()*160-80)+"px");
    c.style.setProperty&&c.style.setProperty("--rot",(Math.random()*720-360)+"deg");
    c.style.setProperty&&c.style.setProperty("--dur",(1.1+Math.random()*.9)+"s");
    c.style.animationDelay=(Math.random()*.35)+"s";pop.appendChild(c);}
  ["lv1","lv2","lv3","lv4"].forEach(c=>pop.classList.remove(c));pop.classList.add("show");pop.classList.add("lv"+lv);
  SoundFX.play("unlock",{level:lv});
  if(unlockTimer)clearTimeout(unlockTimer);
  unlockTimer=setTimeout(()=>{["show","lv1","lv2","lv3","lv4"].forEach(c=>pop.classList.remove(c));pop.querySelectorAll(".confetti").forEach(e=>e.remove());},1700+lv*350);
}
function addStreak(n){
  const before=streakBlocks;
  streakBlocks+=n; // 구멍으로 귀환한 블록 수 그대로 적립 (2배속 배율 없음)
  streakPopupAt=performance.now();
  const opened=STREAK_TIERS.filter(t=>(bonusMode||t.key==="black")&&before<tierAt(t)&&streakBlocks>=tierAt(t));
  drawStreak();showCombo();
  if(before<guideNextStreak&&streakBlocks>=guideNextStreak)colsDirty=true; // 추천 재장전 도달 시 👇 다시 표시
  // 콤보 연쇄: 100개 단위마다 연쇄 단계가 오르고 보너스 아이템이 터진다
  const chainBefore=Math.floor(before/100),chainNow=Math.floor(streakBlocks/100);
  if(chainNow>chainBefore&&streakBlocks>=100){
    const gifts=[["hint","💡 힌트"],["pickup","🏠 집어내기"],["shuffle","🔀 섞기"]];
    let gift=null;for(let c=chainBefore+1;c<=chainNow;c++){gift=gifts[(c-1)%3];items[gift[0]]++;}
    banner(`🔥 ${chainNow}연쇄! ${gift[1]} +${chainNow-chainBefore}`);
    SoundFX.play("unlock",{level:Math.min(4,chainNow)});
    const bw=$("boardWrap");if(bw){bw.classList.remove("chainShake");void bw.offsetWidth;bw.classList.add("chainShake");}
    colsDirty=true;
  }
  if(opened.length){colsDirty=true;showUnlock(opened);
    setStatus(`🎁 연속 귀환 ${streakBlocks}개! ${opened.map(t=>t.label).join("·")} 혜택이 켜졌어요 (연속 유지 동안)`,true);}
}
let items={hint:3,pickup:1,shuffle:1},pickMode=false,pairDone={},footprints=[],obstacleTold=false; // 레벨 시작 시 지급, 광고 없음
let slotCd={},colsDirty=false,lastColsDraw=0,lastSlotsDraw=0,prevAccColors=new Set(),pendingPathColors=[],pathQueueTimer=null,pathGuideGen=0,lastPathBanner=0,lastMilestone=0,rectCache=null,pathGlowUntil={};
let finishState=""; // "" | "lost" | "won" — 배너는 전이 시에만 띄운다
let recoveryCoachIds=new Set(); // 막힘 상태에서 실제로 쓸 수 있는 복구 버튼만 안내
let dailyDate=null,playCounted=false; // v3.6 오늘의 판 모드(레벨 진행과 분리), 판수 통계는 첫 출동 때 1회
let pulledFrom=-1; // v3.2 열 당김 애니메이션 시작 열
const canvas=$("board"),ctx=canvas.getContext("2d");
function persist(){const snap={highestUnlocked:save.highestUnlocked,level:save.level,speed:save.speed};
  try{save.highestUnlocked=Math.max(99,HP2.unlockedLevel(save),level);save.level=level;save.speed=speed;
    localStorage.setItem("hpFullDemoSave",JSON.stringify(save));
    try{localStorage.setItem("hpSpecialMochiBackup",JSON.stringify({count:save.specialMochi||0,milestones:save.specialMochiMilestones||0}));}
    catch(e){try{localStorage.removeItem("hpSpecialMochiBackup");}catch(e2){}} // 낡은 백업으로 소모분이 되살아나지 않게
    return true;}catch(e){save.highestUnlocked=snap.highestUnlocked;save.level=snap.level;save.speed=snap.speed;return false;}}
function drawMeta(){$("collectionCount").textContent=Object.keys(save.collection).length+"/"+HP2.PICTURES.length;
  const today=HP2.dailyKey();
  $("dailyBtn").textContent=save.daily[today]&&save.daily[today].cleared?"📅 오늘의 판 ✓":"📅 오늘의 판";}
function closeOverlay(){$("overlay").classList.remove("show");}
function openOverlay(html){$("overlayCard").innerHTML=html;$("overlay").classList.add("show");}
// v3.6 액세서리 SVG: 러너 옆모습 머리(hx,hy,headR)와 집 문 얼굴(중심 50,64) 양쪽에 적용
function accessoryRunnerSVG(id,hx,hy,headR){
  switch(id){
    case "ribbon":return `<g transform="translate(${hx-3} ${hy-headR-1})"><path d="M0 0 L-6 -4 L-6 4 Z M0 0 L6 -4 L6 4 Z" fill="#ff8fb3" stroke="#e56b8c"/><circle r="2.2" fill="#ff6b9d"/></g>`;
    case "hat":return `<g transform="translate(${hx-1} ${hy-headR+1}) rotate(-8)"><ellipse rx="10" ry="2.6" fill="#f2d492" stroke="#c99a55"/><path d="M-6 0 a6 5 0 0 1 12 0 Z" fill="#f7e0a8" stroke="#c99a55"/><rect x="-6" y="-2.4" width="12" height="2.2" fill="#ff8fb3"/></g>`;
    case "glasses":return `<g fill="none" stroke="#5a3423" stroke-width="1.4"><circle cx="${hx+1.5}" cy="${hy-2}" r="3.6"/><path d="M${hx-2} ${hy-3} L${hx-7} ${hy-5}"/></g>`;
    case "flower":return `<g transform="translate(${hx-5} ${hy-headR+2})">${[0,72,144,216,288].map(a=>`<ellipse cx="${3*Math.cos(a*Math.PI/180)}" cy="${3*Math.sin(a*Math.PI/180)}" rx="2.6" ry="1.8" fill="#ffb7d5" transform="rotate(${a} ${3*Math.cos(a*Math.PI/180)} ${3*Math.sin(a*Math.PI/180)})"/>`).join("")}<circle r="1.8" fill="#ffd23f"/></g>`;
    case "scarf":return `<path d="M${hx-8} ${hy+6} q8 5 15 1 l-1 4 q-7 3 -13 -1 Z" fill="#e01e37"/><rect x="${hx-9}" y="${hy+8}" width="4" height="8" rx="2" fill="#c91830" transform="rotate(14 ${hx-9} ${hy+8})"/>`;
    case "crown":return `<g transform="translate(${hx-1} ${hy-headR-3}) rotate(-6)"><path d="M-6 4 L-6 -3 L-2 1 L0 -5 L2 1 L6 -3 L6 4 Z" fill="#ffd23f" stroke="#c99a2e"/><circle cx="0" cy="1.6" r="1.4" fill="#ff6b9d"/></g>`;
    default:return "";
  }
}
function accessoryFaceSVG(id){
  // 집 문 얼굴 중심 (50,64), 머리 위쪽 y≈54
  switch(id){
    case "ribbon":return `<g transform="translate(41 54)"><path d="M0 0 L-7 -4.5 L-7 4.5 Z M0 0 L7 -4.5 L7 4.5 Z" fill="#ff8fb3" stroke="#e56b8c"/><circle r="2.6" fill="#ff6b9d"/></g>`;
    case "hat":return `<g transform="translate(50 55) rotate(-5)"><ellipse rx="13" ry="3.2" fill="#f2d492" stroke="#c99a55"/><path d="M-8 0 a8 6.5 0 0 1 16 0 Z" fill="#f7e0a8" stroke="#c99a55"/><rect x="-8" y="-3" width="16" height="2.8" fill="#ff8fb3"/></g>`;
    case "glasses":return `<g fill="none" stroke="#5a3423" stroke-width="1.6"><circle cx="46" cy="62" r="4.4"/><circle cx="54" cy="62" r="4.4"/><path d="M50.4 62 h-0.8"/></g>`;
    case "flower":return `<g transform="translate(40 56)">${[0,72,144,216,288].map(a=>`<ellipse cx="${3.6*Math.cos(a*Math.PI/180)}" cy="${3.6*Math.sin(a*Math.PI/180)}" rx="3.1" ry="2.1" fill="#ffb7d5" transform="rotate(${a} ${3.6*Math.cos(a*Math.PI/180)} ${3.6*Math.sin(a*Math.PI/180)})"/>`).join("")}<circle r="2.1" fill="#ffd23f"/></g>`;
    case "scarf":return `<path d="M40 71 q10 5 20 0 l-1 4.5 q-9 4 -18 0 Z" fill="#e01e37"/><rect x="39" y="73" width="4.6" height="7" rx="2.3" fill="#c91830"/>`;
    case "crown":return `<g transform="translate(50 51) rotate(-4)"><path d="M-7.5 5 L-7.5 -4 L-2.5 1 L0 -6.5 L2.5 1 L7.5 -4 L7.5 5 Z" fill="#ffd23f" stroke="#c99a2e"/><circle cx="0" cy="2" r="1.7" fill="#ff6b9d"/></g>`;
    default:return "";
  }
}
function showDress(){
  const unlocked=new Set(HP2.unlockedAccessories(save));
  const cells=HP2.ACCESSORIES.map(a=>{
    const open=unlocked.has(a.id), cur=save.accessory===a.id;
    return `<button class="cell${open?"":" locked"}${cur?" cur":""}" data-acc="${a.id}" ${open?"":"disabled"}><div class="big">${open?a.emoji:"🔒"}</div>${a.name}${cur?" ✓":""}<small>${open?(cur?"착용 중":"눌러서 착용"):a.need}</small></button>`;
  }).join("");
  openOverlay(`<h2>🎀 햄스터 꾸미기</h2><p class="sub">클리어하고 그림을 모으면 해금돼요 · 과금/광고 없음</p><div class="grid">${cells}</div><div class="ovBtns"><button class="plain" id="ovClose">닫기</button></div>`);
  $("ovClose").onclick=closeOverlay;
  document.querySelectorAll("[data-acc]").forEach(b=>{b.onclick=()=>{save.accessory=b.dataset.acc;persist();closeOverlay();drawAll();setStatus("🎀 꾸미기 적용했어요");};});
}
function showStats(){
  const st=save.stats, today=HP2.dailyKey();
  const dailyClears=Object.values(save.daily).filter(e=>e.cleared).length;
  const rows=[[st.plays,"플레이한 판"],[st.clears,"클리어"],[st.bestReturnStreak||0,"최고 연속 귀환 🐹"],
    [st.cheekPops,"볼 빵빵 횟수 🐹"],[Object.keys(save.collection).length+"/"+HP2.PICTURES.length,"모은 그림"],
    [dailyClears,"오늘의 판 클리어한 날"],[(save.specialMochi||0)+"마리","보유 특별 모찌 ✨"]];
  const cells=rows.map(r=>`<div class="cell"><div class="big">${r[0]}</div><small>${r[1]}</small></div>`).join("");
  openOverlay(`<h2>📊 통계</h2><p class="sub">오늘의 판 ${save.daily[today]&&save.daily[today].cleared?"클리어 완료 ✓":"아직 안 깼어요"}</p><div class="grid">${cells}</div><div class="ovBtns"><button id="ovDaily">📅 오늘의 판</button><button class="plain" id="ovClose">닫기</button></div>`);
  $("ovClose").onclick=closeOverlay;
  $("ovDaily").onclick=()=>{closeOverlay();startDaily();};
}
function startDaily(){dailyDate=HP2.dailyKey();setup();}
function showCollection(){
  const cells=HP2.PICTURES.map(pic=>{
    const e=save.collection[pic.name];
    if(!e)return `<div class="cell locked"><div class="big">❔</div>${pic.name}<small>아직 못 모았어요</small></div>`;
    return `<div class="cell"><div class="big">${e.emoji}</div>${e.name}<small>${e.themes.join(" · ")||"테마 기록 없음"}<br>클리어 ${e.count}회 · Lv ${e.levels.map(n=>n+1).join(", ")}</small></div>`;
  }).join("");
  openOverlay(`<h2>📖 그림 도감</h2><p class="sub">${Object.keys(save.collection).length}/${HP2.PICTURES.length}종 수집 · 깬 레벨 ${save.cleared.length}개</p><div class="grid">${cells}</div><div class="ovBtns"><button class="plain" id="ovClose">닫기</button></div>`);
  $("ovClose").onclick=closeOverlay;
}
function drawLevelThumb(cv,tries){
  const lv=+cv.dataset.lvthumb;
  loadSceneChunk(Math.floor(lv/25)*25).then(ok=>{
    if(!cv.isConnected)return;
    const th=ok?HP2.sceneThumb(lv):null;
    if(!th){ // 로딩 실패 시 재시도 (Codex 검수 지적)
      if((tries||0)<3)setTimeout(()=>{if(cv.isConnected)drawLevelThumb(cv,(tries||0)+1);},800);
      return;}
    cv.width=th.w; cv.height=th.h;
    const c2=cv.getContext("2d"), img=c2.createImageData(th.w,th.h);
    const pal=th.palette.map(hex=>{const n=parseInt(hex.slice(1),16);return [n>>16&255,n>>8&255,n&255];});
    for(let y=0;y<th.h;y++){const row=th.rows[y]||[];
      for(let x=0;x<th.w;x++){const rgb=pal[row[x]]||[255,246,227],i=(y*th.w+x)*4;
        img.data[i]=rgb[0];img.data[i+1]=rgb[1];img.data[i+2]=rgb[2];img.data[i+3]=255;}}
    c2.putImageData(img,0,0);
    cv.classList.add("loaded");
    const nameEl=cv.closest(".cell")&&cv.closest(".cell").querySelector(".lvName");
    if(nameEl&&th.title)nameEl.textContent=th.title;
  }).catch(()=>{if((tries||0)<3&&cv.isConnected)setTimeout(()=>drawLevelThumb(cv,(tries||0)+1),800);});
}
function showLevelSelect(){
  const unlocked=99; // v5.2 테스트: 1~100 전판 해금
  const maxLv=100;
  let cells="";
  for(let lv=0;lv<maxLv;lv++){
    const cleared=save.cleared.includes(lv), open=lv<=unlocked;
    const pic=HP2.pictureForLevel(lv);
    const tier=HP2.tierForLevel(lv);const tag=tier.special==="ribbon"?"🎀 짝꿍":tier.special==="smallcheek"?"작은 볼":tier.name;
    cells+=`<button class="cell lvCell${lv===level?" cur":""}${cleared?" cleared":""}" data-lv="${lv}" aria-label="레벨 ${lv+1} ${pic.name} 미리보기"><canvas class="lvThumb" data-lvthumb="${lv}" width="90" height="70"></canvas>Lv ${lv+1}${cleared?" ✓":""}<small class="lvName">${pic.name}</small><small>${tag}</small></button>`;
  }
  openOverlay(`<h2>🗺 레벨 선택</h2><p class="sub">그림 미리보기 · 테스트 빌드: 1~100 전판 해금 · 🧊61 · ❔71 · 🔒81 · 조합91</p><div class="grid lvGrid">${cells}</div><div class="ovBtns"><button class="plain" id="ovClose">닫기</button></div>`);
  $("ovClose").onclick=closeOverlay;
  document.querySelectorAll("[data-lv]").forEach(b=>{b.onclick=()=>{level=+b.dataset.lv;dailyDate=null;persist();closeOverlay();setup();};});
  // 썸네일 지연 로딩: 화면에 보이는 셀만 장면 청크를 불러 그린다
  const thumbs=document.querySelectorAll("canvas[data-lvthumb]");
  if(typeof IntersectionObserver!=="undefined"){
    const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);drawLevelThumb(e.target);}});},
      {root:$("overlayCard"),rootMargin:"240px"});
    thumbs.forEach(cv=>io.observe(cv));
  }else thumbs.forEach(drawLevelThumb);
}
function showClear(isNew,grantMsg){
  const pic=g.picture;
  const title=dailyDate?`📅 오늘의 판 ${dailyDate}`:`Level ${level+1}`;
  openOverlay(`<h2>🎉 클리어!</h2><p class="sub">${title} · ${pic.emoji} ${pic.name} · ${g.theme.name} 배경</p>`
    +(dailyDate?`<span class="newBadge">${isNew?"📅 오늘의 판 첫 클리어!":"📅 오늘의 판 기록 갱신"}</span>`
      :(isNew?`<span class="newBadge">📖 도감에 새 그림 추가!</span>`:`<span class="newBadge">📖 도감 기록 갱신</span>`))
    +(grantMsg?`<span class="newBadge specialGrant">${grantMsg}</span>`:"")
    +`<canvas id="clearCanvas" width="560" height="440" style="margin-top:10px"></canvas>`
    +`<div class="ovBtns"><button id="ovNext">${dailyDate?"레벨로 돌아가기":"다음 레벨 ▶"}</button><button class="sub2" id="ovBook">📖 도감 보기</button><button class="plain" id="ovClose">판 보기</button></div>`);
  const cv=$("clearCanvas"),c2=cv.getContext("2d"),board=(g.originalBoard&&g.originalBoard.length?g.originalBoard:HP2.paint(g.level)),cw=cv.width/W,ch=cv.height/H; // v4.0: 오늘의 판도 시작 시 보관한 원본 그림으로 결과 표시
  c2.fillStyle="#fff6e3";c2.fillRect(0,0,cv.width,cv.height);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const c=board[y*W+x];if(!c)continue;
    c2.fillStyle=COLORS[c];c2.beginPath();c2.roundRect(x*cw+1,y*ch+1,cw-2,ch-2,4);c2.fill();
    c2.fillStyle="rgba(40,25,15,.55)";c2.font=`900 ${Math.floor(cw*0.62)}px sans-serif`;
    }
  $("ovNext").onclick=()=>{if(dailyDate){dailyDate=null;}else{level++;}persist();closeOverlay();setup();};
  $("ovBook").onclick=showCollection;
  $("ovClose").onclick=closeOverlay;
}
let tutorialGuide=false; // 첫 출동까지 손가락 안내 (연속 보너스 추천과 별개, 초보 안내)
function showTutorial(){$("tutorial").classList.add("show");}
function maybeTutorial(){
  // 데모는 61판부터 시작하므로 레벨 조건을 걸면 처음 하는 사람이 안내를 못 본다 (동료 피드백 원인)
  if(!save.tutorialDone)showTutorial();else $("tutorial").classList.remove("show");
}
function dismissTutorial(withGuide){
  save.tutorialDone=true;persist();$("tutorial").classList.remove("show");
  if(withGuide){tutorialGuide=true;drawCols();setStatus("👆 반짝이는 구멍 햄스터를 눌러보세요!",true);}
  else tutorialGuide=false;
}
const MODE_TEXT={open:"🌿 사방 길이 열려 있어요",sides:"🪵 좌우 울타리! 아래·위 길로만 들어가요",bottom:"🪵 아래 입구만 열렸어요. 블록을 운반해 길을 여세요"};
let setupBusy=false;
// v4.7 판 전환 로딩: 생성(특히 61판 이후/오늘의 판 검증 탐색)이 동기 작업이라
// 로딩 표시를 먼저 그린 뒤 다음 프레임에 생성한다. 표시 없이 멈춘 것처럼 보이지 않게.
function setup(){
  if(dailyDate&&!sceneChunkReady(0)){paused=true;setStatus("🐹 그림 불러오는 중…",true);loadSceneChunk(0).then(ok=>{if(!dailyDate)return;if(ok)setup();else setStatus("⚠️ 그림을 불러오지 못했어요. 연결을 확인해 주세요",true);});return;}
  if(!dailyDate&&level>=0&&level<100&&!sceneChunkReady(level)){
    paused=true;setStatus("🐹 그림 불러오는 중…",true);const __start=Math.floor(level/25)*25,__lv=level;loadSceneChunk(__start).then(ok=>{if(dailyDate||level!==__lv)return;if(ok)setup();else setStatus("⚠️ 이 구간 그림을 불러오지 못했어요. 연결을 확인하고 다시 열어 주세요",true);});return;}
  if(setupBusy)return;
  setupBusy=true;paused=true;
  const el=$("loading");if(el)el.classList.add("show");
  setStatus("🐹 판 만드는 중…");
  requestAnimationFrame(()=>setTimeout(()=>{
    try{setupNow();}finally{
      setupBusy=false;
      const el2=$("loading");if(el2)el2.classList.remove("show");
    }
  },30));
}
function setupNow(){
  clearPreview(); // 판 전환 시 미리보기 잔류 금지
  g=dailyDate?HP2.makeDaily(dailyDate):HP2.make(level); W=HP2.W;H=HP2.H;
  applySceneColors(); // 장면 판 집 색을 로직 팔레트 색으로 (표시/로직 불일치 수정)
  // v4.1: 울타리가 있는 모드에서는 보드 바깥 여백을 확보해 끝 픽셀을 가리지 않는다
  $("boardWrap").classList.toggle("fenceSides",g.mode!=="open");
  $("boardWrap").classList.toggle("fenceTop",g.mode==="bottom");
  resize();
  g.originalBoard=g.board.slice(); // v4.0: 플레이 시작 시 원본 그림 보관 (결과 화면 재사용)
  playCounted=false;runners=[];slotCd={};particles=[];history=[];reserved=new Set();paused=false;hintedCol=-1;hintedPartnerCol=-1;hintStatusUntil=0;streakBlocks=0;guideNextStreak=tierAt(STREAK_TIERS[0]);lastMilestone=0;progressPrevPct=0;rectCache=null;finishState="";
  items={hint:3,pickup:1,shuffle:1};pickMode=false;pairDone={};footprints=[];obstacleTold=false;
  specialBusy=false;specialStuckSince=0;specialRecommend=false;recoveryCoachIds=new Set();
  if(specialRouletteTimer){clearInterval(specialRouletteTimer);specialRouletteTimer=null;}
  $("fx").innerHTML="";
  $("fenceLeft").style.display=g.mode==="open"?"none":"block";
  $("fenceRight").style.display=g.mode==="open"?"none":"block";
  $("fenceTop").style.display=g.mode==="bottom"?"block":"none";
  // 배경 테마 교체 (레벨마다)
  document.body.dataset.theme=g.theme.id;
  const decorPos=[[4,6],[88,4],[8,34],[90,38],[3,64],[91,70]];
  $("themeDecor").innerHTML=g.theme.decor.map((e,i)=>
    `<span style="left:${decorPos[i%decorPos.length][0]}%;top:${decorPos[i%decorPos.length][1]}%">${e}</span>`).join("");
  $("levelLabel").textContent=dailyDate?`📅 ${dailyDate.slice(5)}`:`Level ${level+1}`;
  $("modeLabel").textContent=`${dailyDate?"📅 오늘의 판 · ":""}${g.picture.emoji} ${g.picture.name} · ${g.theme.name} 배경 · ${g.tier.name} (예상 ${g.tier.est}) — ${MODE_TEXT[g.mode]}`;
  $("pauseBtn").textContent="⏸ 일시정지";$("nextBtn").hidden=true;
  setStatus(level===60?"🧊 얼음 블록 등장! 주변 칸을 지우면 얼음이 녹아요"
    :level===70?"❔ ? 블록 등장! 길이 닿으면 색이 공개돼요"
    :level===80?"🔒 잠긴 그림 조각 등장! 주변을 지우는 미션을 마치면 열려요"
    :level===90?"🧊❔🔢 세 장애물이 함께 나와요. 여는 순서를 고민해 보세요"
    :g.tier.special==="smallcheek"?"특별판: 볼이 작은 햄스터뿐이에요. 옆길(위 길)을 먼저 열지 고민해 보세요"
    :g.tier.special==="ribbon"?"특별판: 🎀 짝꿍이 많아요. 두 칸을 미리 비워둘지 고민해 보세요"
    :level>=80?"잠긴 조각은 주변을 지우면 열려요":level>=70?"잠긴 조각은 주변을 지우면 열려요":level>=60?"얼음은 주변을 지우면 녹아요":"집을 눌러 햄스터 떼를 보내세요");drawAll();drawStreak();resetFxState();drawMeta();maybeTutorial();if(typeof markShortcut==="function")markShortcut();
  if(pendingSpecialGrant){const gr=pendingSpecialGrant;pendingSpecialGrant=null;persist();drawItems();
    if(gr.granted){banner(`✨ 특별 모찌 ${gr.granted}마리 지급!`);SoundFX.play("specialAppear");
      setStatus(`✨ 25판 클리어 보상! 특별 모찌 ${gr.granted}마리를 받았어요 (보유 ${save.specialMochi}마리)`,true);}
    else setStatus("✨ 특별 모찌 보유 상한(99마리)이라 이번 지급은 받지 못했어요",true);}
}
function setStatus(t,force){if(!force&&performance.now()<hintStatusUntil)return;$("status").textContent=t;}
// 장면 청크 실패 안내는 UI 범위에서 등록한다(HP2 범위에는 setStatus가 없음). 현재 레벨 구간만 안내.
HP2.setSceneErrorHandler(start=>{if(!dailyDate&&Math.floor(level/25)*25===start)setStatus("⚠️ 이 구간 그림을 불러오지 못했어요. 연결을 확인하고 다시 열어 주세요",true);});
function banner(t){const b=$("banner");b.textContent=t;b.classList.add("show");clearTimeout(bannerTimer);bannerTimer=setTimeout(()=>b.classList.remove("show"),1400);}
// 스냅샷은 왕복 중인 운반 상태까지 포함한다. 안 그러면 마지막 햄스터가
// 왕복 중일 때 찍힌 left=0 상자가 복원 후 러너 없이 되살아나 대기칸을 영구 점유한다.
function snapshot(){
  return JSON.stringify({board:g.board,layers:g.layers,cols:g.cols,slots:g.slots,obstacles:g.obstacles,items,pairDone,
    runners:runners.map(r=>({slotId:r.slotId,color:r.color,target:r.target,phase:r.phase,t:r.len?r.dist/r.len:0,path:r.path,cap:r.cap,load:r.load,facing:r.facing||1,special:!!r.special})),
    reserved:[...reserved]});
}
const SPRITES={"side": "data:image/webp;base64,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", "cheek": "data:image/webp;base64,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", "house": "data:image/webp;base64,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"};
function hamSVG(color,cap,load,front,facing){
  const c=COLORS[color]; cap=cap||10; load=load||0;
  const fill=Math.min(1,load/cap);
  // 일반 햄스터는 원래 색상 스프라이트만 쓴다. 흰 모찌(MOCHI_SPRITE)는
  // 특별모찌 버튼을 눌러 발동했을 때 specialHamSVG에서만 등장한다.
  const img=front?SPRITES.cheek:SPRITES.side;
  const grow=front?1:0.92+fill*0.16;
  const w=52*grow,h=34*grow,x=(56-w)/2,y=38-h;
  facing=facing<0?-1:1; // 캐릭터만 반전, 볼 개수 숫자는 항상 정방향
  const flip=(!front&&false)?` transform="translate(56 0) scale(-1 1)"`:"";
  return `<svg viewBox="0 0 56 40"><ellipse cx="28" cy="37" rx="17" ry="2.6" fill="#000" opacity=".16"/><g class="runnerFacing" transform="translate(28 0) scale(${facing} 1) translate(-28 0)"><g class="charWobble">`
    +`<g${flip}><image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/></g>`
    +`</g></g>`
    +`<g><circle cx="50" cy="32" r="5" fill="${c}" stroke="#fff" stroke-width="1.6"/><text x="50" y="35.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">${SYMBOLS[color]||""}</text></g>`
    +(load>0?`<g><rect x="12" y="0.5" width="32" height="11.5" rx="5.75" fill="#fff8e7" stroke="#a9714b" stroke-width="1.2"/><text x="28" y="9.3" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5a3423" font-family="sans-serif">🐹${load}/${cap}</text></g>`:"")
    +`</svg>`;
}
function houseSVG(color,n,symbol,cap,compact){
  const c=COLORS[color];
  return `<svg viewBox="0 0 100 88" aria-hidden="true">`
    +`<ellipse cx="50" cy="83" rx="38" ry="4.5" fill="#1d4e2e" opacity=".22"/>`
    +`<rect x="70" y="10" width="11" height="18" rx="3" fill="#a9714b"/><rect x="68" y="7" width="15" height="6" rx="3" fill="#8a5a3d"/>`
    +`<rect x="18" y="36" width="64" height="44" rx="11" fill="${c}"/><rect x="18" y="36" width="64" height="44" rx="11" fill="#fff" opacity=".14"/>`
    +`<path d="M6 40 L50 8 L94 40 L84 40 L50 17 L16 40 Z" fill="${c}"/><path d="M6 40 L50 8 L94 40 L84 40 L50 17 L16 40 Z" fill="#000" opacity=".28"/>`
    +`<defs><clipPath id="doorClip${color}"><path d="M34 80 V52 a16 16 0 0 1 32 0 V80 Z"/></clipPath></defs>`
    +`<path d="M34 80 V52 a16 16 0 0 1 32 0 V80 Z" fill="#4a2c1a"/>`
    +`<image href="${SPRITES.house}" x="31" y="38" width="38" height="42" preserveAspectRatio="xMidYMax meet" clip-path="url(#doorClip${color})"/>`
    +(compact
      ?`<g><rect x="22" y="64" width="56" height="23" rx="11.5" fill="#fff8e7" stroke="#a9714b" stroke-width="2.4"/><text x="50" y="81.5" text-anchor="middle" font-size="19" font-weight="900" fill="#5a3423" font-family="sans-serif">${n}</text></g></svg>`
      :`<g><rect x="1" y="65" width="98" height="22" rx="11" fill="#fff8e7" stroke="#a9714b" stroke-width="2.2"/><text x="29" y="81.5" text-anchor="middle" font-size="17" font-weight="900" fill="#5a3423" font-family="sans-serif">${n}</text><line x1="50" y1="69" x2="50" y2="83" stroke="#d9b98a" stroke-width="2"/><text x="74" y="80.5" text-anchor="middle" font-size="13" font-weight="900" fill="#5a3423" font-family="sans-serif">🐹${cap||10}</text></g></svg>`);
}
// 햄스터 얼굴 크기 통일 (2026-12-26 오너 지시: 미리보기 아래 대기칸
// 큰 얼굴 클로즈업이 가장 귀여우니 모두 그 사이즈로). 동굴/뒤집/대기칸/
// 특별 모찌 얼굴이 모두 같은 얼굴 그림 크기(84x94)와 링(40x33)을 쓴다.
// 헤드셋 없음 유지. 뒤집은 같은 크기의 위쪽만 띠로 잘라 보여준다.
let faceClipSeq=0;
function faceCloseup(color,clipId,img){
  const c=COLORS[color]; clipId=clipId+"_"+(++faceClipSeq);
  return `<ellipse cx="50" cy="36" rx="40" ry="33" fill="#fff3df"/>`
    +`<defs><clipPath id="${clipId}"><ellipse cx="50" cy="36" rx="36" ry="29"/></clipPath></defs>`
    +`<g clip-path="url(#${clipId})"><image href="${img||SPRITES.house}" x="8" y="-20" width="84" height="94" preserveAspectRatio="xMidYMid slice"/></g>`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="none" stroke="${c}" stroke-width="7.5"/>`;
}
function faceSymbolBadge(color,symbol,cy){
  // 기호 배지 확대 (2026-12-26: 기호조차 구분 안 감) r11→15, 글자 15→21,
  // 진한 갈색 외곽선으로 파스텔 색 위에서도 기호가 읽히게.
  const c=COLORS[color]; cy=cy||40;
  return `<g><circle cx="15" cy="${cy}" r="15" fill="#fff" stroke="#3d2b1a" stroke-width="3"/><circle cx="15" cy="${cy}" r="15" fill="none" stroke="${c}" stroke-width="1.6"/><text x="15" y="${cy+7.5}" text-anchor="middle" font-size="21" font-weight="900" fill="${c}" stroke="#3d2b1a" stroke-width="0.7" paint-order="stroke" font-family="sans-serif">${symbol||""}</text></g>`;
}
// 땅굴 구멍 표시 (2026-12-23 사용자 아이디어: 집 모양 말고 구멍 안에 햄스터).
// 색 구분은 구멍 테두리 링 색 + 기호 배지, 숫자(몫/용량)는
// 구멍 아래 배지. 대기칸(slot)은 아래 얼굴 클로즈업으로 구분한다.
function burrowSVG(color,n,symbol,cap,compact){
  const c=COLORS[color],clipId="burrowClip"+color+(compact?"c":"f");
  return `<svg viewBox="0 0 100 88"${compact?' preserveAspectRatio="xMidYMid slice"':""} aria-hidden="true">`
    +`<ellipse cx="50" cy="58" rx="46" ry="25" fill="#9a6a44"/>`
    +`<path d="M6 50 Q50 28 94 50 Q50 40 6 50 Z" fill="#63b457"/>`
    +faceCloseup(color,clipId)
    +faceSymbolBadge(color,symbol)
    +(compact
      ?`<g><rect x="24" y="65" width="52" height="21" rx="10.5" fill="${c}"/><text x="50" y="80.5" text-anchor="middle" font-size="17" font-weight="900" fill="#fff" font-family="sans-serif">${n}</text></g></svg>`
      :`<g><rect x="2" y="66" width="96" height="20" rx="10" fill="#fffaf0"/><path d="M12 66 h36 v20 h-36 a10 10 0 0 1 -10 -10 a10 10 0 0 1 10 -10z" fill="${c}"/><text x="25" y="81" text-anchor="middle" font-size="16" font-weight="900" fill="#fff" font-family="sans-serif">${n}</text><text x="73" y="80" text-anchor="middle" font-size="12" font-weight="800" fill="#6b4a2f" font-family="sans-serif">볼 ${cap||10}</text></g></svg>`);
}
// 대기판 얼굴 클로즈업 (2026-12-23 사용자 제안: 하우스 모양 말고 클로즈된 얼굴).
// 빈 칸은 연한 구멍 틀 + ＋, 출동한 칸은 색 링 안 햄스터 얼굴을 크게.
// 볼주머니가 가득 찬 러너가 있으면 볼빵빵 정면 스프라이트로 바뀐다.
function slotFaceSVG(color,n,symbol,cap,cheekFull){
  const c=COLORS[color],clipId="slotFaceClip"+color+(cheekFull?"f":"n");
  const img=cheekFull?SPRITES.cheek:SPRITES.house;
  return `<svg viewBox="0 0 100 84" aria-hidden="true">`
    +faceCloseup(color,clipId,img)
    +faceSymbolBadge(color,symbol)
    +(cheekFull?`<g><rect x="31" y="1" width="38" height="15" rx="7.5" fill="#ff8fb3" stroke="#fff" stroke-width="2"/><text x="50" y="12.5" text-anchor="middle" font-size="10.5" font-weight="900" fill="#fff" font-family="sans-serif">볼빵빵</text></g>`:"")
    +`<g><rect x="1" y="59" width="98" height="24" rx="12" fill="#fff8e7" stroke="#d9b98a" stroke-width="1.6"/><path d="M13 59 h37 v24 h-37 a12 12 0 0 1 -12 -12 a12 12 0 0 1 12 -12z" fill="${c}"/><text x="26" y="77.5" text-anchor="middle" font-size="20" font-weight="900" fill="#fff" font-family="sans-serif">${n}</text><text x="74" y="76.5" text-anchor="middle" font-size="15" font-weight="900" fill="#5a3423" font-family="sans-serif">🐹${cap||10}</text></g></svg>`;
}
function emptySlotSVG(){
  return `<svg viewBox="0 0 100 84" aria-hidden="true">`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="#ffffff55"/>`
    +`<ellipse cx="50" cy="38" rx="30" ry="23" fill="#00000022"/>`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="none" stroke="#ffffffcc" stroke-width="4" stroke-dasharray="7 6"/>`
    +`<text x="50" y="50" text-anchor="middle" font-size="34" font-weight="900" fill="#ffffffdd" font-family="sans-serif">＋</text></svg>`;
}

// 뒤집 전용 동굴 띠: 앞 햄스터처럼 얼굴 클로즈업 (2026-12-26 오너 지시
// "뒤에 애들도 앞에 애들처럼 귀엽게 클로즈업"). 겹침으로 위쪽만 보여도
// 귀·눈이 크게 읽히게 얼굴을 띠 가득 키우고, 색은 링+기호 배지로 구분.
function behindBurrowSVG(color,symbol){
  const c=COLORS[color],clipId="behindClip"+color;
  return `<svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMin slice" aria-hidden="true">`
    +faceCloseup(color,clipId)
    +faceSymbolBadge(color,symbol,22)+`</svg>`;
}
function behindMysterySVG(){
  return `<svg viewBox="0 0 100 44" preserveAspectRatio="xMidYMin slice" aria-hidden="true">`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="#2e1c10"/>`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="none" stroke="#b9c0cc" stroke-width="6"/>`
    +`<text x="50" y="34" text-anchor="middle" font-size="22" font-weight="900" fill="#fff" font-family="sans-serif">?</text></svg>`;
}
function mysteryBurrowSVG(){
  return `<svg viewBox="0 0 100 88" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`
    +`<ellipse cx="50" cy="58" rx="46" ry="25" fill="#8d8578"/>`
    +`<ellipse cx="50" cy="53" rx="34" ry="24" fill="#2e1c10"/>`
    +`<ellipse cx="50" cy="53" rx="34" ry="24" fill="none" stroke="#b9c0cc" stroke-width="4.5"/>`
    +`<text x="50" y="66" text-anchor="middle" font-size="34" font-weight="900" fill="#fff" font-family="sans-serif">?</text></svg>`;
}
const RUNNER_PX_PER_SEC=450; // v3.1 초반 수준으로 상향 (빈 볼 430~470). 2배속 아이템은 그대로 2배
function gridPos(gx,gy){
  const r=rectCache||measureRects();
  // 판 바깥 경로는 화면 밖으로 나가지 않게 판 가장자리에 붙인다
  const x=gx<0?r.cx+3:gx>=W?r.cx+r.cw-3:r.cx+(gx+0.5)*r.cw/W;
  const y=gy<0?r.cy+3:r.cy+(gy+0.5)*r.ch/H;
  return {x,y};
}
function polyline(points){
  const cum=[0];let len=0;
  for(let i=1;i<points.length;i++){
    len+=Math.hypot(points[i].x-points[i-1].x,points[i].y-points[i-1].y);
    cum.push(len);
  }
  return {points,cum,len:Math.max(len,1)};
}
function posAt(line,dist){
  // v3.3: 같은 칸의 다음 겹을 집으면 경로가 한 점뿐이라 points[1]이 없다.
  // 닷찌 v3.2 검수 재현(7판 첫 픽업 후 매 프레임 TypeError) 수정 — 제자리 좌표 반환.
  if(line.points.length<2){
    const p=line.points[0]||{x:0,y:0};
    return {x:p.x,y:p.y,dx:0,dy:0};
  }
  const d=Math.max(0,Math.min(line.len,dist));
  let i=1;while(i<line.cum.length-1&&line.cum[i]<d)i++;
  const segLen=line.cum[i]-line.cum[i-1]||1;
  const f=(d-line.cum[i-1])/segLen;
  const a=line.points[i-1],b=line.points[i];
  return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,dx:b.x-a.x,dy:b.y-a.y};
}
function makeRunner(slotId,color,target,phase,t,path,cap,load,facing,special){
  const el=document.createElement("div");el.className="runner"+(special?" specialMochi":"");
  cap=cap||10; load=load||0;
  facing=facing<0?-1:1;
  el.innerHTML=special?specialHamSVG(color,cap,load,(phase==="back"||phase==="wait")&&load>0,facing)
    :hamSVG(color,cap,load,(phase==="back"||phase==="wait")&&load>0,facing);
  const sc=HP2.cheekScale(cap,load)*(special?SPECIAL_MOCHI_SCALE:1);
  el.style.width=(62*sc)+"px";el.style.height=(45*sc)+"px";
  el.style.margin=(-22*sc)+"px 0 0 "+(-31*sc)+"px";
  el.querySelector("svg").style.width=(62*sc)+"px";
  el.querySelector("svg").style.height=(45*sc)+"px";
  $("fx").appendChild(el);
  const gridPath=path||HP2.findPath(g.board,target,g.mode);
  const hole=holePos(), targetPos=arenaPos(target);
  const goPoints=gridPath?[hole,...gridPath.map(p=>gridPos(p.x,p.y))]:[hole,targetPos];
  const goLine=polyline(goPoints);
  const backLine=polyline([...goPoints].reverse());
  const line=phase==="back"?backLine:goLine;
  return {el,slotId,color,target,phase:phase||"go",path:gridPath,cap,load,facing,special:!!special,
    goLine,backLine,line,len:line.len,dist:(t||0)*line.len,
    from:hole,to:targetPos,trail:0};
}
function refreshRunnerSVG(r){
  const front=((r.phase==="back"||r.phase==="wait")&&r.load>0)||(r.frontUntil&&Date.now()<r.frontUntil);
  r.el.innerHTML=r.special?specialHamSVG(r.color,r.cap,r.load,front,r.facing||1)
    :hamSVG(r.color,r.cap,r.load,front,r.facing||1); // 귀환 내내 볼빵빵 정면샷
  const sc=HP2.cheekScale(r.cap,r.load)*(r.special?SPECIAL_MOCHI_SCALE:1);
  r.el.style.width=(62*sc)+"px";r.el.style.height=(45*sc)+"px";
  r.el.style.margin=(-22*sc)+"px 0 0 "+(-31*sc)+"px";
  const svg=r.el.querySelector("svg");
  svg.style.width=(62*sc)+"px";svg.style.height=(45*sc)+"px";
}
// 요청 수 0인데 왕복 햄스터도 없는 대기칸은 자동 해제 (영구 점유 방지 가드)
function releaseStuckSlots(){
  g.slots=g.slots.map(box=>
    box&&box.left<=0&&!runners.some(r=>r.slotId===box.id)?null:box);
}
function restore(s){
  const o=JSON.parse(s);g.board=o.board;if(o.layers)g.layers=o.layers;g.cols=o.cols;g.slots=o.slots;if(o.obstacles)g.obstacles=o.obstacles;if(o.items)items=o.items;pairDone=o.pairDone||{};pickMode=false;footprints=[];
  particles=[];$("fx").innerHTML="";
  runners=(o.runners||[]).map(r=>makeRunner(r.slotId,r.color,r.target,r.phase,r.t,r.path,r.cap,r.load,r.facing,r.special));
  reserved=new Set(o.reserved||runners.filter(r=>r.phase==="go").map(r=>r.target));
  releaseStuckSlots();resetFxState();
}

function cellW(){return canvas.width/W;}
function cellH(){return canvas.height/H;}
function cellSize(){return Math.min(cellW(),cellH());}
function resize(){
  // 보드를 화면 폭 가득, 세로로 길게 채운다. 그림은 이 비율로 크롭해
  // 표시하므로 픽셀이 크게 보인다 (로직 판 W×H와 셀 매핑은 불변).
  const bw=$("boardWrap"),bcs=getComputedStyle(bw);
  const wAvail=bw.clientWidth-parseFloat(bcs.paddingLeft)-parseFloat(bcs.paddingRight);
  const hAvail=bw.clientHeight-parseFloat(bcs.paddingTop)-parseFloat(bcs.paddingBottom);
  const w=Math.max(120,wAvail),dpr=Math.min(2,window.devicePixelRatio||1);
  const h=Math.max(w*H/W,Math.min(hAvail>40?hAvail:w*H/W,w*1.3));
  canvas.width=w*dpr;canvas.height=h*dpr;
  canvas.style.width=w+"px";canvas.style.height=h+"px";
  rectCache=null;
}
// v5.2 스티치 질감: 칸 하나를 2x2 작은 스티치로 나눠 잘은 픽셀 느낌을 내고,
// 세로 그라데이션 음영(위 밝게/아래 진하게)으로 하늘 같은 깊이를 만든다.
// 색 판정(로직)은 그대로라 검증된 판이 깨지지 않는다.
const shadeCache={};
function shade(hex,f){
  const k=hex+"|"+f.toFixed(2);
  if(shadeCache[k])return shadeCache[k];
  const n=parseInt(hex.slice(1),16);
  const ch=v=>Math.max(0,Math.min(255,Math.round(f<1?v*f:v+(255-v)*(f-1))));
  return shadeCache[k]=`rgb(${ch(n>>16&255)},${ch(n>>8&255)},${ch(n&255)})`;
}
function drawBlockCell(x,y,c,lay){
  // v5.2 표시 레이어 (로직 색 불변): 로직 1칸을 3x3 서브칸으로 나눠
  // 같은 색상 계열 안에서만 명암을 입힌다 — 세로 그라데이션 + 경계 베벨
  // (위/왼쪽 경계는 밝게, 아래/오른쪽 경계는 어둡게) + 미세 디더링.
  // 음영은 shade()의 RGB 배율이라 색상(hue)이 바뀌지 않아 먹는 색과 혼동되지 않는다.
  const cw=cellW(),ch=cellH(),base=COLORS[c];
  const grad=1.16-0.34*(H>1?y/(H-1):0); // 위 밝게 -> 아래 진하게 (하늘 그라데이션 체감)
  const nb=(dx,dy)=>{const nx=x+dx,ny=y+dy;return (nx<0||ny<0||nx>=W||ny>=H)?null:g.board[ny*W+nx];};
  const edgeT=nb(0,-1)!==c, edgeB=nb(0,1)!==c, edgeL=nb(-1,0)!==c, edgeR=nb(1,0)!==c;
  const subx=cw/3,suby=ch/3;
  for(let sy=0;sy<3;sy++)for(let sx=0;sx<3;sx++){
    let f=grad*(1+ (1-sy)*0.045 + (1-sx)*0.02);       // 칸 안에서도 위/왼쪽이 밝은 입체감
    if(sy===0&&edgeT)f*=1.13; if(sy===2&&edgeB)f*=0.86; // 경계 베벨
    if(sx===0&&edgeL)f*=1.07; if(sx===2&&edgeR)f*=0.93;
    if(((x*3+sx)+(y*3+sy))%2===0)f*=1.025; else f*=0.985; // 디더링 (스티치 결)
    ctx.fillStyle=shade(base,f);
    const px=(x*3+sx)*subx,py=(y*3+sy)*suby,p=Math.max(0.25,Math.min(subx,suby)*0.05);
    ctx.beginPath();ctx.roundRect(px+p,py+p,subx-2*p,suby-2*p,Math.min(subx,suby)*0.3);ctx.fill();
  }
  // 스티치 하이라이트 점 (칸 왼쪽 위)
  ctx.fillStyle="rgba(255,255,255,.30)";
  ctx.beginPath();ctx.arc(x*cw+cw*0.3,y*ch+ch*0.26,Math.max(0.5,cw*0.09),0,7);ctx.fill();
}
// 색이 다른 이웃과의 경계에만 외곽선을 그어 주인공/영역이 또렷하게 갈린다.
// 같은 색끼리는 선이 없어 영역이 부드럽게 이어진다.
function drawColorEdges(){
  const cs=cellSize(),cw=cellW(),ch=cellH();
  ctx.strokeStyle="rgba(43,28,18,.30)";ctx.lineWidth=Math.max(0.8,cs*0.06);ctx.lineCap="round";
  ctx.beginPath();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=g.board[y*W+x];if(!c)continue;
    const hidden=i=>g.obstacles&&(g.obstacles[i]==="q"||typeof g.obstacles[i]==="number");
    if(hidden(y*W+x))continue;
    if(x+1<W&&g.board[y*W+x+1]!==c&&!hidden(y*W+x+1)){ctx.moveTo((x+1)*cw,y*ch);ctx.lineTo((x+1)*cw,(y+1)*ch);}
    if(y+1<H&&g.board[(y+1)*W+x]!==c&&!hidden((y+1)*W+x)){ctx.moveTo(x*cw,(y+1)*ch);ctx.lineTo((x+1)*cw,(y+1)*ch);}
  }
  ctx.stroke();
}
// 픽셀 식별 보조: 장면 판에서 로직 색이 다른 경계에만 아주 옅은 흰 선.
// 옛 진한 갈색 외곽선(그림을 미로처럼 쪼갬)으로 돌아가지 않는 수준으로만.
// ?edges=0 으로 끄고 전/후 비교할 수 있다. 기본값은 켬 — 픽셀 색을
// 정확히 알아보기 어렵다는 실기기 피드백(2026-12-23) 대응.
const SHOW_CELL_EDGES=typeof location==="undefined"||!/[?&]edges=0/.test(location.search);
function drawSceneCellEdges(){
  if(!SHOW_CELL_EDGES)return;
  const cw=cellW(),ch=cellH();
  ctx.strokeStyle="rgba(255,255,255,.16)";ctx.lineWidth=1;ctx.lineCap="round"; // 구분선 약하게 복원 (2026-12-26 오너: 구분선 자꾸 보임)
  ctx.beginPath();
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=g.board[y*W+x];if(!c)continue;
    const hidden=i=>g.obstacles&&(g.obstacles[i]==="q"||typeof g.obstacles[i]==="number");
    if(hidden(y*W+x))continue;
    if(x+1<W&&g.board[y*W+x+1]!==c&&!hidden(y*W+x+1)){ctx.moveTo((x+1)*cw,y*ch);ctx.lineTo((x+1)*cw,(y+1)*ch);}
    if(y+1<H&&g.board[(y+1)*W+x]!==c&&!hidden((y+1)*W+x)){ctx.moveTo(x*cw,(y+1)*ch);ctx.lineTo((x+1)*cw,(y+1)*ch);}
  }
  ctx.stroke();
}
// 장애물 칸 그리기: 얼음=원래 색 위에 옅은 막+눈꽃, 잠금=작은 자물쇠, 단계 잠금=색 옅어짐+균열 (숫자 표시 없음)
function drawObstacleCell(x,y){
  const cs=cellSize(),cw=cellW(),ch=cellH(),o=g.obstacles?g.obstacles[y*W+x]:null;
  if(!o)return false;
  const cx=(x+0.5)*cw,cy=(y+0.5)*ch,m=Math.min(cw,ch);
  const tile=(fill,stroke)=>{ctx.fillStyle=fill;ctx.beginPath();ctx.roundRect(x*cw+cw*0.06,y*ch+ch*0.06,cw*0.88,ch*0.88,cs*0.20);ctx.fill();ctx.strokeStyle=stroke;ctx.lineWidth=Math.max(1,cs*0.07);ctx.stroke();};
  if(o==="ice"){
    if(!g.display)drawBlockCell(x,y,g.board[y*W+x],1);
    tile("rgba(186,230,253,.34)","rgba(224,242,254,.55)");
    ctx.strokeStyle="rgba(255,255,255,.95)";ctx.lineWidth=Math.max(1,cs*0.07);ctx.lineCap="round";
    const r=m*0.24;ctx.beginPath();
    for(let k=0;k<3;k++){const a=k*Math.PI/3+Math.PI/6;ctx.moveTo(cx-Math.cos(a)*r,cy-Math.sin(a)*r);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}
    ctx.stroke();return true;
  }
  if(o==="q"){ ctx.fillStyle="rgba(5,5,12,.97)";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5); return true; } // 구역 전체 블랙, 자물쇠는 drawLockRegions가 대형으로 1개만
  // 단계 잠금: 숫자 대신 색이 옅어지고 자물쇠가 작아지며 균열이 늘어남 (5=단단함 → 1=곧 열림)
  const stage=Math.max(1,Math.min(5,o)), t=(stage-1)/4; // 1..0
  // 잠금 구역 전부 블랙(칸 경계 없이 한 덩어리), 풀릴수록 옅어짐.
  // 칸마다 픽셀 자물쇠/균열은 그리지 않는다 (2026-12-26 오너: 잠금 사이즈가 아직도 픽셀 단위).
  ctx.fillStyle=`rgba(5,5,12,${0.97-0.20*(1-t)})`;ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
  return true;
}
// 잠긴 구역(연결된 q/단계 잠금 칸)마다 대형 자물쇠 1개만 구역 가운데에 그린다.
// 칸마다 픽셀 단위 자물쇠를 찍지 않는다 (2026-12-26 오너 피드백).
// 단계가 풀릴수록(최소 stage가 낮을수록) 자물쇠가 옅어져 곧 열린다는 신호를 유지한다.
function drawLockRegions(){
  if(!g||!g.obstacles)return;
  const cw=cellW(),ch=cellH(),cs=cellSize(),seen=new Set();
  const isLock=i=>g.board[i]&&(g.obstacles[i]==="q"||typeof g.obstacles[i]==="number");
  for(let i=0;i<W*H;i++){
    if(seen.has(i)||!isLock(i))continue;
    const stack=[i],cells=[];seen.add(i);
    let minX=W,maxX=0,minY=H,maxY=0,minStage=5;
    while(stack.length){
      const j=stack.pop(),x=j%W,y=(j/W)|0;cells.push(j);
      if(x<minX)minX=x;if(x>maxX)maxX=x;if(y<minY)minY=y;if(y>maxY)maxY=y;
      const o=g.obstacles[j];if(typeof o==="number")minStage=Math.min(minStage,o);
      for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
        const nx=x+dx,ny=y+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;
        const k=ny*W+nx;if(!seen.has(k)&&isLock(k)){seen.add(k);stack.push(k);}
      }
    }
    const bw=(maxX-minX+1)*cw,bh=(maxY-minY+1)*ch;
    // 중심은 외접 사각형이 아니라 실제 잠금 칸 중 무게중심에 가장 가까운 칸
    // (ㄷ자·고리형 구역에서 자물쇠가 구역 밖에 앉지 않게, Codex 검수 반영)
    let gx=0,gy=0;cells.forEach(j=>{gx+=j%W;gy+=(j/W)|0;});gx/=cells.length;gy/=cells.length;
    let best=cells[0],bd=1e9;cells.forEach(j=>{const dx=(j%W)-gx,dy=((j/W)|0)-gy,d=dx*dx+dy*dy;if(d<bd){bd=d;best=j;}});
    const cx=Math.max(cs*1.6,Math.min(canvas.width-cs*1.6,((best%W)+0.5)*cw));
    const cy=Math.max(cs*1.6,Math.min(canvas.height-cs*1.6,(((best/W)|0)+0.5)*ch));
    // 대형: 구역 짧은 변의 62%, 최소 셀 3개, 최대 셀 7개 크기 (픽셀 단위 금지)
    const w=Math.max(cs*3,Math.min(cs*7,Math.min(bw,bh)*0.62)),h=w*0.82;
    const alpha=0.72+0.28*((minStage-1)/4); // 곧 열릴수록 옅게
    ctx.save();ctx.globalAlpha=alpha;ctx.lineCap="round";
    ctx.shadowColor="rgba(0,0,0,.65)";ctx.shadowBlur=w*0.12;ctx.shadowOffsetY=w*0.04;
    ctx.strokeStyle="#ffd23f";ctx.lineWidth=w*0.13;
    ctx.beginPath();ctx.arc(cx,cy-h*0.30,w*0.30,Math.PI,0);ctx.stroke(); // 고리
    ctx.fillStyle="#ffd23f";
    ctx.beginPath();ctx.roundRect(cx-w/2,cy-h*0.30,w,h,w*0.14);ctx.fill(); // 몸통
    ctx.shadowBlur=0;ctx.shadowOffsetY=0;
    ctx.fillStyle="rgba(30,41,59,.92)";
    ctx.beginPath();ctx.arc(cx,cy+h*0.02,w*0.11,0,7);ctx.fill(); // 열쇠구멍
    ctx.fillRect(cx-w*0.045,cy+h*0.02,w*0.09,h*0.30);
    ctx.restore();
  }
}
// 장면 표시 레이어: 로직 1칸 = 표시 2x2 서브칸. 먹는 색 판정은 로직 판 그대로.
// 팔레트는 상한을 둔 채도/대비 보정만 한다 (일괄 강한 보정은 원작 색을 뭉갠다 — Codex 검수).
//
// 표시 색/로직 색 불일치 수정 (2026-12-23 실기기 지적: "다른색 픽셀인데 그냥 들고 가넹"):
// 표시 40색을 그대로 그리면 로직 색과 hue가 60도 이상 다른 서브칸이 61판 기준 7%,
// 집 색(고정 COLORS 문자) 기준으로는 20도 이상 다른 서브칸이 48.7%였다.
// 그래서 (1) 서브칸 hue를 로직 색 hue ±25도 안으로 구속하고 명도/채도만 살리며,
// (2) 장면 판에서는 집 색 자체를 로직 팔레트 색으로 맞춘다 (applySceneColors).
// 미리보기 하이라이트만으로는 상시 화면에서 다른 색으로 보이는 픽셀이 그대로 남는다.
const displayPalCache=new WeakMap();
function enhancedPalette(d){
  let p=displayPalCache.get(d);if(p)return p;
  p=d.palette.map(hex=>{
    const n=parseInt(hex.slice(1),16);let r=n>>16&255,gg=n>>8&255,b=n&255;
    const mean=(r+gg+b)/3,SAT=1.5,CON=1.1;
    const f=v=>Math.max(0,Math.min(255,Math.round(128+((mean+(v-mean)*SAT)-128)*CON)));
    return [f(r),f(gg),f(b)];
  });
  displayPalCache.set(d,p);return p;
}
function rgbToHsv(r,g,b){
  r/=255;g/=255;b/=255;
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),df=mx-mn;
  let h=0;
  if(df>0){
    if(mx===r)h=((g-b)/df)%6; else if(mx===g)h=(b-r)/df+2; else h=(r-g)/df+4;
    h*=60; if(h<0)h+=360;
  }
  return [h,mx?df/mx:0,mx];
}
function hsvToRgb(h,s,v){
  const c=v*s,x=c*(1-Math.abs(((h/60)%2)-1)),m=v-c;
  let r=0,g=0,b=0;
  if(h<60){r=c;g=x;}else if(h<120){r=x;g=c;}else if(h<180){g=c;b=x;}
  else if(h<240){g=x;b=c;}else if(h<300){r=x;b=c;}else{r=c;b=x;}
  return [Math.round((r+m)*255),Math.round((g+m)*255),Math.round((b+m)*255)];
}
// 로직 색 계열로 구속한 서브칸 색. (표시 색 idx × 로직 문자) 단위 캐시.
const constrainedCache=new WeakMap();
function constrainedColor(d,letter,dispIdx){
  let cache=constrainedCache.get(d);
  if(!cache){cache={};constrainedCache.set(d,cache);}
  const key=letter+"|"+dispIdx;
  if(cache[key])return cache[key];
  const dc=enhancedPalette(d)[dispIdx];
  const li=d.map?d.map.indexOf(letter):-1;
  if(li<0||!d.lp)return cache[key]=`rgb(${dc[0]},${dc[1]},${dc[2]})`;
  const ref=d.lp[li];
  const [dh,ds,dv]=rgbToHsv(dc[0],dc[1],dc[2]);
  const [rh,rs]=rgbToHsv(ref[0],ref[1],ref[2]);
  let nh,ns;
  if(rs<0.3){ // 크림·검정처럼 채도 낮은 로직 색: hue를 로직 쪽으로 붙이고 채도를 눌러 틴트만 남긴다
    nh=rh; ns=Math.min(ds,rs+0.18);
  }else{
    let diff=((dh-rh+540)%360)-180;
    diff=Math.max(-25,Math.min(25,diff));
    nh=(rh+diff+360)%360;
    ns=Math.max(ds*0.55+rs*0.45,0.55); // 채도 하한 완화 (2026-12-26 오너: 해상도 변한 느낌) — 그림 명암 디테일 복원, 집 색만 진하게 유지
  }
  const [r,g,b]=hsvToRgb(nh,ns,dv);
  return cache[key]=`rgb(${r},${g},${b})`;
}
function drawDisplayCell(x,y){
  // 보드 표시 비율에 맞게 그림을 중앙 크롭하되, 표시 원본(90×70) 픽셀을
  // 전부 그린다. 로직 셀 매핑과 hue 구속(±25도)은 그대로다.
  // 옛 방식은 로직 1칸당 2×2 점 샘플만 찍어, 로직이 45×35인 61~100판은
  // 원본과 같았지만 28×22인 1~6판은 원본 픽셀의 39%만 남아 그림이 뭉개졌다
  // (10판 58%, 30판 88%). 칸에 걸친 원본 픽셀을 겹친 면적만큼 그려 복원한다.
  const cw=cellW(),ch=cellH(),d=g.display,letter=g.board[y*W+x];
  const canvasAspect=canvas.width/canvas.height,dispAspect=d.w/d.h;
  let srcW=d.w,srcH=d.h,ox=0,oy=0;
  if(canvasAspect<dispAspect){srcW=d.h*canvasAspect;ox=(d.w-srcW)/2;}
  else{srcH=d.w/canvasAspect;oy=(d.h-srcH)/2;}
  const sx0=ox+x/W*srcW,sx1=ox+(x+1)/W*srcW,sy0=oy+y/H*srcH,sy1=oy+(y+1)/H*srcH;
  for(let dy=Math.floor(sy0);dy<Math.ceil(sy1);dy++){
    if(dy<0||dy>=d.h)continue;
    const py=y*ch+(Math.max(dy,sy0)-sy0)/(sy1-sy0)*ch;
    const ph=(Math.min(dy+1,sy1)-Math.max(dy,sy0))/(sy1-sy0)*ch;
    for(let dx=Math.floor(sx0);dx<Math.ceil(sx1);dx++){
      if(dx<0||dx>=d.w)continue;
      const px=x*cw+(Math.max(dx,sx0)-sx0)/(sx1-sx0)*cw;
      const pw=(Math.min(dx+1,sx1)-Math.max(dx,sx0))/(sx1-sx0)*cw;
      ctx.fillStyle=constrainedColor(d,letter,d.rows[dy][dx]);
      ctx.fillRect(px,py,pw+0.5,ph+0.5);
    }
  }
}
// 장면 판에서는 집 색을 로직 팔레트 실제 색으로 맞춘다.
// 고정 COLORS 문자로 매핑하면 슬레이트색이 진보라 집이 되는 등 집 색과 그림이 어긋난다.
// 비장면 판으로 돌아가면 원래 색으로 복원한다. 로직(문자 판정)은 불변.
const ORIG_COLORS={...COLORS}, ORIG_NAMES={...NAMES};
function sceneColorName(rgb){
  const [h,s,v]=rgbToHsv(rgb[0],rgb[1],rgb[2]);
  if(v<0.22)return "검정";
  if(s<0.14)return v>0.85?"흰색":"회색";
  if(s<0.32&&v>0.75)return "크림";
  if(h<12||h>=345)return v<0.45?"자주":"빨강";
  if(h<38)return v<0.5?"갈색":"주황";
  if(h<68)return "노랑";
  if(h<95)return "연두";
  if(h<155)return "초록";
  if(h<185)return "청록";
  if(h<205)return "하늘";
  if(h<255)return v<0.45?"남색":"파랑";
  if(h<295)return "보라";
  return "분홍";
}
function applySceneColors(){
  for(const L in ORIG_COLORS){COLORS[L]=ORIG_COLORS[L];NAMES[L]=ORIG_NAMES[L];}
  const d=g&&g.display;
  if(d&&d.lp&&d.map){
    d.map.forEach((letter,i)=>{
      // 파스텔톤 제거 (2026-12-26 오너 피드백: 색 구분이 안 돼 감으로 누름):
      // hue는 그대로 두고 채도를 최소 0.78까지 끌어올리고 명도를 눌러
      // 연보라/연민트/연분홍이 서로 확실히 갈리게 한다. 무채색(흰/검정/회색)만 유지.
      let [r,gg,b]=d.lp[i];
      const [hh,ss,vv]=rgbToHsv(r,gg,b);
      if(ss>=0.14){[r,gg,b]=hsvToRgb(hh,Math.max(ss,0.78),Math.max(0.5,Math.min(0.95,vv)));}
      COLORS[letter]="#"+[r,gg,b].map(v=>v.toString(16).padStart(2,"0")).join("");
      NAMES[letter]=sceneColorName(d.lp[i]); // 상태 문구 색 이름도 실제 색과 맞춘다
    });
  }
}
// 먹을 영역 미리보기: 집을 길게 누르거나 힌트를 쓰면 그 로직 색 칸을 표시한다.
// 지금 닿는 칸은 밝은 테두리+흰 틴트, 아직 못 닿는 칸은 어둡게 눌러 구분한다.
// ?/숫자 숨김 칸은 색을 드러내지 않는다.
function drawPreviewOverlay(){
  if(!previewColors||!previewColors.size||!g)return;
  const cs=cellSize(),cw=cellW(),ch=cellH(),acc=HP2.accessible(g.board,g.mode,g.obstacles);
  // 안내 강화: 미리보기 색이 아닌 영역 전체를 어둡게 눌러, 그 색 영역만
  // 그림에서 또렷이 드러나게 한다. 닿는 칸은 밝게+굵은 노란 테두리,
  // 아직 못 닿는 같은 색 칸은 눌린 채로 구분. ?/숫자 숨김은 드러내지 않음.
  ctx.fillStyle="rgba(12,14,38,.38)";ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const i=y*W+x,c=g.board[i];if(!c||!previewColors.has(c))continue;
    const o=g.obstacles&&g.obstacles[i];
    if(o==="q"||typeof o==="number")continue;
    if(g.display){drawDisplayCell(x,y);if(o)drawObstacleCell(x,y);}
    else if(!drawObstacleCell(x,y))drawBlockCell(x,y,c,g.layers?g.layers[i]:1);
    if(acc.has(i)){
      ctx.fillStyle="rgba(255,210,63,.42)";ctx.fillRect(x*cw,y*ch,cw,ch);
      ctx.strokeStyle="rgba(255,210,63,.98)";ctx.lineWidth=Math.max(1.6,cs*0.18);
      ctx.strokeRect(x*cw+cw*0.05,y*ch+ch*0.05,cw*0.9,ch*0.9);
    }else{
      ctx.fillStyle="rgba(20,16,40,.38)";ctx.fillRect(x*cw,y*ch,cw,ch);
    }
  }
}
function drawBoard(){
  if(!g)return; // v4.7 로딩 중(첫 판 생성 전) resize 방어
  const cs=cellSize(),cw=cellW(),ch=cellH();ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="#ffffff";ctx.fillRect(0,0,canvas.width,canvas.height);
  const openPath=HP2.reachableEmpty(g.board,g.mode);
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const c=g.board[y*W+x];
    if(!c){
      // 열린 길: 블록 팔레트에 없는 연한 시안으로 확실히 구분 (흙길 색 아님).
      // 닫힌(닿지 않는) 빈 칸: 회색으로 구분.
      if(openPath.has(y*W+x)){
        ctx.fillStyle="#efe6d0";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
        ctx.strokeStyle="rgba(160,130,80,.18)";ctx.lineWidth=Math.max(1,cs*0.07);
        ctx.strokeRect(x*cw+cw*0.14,y*ch+ch*0.14,cw*0.72,ch*0.72);
        ctx.fillStyle="rgba(160,130,80,.4)";
        ctx.beginPath();ctx.arc((x+0.5)*cw,(y+0.5)*ch,cs*0.09,0,7);ctx.fill();
      }else{
        ctx.fillStyle="#c3ccd9";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
        ctx.strokeStyle="rgba(90,105,130,.5)";ctx.lineWidth=Math.max(1,cs*0.06);
        ctx.beginPath();ctx.moveTo(x*cw+cw*0.2,y*ch+ch*0.8);ctx.lineTo(x*cw+cw*0.8,y*ch+ch*0.2);ctx.stroke();
      }
      continue;
    }
    if(g.display){drawDisplayCell(x,y);if(g.obstacles&&g.obstacles[y*W+x])drawObstacleCell(x,y);}
    else if(!drawObstacleCell(x,y))drawBlockCell(x,y,c,g.layers?g.layers[y*W+x]:1);
  }
  // 장면 판은 진한 로직 경계 외곽선을 그리지 않는다 — 양자화 경계가 그림을
  // 미로처럼 쪼개 뭔지 알아볼 수 없게 만든다 (2026-12-22 실기기 판정).
  // 대신 색이 다른 경계에만 옅은 흰 선으로 픽셀 식별만 돕는다 (2026-12-23).
  if(g.display)drawSceneCellEdges();else drawColorEdges();
  drawPreviewOverlay();
  drawLockRegions(); // 대형 자물쇠는 항상 맨 위
}
function clearCell(i){
  // 겹이 남았으면 얇아진 블록으로 다시 그리고, 다 사라지면 열린 길(연한 시안)이 된다
  const cs=cellSize(),cw=cellW(),ch=cellH(),x=i%W,y=Math.floor(i/W);
  if(g.board[i]){
    // 겹이 남은 블록: 그 칸만 얇아진 모습으로 다시 그린다 (전체 다시 그리기 방지)
    ctx.fillStyle="#ffffff";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
    if(g.display){drawDisplayCell(x,y);if(g.obstacles&&g.obstacles[i])drawObstacleCell(x,y);}
    else if(!drawObstacleCell(x,y))drawBlockCell(x,y,g.board[i],g.layers?g.layers[i]:1);
    // 겹이 벗겨진 순간 테두리 반짝임 — 그림이 드러나는 느낌
    ctx.strokeStyle="rgba(255,210,63,.95)";ctx.lineWidth=Math.max(1.4,cs*0.1);
    ctx.beginPath();ctx.roundRect(x*cw+cw*0.08,y*ch+ch*0.08,cw*0.84,ch*0.84,cs*0.2);ctx.stroke();
    edgesDirty=true;
    if(previewColors)previewDirty=true;
    return;
  }
  ctx.fillStyle="#efe6d0";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
  ctx.strokeStyle="rgba(160,130,80,.18)";ctx.lineWidth=Math.max(1,cs*0.07);
  ctx.strokeRect(x*cw+cw*0.14,y*ch+ch*0.14,cw*0.72,ch*0.72);
  ctx.fillStyle="rgba(160,130,80,.4)";
  ctx.beginPath();ctx.arc((x+0.5)*cw,(y+0.5)*ch,cs*0.09,0,7);ctx.fill();
  edgesDirty=true;
  if(previewColors){ // 미리보기 어둠막에 밝은 구멍이 뚫리지 않게 그 칸만 다시 눌러 둔다
    ctx.fillStyle="rgba(12,14,38,.38)";ctx.fillRect(x*cw,y*ch,cw+0.5,ch+0.5);
    previewDirty=true;
  }
}
function remaining(){return g.layers?g.layers.reduce((a,n)=>a+n,0):g.board.filter(Boolean).length;}
function slotPickable(box){
  return pickMode&&box&&box.left>0&&!box.pair&&!runners.some(r=>r.slotId===box.id);
}

// v4.1: 짝꿍 두 집을 리본 줄로 직접 연결한다 (열 당김/스크롤에도 따라감).
// 열 영역과 대기칸 영역에 각각 SVG 오버레이를 두고, data-pair가 같은 집끼리 잇는다.
let linkAnimUntil=0;
function drawRibbonLinks(){
  [["slots","slotLinks"],["cols","colLinks"]].forEach(([hostId,svgId])=>{
    const host=$(hostId),svg=$(svgId);if(!host||!svg)return;
    const wrap=host.parentElement,wr=wrap.getBoundingClientRect();
    svg.setAttribute("viewBox",`0 0 ${Math.max(1,wrap.clientWidth)} ${Math.max(1,wrap.clientHeight)}`);
    const groups={};
    host.querySelectorAll("[data-pair]").forEach(el=>{
      (groups[el.dataset.pair]=groups[el.dataset.pair]||[]).push(el);
    });
    let out="";
    Object.values(groups).forEach(els=>{
      if(els.length===1){
        // 짝꿍이 대기열 깊숙이(표시 4칸 뒤) 있어 화면에 없는 경우:
        // "뒤 N번째" 숫자는 힌트처럼 작용하므로(2026-12-26 오너 피드백)
        // 표시하지 않는다. 대신 줄이 위쪽 뒤로 이어져 사라지는 표현과
        // 앞 햄스터의 🎀 리본만으로 짝꿍이 뒤에 있음을 암시한다.
        const el=els[0],r=el.getBoundingClientRect();
        const x=r.left-wr.left+r.width/2,y=r.top-wr.top+Math.min(20,r.height*0.3);
        const d=`M${x.toFixed(1)} ${y.toFixed(1)} Q${(x+30).toFixed(1)} ${(y-38).toFixed(1)} ${(x+10).toFixed(1)} 0`;
        out+=`<path class="linkUnder linkTrailUnder" d="${d}"/><path class="linkLine linkTrail" d="${d}"/>`
          +`<circle class="linkKnot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>`
          +`<text class="linkHeart" x="${x.toFixed(1)}" y="${(y-14).toFixed(1)}">🎀</text>`;
        return;
      }
      if(els.length!==2)return;
      const pts=els.map(el=>{
        const r=el.getBoundingClientRect();
        return {x:r.left-wr.left+r.width/2,y:r.top-wr.top+Math.min(20,r.height*0.3)};
      });
      const [a,b]=pts,dist=Math.hypot(b.x-a.x,b.y-a.y);
      // 같은 열 위아래면 옆으로, 나란하면 위로 볼록하게 — 집 숫자를 가리지 않게
      const vertical=Math.abs(b.x-a.x)<30;
      const cx=(a.x+b.x)/2+(vertical?Math.min(52,26+dist*0.16):0);
      const cy=(a.y+b.y)/2-(vertical?0:Math.min(48,20+dist*0.22));
      const d=`M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      const hx=(a.x+2*cx+b.x)/4,hy=(a.y+2*cy+b.y)/4;
      out+=`<path class="linkUnder" d="${d}"/><path class="linkLine" d="${d}"/>`
        +`<circle class="linkKnot" cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="7"/>`
        +`<circle class="linkKnot" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="7"/>`
        +`<text class="linkHeart" x="${hx.toFixed(1)}" y="${hy.toFixed(1)}">🎀</text>`;
    });
    svg.innerHTML=out;
  });
}
function drawSlots(){
  const occupiedSlots=g.slots.filter(Boolean).length;
  const slotsWrap=$("slotsWrap");
  if(slotsWrap&&slotsWrap.classList){slotsWrap.classList.toggle("pressure",occupiedSlots===4);slotsWrap.classList.toggle("full",occupiedSlots>=5);}
  $("slots").innerHTML=g.slots.map((box,i)=>{
    if(!box)return `<div class="slot empty" aria-label="빈 대기 칸">${emptySlotSVG()}</div>`;
    const slotRunners=runners.filter(r=>r.slotId===box.id);
    const carrying=slotRunners.reduce((a,r)=>a+r.load,0);
    const cheekFull=slotRunners.some(r=>r.load>0&&r.load>=(r.cap||box.cap||10));
    const pick=slotPickable(box);
    return `<button type="button" class="slot${pick?" pickable":""}${box.pair?" ribbon":""}" data-slot="${i}"${box.pair?` data-pair="${box.pair}"`:""} ${pick?"":"disabled"} title="${NAMES[box.c]} 볼주머니 ${box.cap||10}개${box.pair?" 🎀 짝꿍":""}" aria-label="${NAMES[box.c]} 대기 햄스터 남은 ${box.left+carrying}개 볼 용량 ${box.cap||10}${cheekFull?", 볼빵빵":""}${box.pair?", 짝꿍 리본":""}${pick?", 눌러서 집어내기":""}">${slotFaceSVG(box.c,box.left+carrying,SYMBOLS[box.c],box.cap,cheekFull)}${box.pair?'<span class="ribbonBadge" aria-hidden="true">🎀</span>':""}</button>`;
  }).join("");
  document.querySelectorAll(".slot[data-slot]").forEach(btn=>{
    btn.onclick=()=>usePickup(+btn.dataset.slot);
  });
  drawRibbonLinks();
}
function accessibleCounts(){
  const acc=HP2.accessible(g.board,g.mode,g.obstacles),cnt={};
  acc.forEach(i=>{const c=g.board[i];cnt[c]=(cnt[c]||0)+1;});
  return cnt;
}
function drawCols(){
  const cnt=accessibleCounts();
  const slotFree=g.slots.includes(null);
  // 상시 추천 안내: 힌트 정책(chooseHint)이 고르는 집 1채(짝꿍이면 2채)에
  // 👇 추천 표시. 기다려야 하는 상태(wait-*)에서는 추천을 띄우지 않는다.
  const guide=(!paused&&slotFree&&((guideReady()&&Date.now()>=guideCooldownUntil)||tutorialGuide))?HP2.chooseHint(g,cnt,{reserveLast:true}):null;
  const guideCols=new Set();
  if(guide&&guide.col>=0&&(guide.reason==="dispatch"||guide.reason==="open")){
    guideCols.add(guide.col);
    if(guide.box&&guide.box.pair){
      const pc=g.cols.findIndex(c=>c[0]&&c[0].id===guide.box.partner);
      if(pc>=0)guideCols.add(pc);
    }
  }
  // v3.2: 남은 열 수만큼만 칸을 나눠 당겨 붙은 형태로 보인다
  $("cols").style.gridTemplateColumns=`repeat(${Math.max(1,g.cols.length)},1fr)`;
  // 블랙 커튼 (2026-12-26 재설계): 닿지 않는 열은 앞 햄스터 한 마리씩
  // 따로 어둡게 하는 대신, 열 전체(앞+뒤 대기열)를 한 장의 검은 커튼으로
  // 한꺼번에 가린다. 보통 2~3열 = 10마리 이상이 가려져 뒤 순서 정보까지
  // 차단되는 더 어려운 방식. 닿는 열이 되면 커튼이 걷힌다.
  const blackCols=new Set();
  if(benefitOn("black"))g.cols.forEach((col,ci)=>{const f=col[0];if(f&&(cnt[f.c]||0)<=0&&!HP2.isLocked(g,f))blackCols.add(ci);});
  const blackCovered=[...blackCols].reduce((a,ci)=>a+g.cols[ci].length,0);
  $("cols").innerHTML=g.cols.map((col,ci)=>
    `<div class="col${pulledFrom>=0&&ci>=pulledFrom?" pull":""}${blackCols.has(ci)?" blackCurtain":""}">`+col.slice(0,4).map((box,ri)=>{
      if(ri===0){
        const reach=cnt[box.c]||0;
        let ribbonCls="",ribbonBadge="";
        if(box.pair){
          const pcol=g.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
          ribbonCls=" ribbon"+(pcol>ci?" ribbonRight":pcol>=0&&pcol<ci?" ribbonLeft":"");
          // 앞 햄스터에 🎀 리본만 표시해 짝꿍 존재를 암시한다.
          // 깊이 숫자("뒤 N번째")는 힌트가 되므로 적지 않는다.
          ribbonBadge='<span class="ribbonBadge" aria-hidden="true">🎀</span>';
        }
        const locked=HP2.isLocked(g,box);
        const canReach=reach>0&&!locked,isGuide=guideCols.has(ci);
        // 블랙처리(1200개) 전에는 닿음/안 닿음 시각 구분도 주지 않는다 (그 자체가 큰 혜택)
        const reachCls=!benefitOn("black")?"":canReach?" reach":" noReach blackout";
        return `<button class="box${reachCls}${isGuide?(tutorialGuide?" guide tutGuide":" guide"):""}${locked?" lockedHouse":""}${hintedCol===ci||hintedPartnerCol===ci?" hinted":""}${pathGlowUntil[box.id]&&Date.now()<pathGlowUntil[box.id]?" pathGlow":""}${ribbonCls}" data-col="${ci}"${box.pair?` data-pair="${box.pair}"`:""} ${!slotFree||paused?"disabled":""} aria-label="${NAMES[box.c]} 남은 ${box.n}개 볼 용량 ${box.cap||10} 출동${benefitOn("count")?", 지금 먹을 수 있는 것 "+reach+"개":""}${isGuide?", 추천 구멍":""}${locked?", 잠김: 남은 블록 "+box.lockUntil+"개 이하가 되면 열림":""}${box.pair?", 짝꿍 리본으로 함께 출동":""}">${burrowSVG(box.c,box.n,SYMBOLS[box.c],box.cap)}${locked?'<span class="lockBadge">🔒</span>':benefitOn("count")?`<span class="reachBadge">가능 ${reach}개</span>`:""}${ribbonBadge}${hintedCol===ci||hintedPartnerCol===ci?'<span class="hintBadge">💡 여기!</span>':isGuide?(tutorialGuide?'<span class="tutBadge">👆 여기 눌러보세요</span>':'<span class="guideBadge">👇 추천</span>'):""}</button>`;
      }
      if(box.mystery)return `<button class="box behind" disabled aria-hidden="true">${behindMysterySVG()}</button>`;
      return `<button class="box behind${box.pair?" ribbon":""}${box.lockUntil!==undefined?" lockedBehind":""}"${box.pair?` data-pair="${box.pair}"`:""} disabled aria-hidden="true">${behindBurrowSVG(box.c,SYMBOLS[box.c])}<span class="queueNum">${box.n}</span>${box.lockUntil!==undefined?'<span class="lockBadge">🔒</span>':""}${box.pair?'<span class="ribbonBadge">🎀</span>':""}</button>`;
    }).join("")+(blackCols.has(ci)?`<div class="curtain" aria-hidden="true"><span>⬛<br>닿지 않음</span></div>`:"")+"</div>"
  ).join("");
  if(blackCols.size&&blackCovered>=10){/* 커튼이 10마리 이상 가리는 상태 — 상태 문구는 출동 차단 시 안내 */}
  document.querySelectorAll(".box[data-col]").forEach(btn=>{
    btn.onclick=e=>{const c=+btn.dataset.col;
      // 길게누른 그 손가락의 click만 억제한다 (같은 열 다른 손가락 click은 정상 출동)
      const keys=e&&e.pointerId!==undefined?[c+":"+e.pointerId]
        :[...suppressClickCols.keys()].filter(k=>k.startsWith(c+":"));
      for(const k of keys){const rel=suppressClickCols.get(k);
        if(rel!==undefined){suppressClickCols.delete(k);
          if(rel===0||performance.now()-rel<700)return;}}
      dispatch(c);};
    btn.onpointerdown=e=>{
      const pid=e.pointerId??"mouse",seq=++pointerSeq,col=+btn.dataset.col;
      pointerIsDown=true;
      const prev=activePointers.get(pid);if(prev&&prev.timer)clearTimeout(prev.timer);
      const entry={seq,col,timer:null};activePointers.set(pid,entry);
      entry.timer=setTimeout(()=>{
        // 같은 눌림이 이어질 때만 켠다. 짧게 눌러 출동한 뒤 다른 곳을 누르면
        // pointerIsDown만으로는 옛 타이머가 운반 중에 미리보기를 켜 버린다.
        const cur=activePointers.get(pid);
        if(!cur||cur.seq!==seq)return; // 이 손가락이 아직 같은 눌림으로 닿아 있을 때만
        const col0=g.cols[+btn.dataset.col],box0=col0&&col0[0];if(!box0)return;
        if(!benefitOn("preview")){armClickSuppress(col,pid);SoundFX.play("denied");
          setStatus(`👀 미리보기는 연속 귀환 ${tierAt(STREAK_TIERS.find(t=>t.key==="preview"))}개부터 열려요 (지금 ${streakBlocks}개)`,true);return;}
        armClickSuppress(col,pid);
        const box=box0;
        const colors=new Set([box.c]);
        if(box.pair){const p=g.cols.find(c=>c[0]&&c[0].id===box.partner);if(p)colors.add(p[0].c);}
        showPreview(colors,true,4000,pid);
        {const cc=accessibleCounts();let rn=0;previewColors.forEach(c=>rn+=cc[c]||0);setStatus(`👀 노란 테두리 = 지금 먹을 수 있는 칸 ${rn}개예요`,true);}
      },220);
    };
    const endHold=e=>{const pid=e.pointerId??"mouse",entry=activePointers.get(pid);
      if(entry&&entry.col===+btn.dataset.col){if(entry.timer)clearTimeout(entry.timer);
        releaseClickSuppress(entry.col,pid);
        activePointers.delete(pid);pointerIsDown=activePointers.size>0;}
      if(previewHold&&previewOwnerId===pid)clearPreview();};
    btn.onpointerup=endHold;btn.onpointercancel=endHold;
    // pointerleave는 손가락이 버튼 밖으로 미끄러진 것뿐이라 세션을 끝내지 않는다
    // (window pointerup/cancel이 해당 포인터만 정리한다).
  });
  if(pulledFrom>=0)linkAnimUntil=performance.now()+460; // 열 당김 애니메이션 동안 연결선이 따라가게
  pulledFrom=-1;
  drawRibbonLinks();
}
let progressPrevPct=0,progressFlashTimer=null,progressDirty=false,lastProgressDraw=0;
function drawProgress(){
  const total=g&&g.total?g.total:0,rem=total?remaining():0,taken=Math.max(0,total-rem);
  const pct=total?Math.round(100*taken/total):0;
  const bar=$("progressBar"),wrap=$("progress"),txt=$("progressText");
  if(!bar||!wrap||!txt)return;
  bar.style.width=pct+"%";
  // 차오를수록 색 변화: 주황 → 노랑 → 연두 → 초록 → (100% 금색 반짝임)
  bar.style.background=pct>=100?"":pct>=75?"linear-gradient(90deg,#2ecc71,#1f9d55)":pct>=50?"linear-gradient(90deg,#a3d653,#5cb85c)":pct>=25?"linear-gradient(90deg,#ffd23f,#ffb84d)":"linear-gradient(90deg,#ff9d2e,#ffb84d)";
  wrap.classList.toggle("full",pct>=100&&total>0);
  txt.textContent=`가져온 ${taken.toLocaleString()}/${total.toLocaleString()} · ${pct}% · 남은 ${rem.toLocaleString()}개`;
  wrap.setAttribute("aria-valuenow",pct);
  wrap.setAttribute("aria-valuetext",`진행도 ${pct}%, 가져온 블록 ${taken}개, 남은 블록 ${rem}개`);
  // 25/50/75/100% 도달 연출: 바 반짝임 (되돌리기로 내려갈 때는 안 켜짐)
  if(taken===0)progressPrevPct=0; // 새 판 시작: 이전 판 100%에서 이어받지 않음
  const crossed=[25,50,75,100].some(m=>progressPrevPct<m&&pct>=m);
  if(crossed&&total>0){wrap.classList.remove("flash");void wrap.offsetWidth;wrap.classList.add("flash");
    if(progressFlashTimer)clearTimeout(progressFlashTimer);
    progressFlashTimer=setTimeout(()=>wrap.classList.remove("flash"),750);}
  progressPrevPct=pct;
}
function drawAll(){
  drawBoard();drawSlots();drawCols();
  $("levelLabel").textContent=dailyDate?`📅 ${dailyDate.slice(5)}`:`Level ${level+1}`;
  $("remainLabel").textContent="남은 블록 "+remaining(); // 숨김 유지(호환용), 표시는 진행도 바가 담당
  drawProgress();
  drawItems();
}
function drawItems(){
  $("hintCount").textContent=items.hint;
  $("hintBtn").disabled=false;
  $("undoCount").textContent=history.length;
  $("undoBtn").disabled=!history.length||runners.some(r=>r.phase!=="wait"); // 전부 기다리는 중이면 되돌리기 허용 (막힘 복구)
  $("speedState").textContent=speed===2?"ON":"OFF";
  $("speedBtn").classList.toggle("active",speed===2);
  $("pickupCount").textContent=items.pickup;
  $("pickupBtn").disabled=paused||items.pickup<=0;
  $("pickupBtn").classList.toggle("active",pickMode);
  $("shuffleCount").textContent=items.shuffle;
  $("shuffleBtn").disabled=paused||items.shuffle<=0||runners.length>0;
  for(const id of ["undoBtn","pickupBtn","specialBtn"]){
    const btn=$(id);if(!btn||!btn.classList)continue;
    const coach=recoveryCoachIds.has(id)&&!btn.disabled;
    btn.classList.toggle("coach",coach);
    if(btn.dataset)btn.dataset.coach=coach?"1":"";
  }
  const sb=$("specialBtn");
  if(sb){
    const ic=$("specialIcon");
    if(ic&&!ic.dataset.done){ic.dataset.done="1";ic.innerHTML=mochiFaceSVG();}
    $("specialCount").textContent=specialMochiUnlimited()?"∞":(save.specialMochi||0);
    sb.disabled=paused||specialBusy;
    sb.classList.toggle("recommend",!!(specialRecommend&&specialMochiAvailable()));
    sb.setAttribute("aria-label",specialMochiUnlimited()?"특별 모찌 마스터 모드 무제한. 뒤 카드 한 장이 랜덤으로 삭제되고 랜덤 색 먹이를 가져와요":`특별 모찌 보유 ${save.specialMochi||0}마리. 뒤 카드 한 장이 랜덤으로 삭제되고 랜덤 색 먹이를 가져와요`);
  }
}
function measureRects(){
  const arena=$("arena").getBoundingClientRect(),cv=canvas.getBoundingClientRect(),hole=$("hole").getBoundingClientRect();
  rectCache={ax:arena.left,ay:arena.top,cx:cv.left-arena.left,cy:cv.top-arena.top,cw:cv.width,ch:cv.height,
    hx:hole.left-arena.left+hole.width/2,hy:hole.top-arena.top+hole.height/2};
  return rectCache;
}
function arenaPos(cellIdx){
  const r=rectCache||measureRects(),x=cellIdx%W,y=Math.floor(cellIdx/W);
  return {x:r.cx+(x+0.5)*r.cw/W,y:r.cy+(y+0.5)*r.ch/H};
}
function holePos(){
  const r=rectCache||measureRects();
  return {x:r.hx,y:r.hy};
}
// 대기(wait) 햄스터 주차 위치: 보드 아래 구멍 줄 좌우 대기 띠.
// 그림 위에 서서 배경을 가리지 않는다 (2026-12-23 실기기 피드백).
function parkPos(r){
  const rc=rectCache||measureRects();
  const waiters=runners.filter(x=>x.phase==="wait");
  const idx=Math.max(0,waiters.indexOf(r));
  const offs=[-0.36,-0.22,-0.11,0.11,0.22,0.36];
  return {x:rc.hx+offs[idx%offs.length]*rc.cw,y:rc.hy};
}
function burst(x,y,color,n){
  for(let i=0;i<n&&particles.length<90;i++){
    const el=document.createElement("div");el.className="particle";
    el.style.background=color;el.style.left=x+"px";el.style.top=y+"px";
    $("fx").appendChild(el);
    particles.push({el,x,y,vx:(Math.random()-0.5)*160,vy:-40-Math.random()*110,life:0.55});
  }
}
// 특별모찌 앰비언트 라이트 라인 (2026-12-27 오너 지시: 도트 말고 라인,
// 지나간 길 따라 색이 변하며 남는 웰컴 라이트 느낌). 구간마다 이어 붙인
// 빛줄기가 색상(hue)을 바꿔가며 2초 남았다 서서히 꺼진다.
function rainbowTrail(x,y,dx,dy,r){
  const px=x,py=y+18; // 발밑 라인
  if(r.trailX===undefined||Math.hypot(px-r.trailX,py-r.trailY)>60){
    r.trailX=px;r.trailY=py;return; // 시작/순간이동 지점에서는 선을 긋지 않는다
  }
  const segLen=Math.hypot(px-r.trailX,py-r.trailY);
  if(segLen<3)return;
  if(particles.length>=110){r.trailX=px;r.trailY=py;return;}
  r.rainbowHue=((r.rainbowHue||0)+6)%360;
  const h=r.rainbowHue,ang=Math.atan2(py-r.trailY,px-r.trailX);
  const el=document.createElement("div");el.className="ambientLine";
  el.style.left=r.trailX+"px";el.style.top=r.trailY+"px";
  el.style.width=(segLen+6)+"px";
  el.style.transform=`rotate(${ang}rad)`;
  // 흰 코어(명도 84%)+screen 블렌딩은 구간이 겹치며 색이 날아가 흰 줄로 보였다
  // (2026-12-27 오너 피드백). 코어까지 채도 높은 무지개색으로, 블렌딩 없이 남긴다.
  el.style.background=
    `linear-gradient(180deg,transparent 0%,hsla(${h},100%,55%,.55) 25%,hsl(${(h+25)%360} 100% 52%) 50%,hsla(${(h+50)%360},100%,55%,.55) 75%,transparent 100%)`;
  el.style.boxShadow=`0 0 12px 2px hsla(${h},100%,55%,.45)`;
  $("fx").appendChild(el);
  particles.push({el,x:r.trailX,y:r.trailY,vx:0,vy:0,life:2,grav:0,fade:2,line:true});
  r.trailX=px;r.trailY=py;
}
function popRing(x,y,color){
  if(particles.length>85)return;
  const el=document.createElement("div");el.className="ring";
  el.style.left=x+"px";el.style.top=y+"px";el.style.borderColor=color;
  $("fx").appendChild(el);setTimeout(()=>el.remove(),400);
}
function floatNum(x,y,text){
  if(particles.length>85)return;
  const el=document.createElement("div");el.className="floatNum";el.textContent=text;
  el.style.left=x+"px";el.style.top=y+"px";$("fx").appendChild(el);
  setTimeout(()=>el.remove(),820);
}
function resetFxState(){
  pathGlowUntil={};pendingPathColors=[];lastPathBanner=0;pathGuideGen++;
  if(pathQueueTimer){clearTimeout(pathQueueTimer);pathQueueTimer=null;}
  prevAccColors=new Set(Object.keys(accessibleCounts()));
  lastMilestone=g&&g.total?Math.floor(100*(1-remaining()/g.total)/25):0;
  const cb=$("combo");if(cb)cb.classList.remove("show");
}
function countPlayOnce(){if(!playCounted){playCounted=true;save=HP2.bumpStat(save,"plays",1);persist();}}
function slotPressureText(){
  const occupied=g.slots.filter(Boolean).length;
  if(occupied===4)return " ⚠️ 대기칸 1개만 남았어요. 다음은 닿는 색만 보내세요.";
  if(occupied>=5)return " ⚠️ 대기칸이 가득 찼어요. 귀환을 기다리세요.";
  return "";
}
function dispatch(col){
  if(paused||!g.cols[col].length)return;
  const box=g.cols[col][0];
  const guideWasOn=bonusMode&&guideReady()&&Date.now()>=guideCooldownUntil; // 👇 떠 있는 상태의 출동이면 재장전 시작
  if(HP2.isLocked(g,box)){SoundFX.play("denied");setStatus(`🔒 잠긴 집이에요. 남은 블록이 ${box.lockUntil}개 이하가 되면 열려요 (지금 ${remaining()}개)`);return;}
  { // 연속 귀환 보너스: 블랙처리 해금 시 닿지 않는 구멍 클릭 차단, 해금 전 잘못 보내면 연속 끊김
    const cnt0=accessibleCounts();
    const boxes=[box];
    if(box.pair){const pc=g.cols.findIndex(c=>c[0]&&c[0].id===box.partner);if(pc>=0)boxes.push(g.cols[pc][0]);}
    const wrong=boxes.some(b=>(cnt0[b.c]||0)<=0);
    if(wrong&&benefitOn("black")){SoundFX.play("denied");
      setStatus("⬛ 지금 닿지 않는 구멍이에요. 블랙처리로 막아뒀어요",true);return;}
    if(wrong)breakStreak("닿지 않는 구멍을 보냄");
  }
  if(box.pair){
    const pcol=g.cols.findIndex(c=>c[0]&&c[0].id===box.partner);
    if(pcol<0){SoundFX.play("denied");setStatus("🎀 짝꿍이 아직 맨 앞에 없어요. 짝꿍 열 앞 집부터 보내세요");return;}
    if(g.slots.filter(x=>!x).length<2){SoundFX.play("denied");setStatus("🎀 짝꿍은 대기칸 2개가 필요해요!");return;}
    history.push(snapshot());if(history.length>60)history.shift();
    const partner=g.cols[pcol].shift();g.cols[col].shift();
    const s1=g.slots.indexOf(null);g.slots[s1]={...box,left:box.n,col};
    const s2=g.slots.indexOf(null);g.slots[s2]={...partner,left:partner.n,col:pcol};
    pulledFrom=-1;
    [Math.max(col,pcol),Math.min(col,pcol)].forEach(c=>{if(HP2.collapseCol(g,c))pulledFrom=c;});
    hintedCol=-1;hintedPartnerCol=-1;hintStatusUntil=0;pickMode=false;rectCache=null;clearPreview();
    tutorialGuide=false;dismissTutorial();countPlayOnce();guideCooldownUntil=Date.now()+GUIDE_COOLDOWN_MS;if(guideWasOn&&streakBlocks>=tierAt(STREAK_TIERS[0]))guideNextStreak=streakBlocks+GUIDE_REARM_BLOCKS;SoundFX.play("dispatch");setStatus(`🎀 짝꿍 출동! ${NAMES[box.c]} 볼주머니 ${box.cap}개 + ${NAMES[partner.c]} 볼주머니 ${partner.cap}개${slotPressureText()}`);
    drawAll();finishCheck();
    const slotEls=$("slots").children;
    [s1,s2].forEach(s=>{if(slotEls[s])slotEls[s].classList.add("pop");});
    finishCheck(); // 귀환이 없어도 출동 직후 막힘을 판정한다
    checkPathOpened(); // 새 맨 앞 집이 출동 가능해졌으면 길 안내 재평가
    return;
  }
  if(!g.slots.includes(null)){SoundFX.play("denied");return;}
  history.push(snapshot());if(history.length>60)history.shift();
  g.cols[col].shift();
  const slot=g.slots.indexOf(null);
  g.slots[slot]={...box,left:box.n,col};
  pulledFrom=HP2.collapseCol(g,col)?col:-1;
  hintedCol=-1;hintedPartnerCol=-1;hintStatusUntil=0;pickMode=false;rectCache=null;clearPreview();
  tutorialGuide=false;dismissTutorial();countPlayOnce();guideCooldownUntil=Date.now()+GUIDE_COOLDOWN_MS;if(guideWasOn&&streakBlocks>=tierAt(STREAK_TIERS[0]))guideNextStreak=streakBlocks+GUIDE_REARM_BLOCKS;SoundFX.play("dispatch",{pan:(col/Math.max(1,g.cols.length-1))*1.2-.6});setStatus(`${NAMES[box.c]} 볼주머니 ${box.cap}개 햄스터 출동! 남은 ${box.n}개${slotPressureText()}`);
  drawAll();finishCheck();
  const slotEls=$("slots").children;if(slotEls[slot])slotEls[slot].classList.add("pop");
  finishCheck(); // 닿지 않는 색으로 대기칸을 채우면 러너 0이어도 바로 막힘 안내
  checkPathOpened();
}
function spawnStep(){
  if(runners.length>=(g.tier?g.tier.cap:100))return;
  if(runners.some(r=>r.special)&&runners.length>=5)return; // 특별 모찌 포함 동시 5마리 상한
  const now=performance.now();
  for(let s=0;s<5;s++){
    const box=g.slots[s];if(!box||box.left<=0)continue;
    const active=runners.filter(r=>r.slotId===box.id).length;
    if(active>=(g.tier?g.tier.perSlot:1))continue;
    // 쿼터 예약: 이미 가는 중인 러너가 가져올 몫을 빼고 남은 수가 있을 때만 추가 출동.
    // 안 그러면 남은 수보다 많이 가져가 다른 집 몫을 훔치고 그 집이 영구히 막힌다.
    const goR=runners.filter(r=>r.slotId===box.id&&r.phase!=="back");
    if(box.left>0&&box.left<(box.cap||10)&&!goR.length)box.cap=box.left; // 잔량 가드
    const cap0=box.cap||10;
    if(box.left+goR.reduce((a,r)=>a+r.load,0)<(goR.length+1)*cap0)continue; // 가득 찬 귀환만 출동
    if(slotCd[box.id]&&now<slotCd[box.id])continue;
    const target=HP2.pickSafeCell(g.board,g.layers,box.c,g.mode,reserved,null,g.obstacles);
    if(target<0)continue;
    const path=HP2.findPath(g.board,target,g.mode);
    if(!path)continue;
    reserved.add(target);
    slotCd[box.id]=now+(g.tier?g.tier.tripCdMs:400)/speed;
    runners.push(makeRunner(box.id,box.c,target,"go",0,path,box.cap||10,0));SoundFX.play("launch",{pan:((target%HP2.W)/HP2.W)*1.4-.7});
  }
}
function nextTargetFor(r){
  if(r.special){ // 대기칸 상자가 없는 특별 러너: 볼이 차거나 닿는 색이 없으면 귀환
    if(r.load>=r.cap)return null;
    const cell=HP2.pickSafeCell(g.board,g.layers,r.color,g.mode,reserved,r.target,g.obstacles);
    if(cell<0)return (accessibleCounts()[r.color]||0)>0?"wait":null; // 예약된 칸만 남으면 잠깐 대기
    const path=HP2.findPathBetween(g.board,r.target,cell,g.mode);
    return path?{cell,path}:"wait";
  }
  const box=g.slots.find(b=>b&&b.id===r.slotId);
  if(!box||box.left<=0||r.load>=r.cap)return null;
  // 다른 러너가 이미 가져오는 몫까지 세어 쿼터를 넘기지 않는다
  const cell=HP2.pickSafeCell(g.board,g.layers,r.color,g.mode,reserved,r.target,g.obstacles);
  if(cell<0)return "wait"; // 덜 차면 귀환하지 않고 길이 열릴 때까지 기다린다
  const path=HP2.findPathBetween(g.board,r.target,cell,g.mode);
  // v4.6: 닿는 칸이 있어도 현재 위치에서 길이 없으면 덜 찬 채 귀환하지 않는다.
  // (null 귀환은 잔량<용량을 만들어 영구 막힘이 될 수 있다 — 닷찌 v4.3 P1)
  return path?{cell,path}:"wait";
}
function popFx(){const fx=$("fx");if(!fx)return;const d=document.createElement("div");d.textContent="✨ 팝!";d.style.cssText="position:absolute;left:50%;top:8px;transform:translateX(-50%);font-weight:900;color:#e01e37;pointer-events:none;transition:all .7s";fx.appendChild(d);requestAnimationFrame(()=>{d.style.top="-18px";d.style.opacity="0";});setTimeout(()=>d.remove(),750);}
// v4.6 길 안내 (닷찌 v4.3 검수): 새로 열린 색은 pending에 쌓아 두고,
// 지금 실제로 출동 가능한 맨 앞 집(일반 빈칸>=1, 짝꿍 양쪽 맨 앞+빈칸>=2)이
// 있을 때만 그 집(짝꿍은 양쪽)을 밝히며 안내한다. 출동 불가/스로틀 중이면
// 안내를 소모하지 않고 큐에 남겨, 가능해지거나 2.6초가 지나면 다시 안내한다.
function checkPathOpened(){
  if(!g)return;
  const cnt=accessibleCounts(),now=performance.now();
  for(const c of Object.keys(cnt)){
    if(!prevAccColors.has(c)&&!pendingPathColors.includes(c))pendingPathColors.push(c);
    prevAccColors.add(c);
  }
  let announced=false;
  if(pendingPathColors.length&&!paused){
    const cand=HP2.pathOpenedCandidates(g,pendingPathColors)[0];
    if(cand){
      const waitMs=lastPathBanner?2600-(now-lastPathBanner):0;
      if(waitMs>0){
        if(!pathQueueTimer){const gen=pathGuideGen;
          pathQueueTimer=setTimeout(()=>{pathQueueTimer=null;if(gen===pathGuideGen&&g)checkPathOpened();},waitMs+30);}
      }else{
        lastPathBanner=now;announced=true;SoundFX.play("path");
        const colors=[cand.box.c,...(cand.partner?[cand.partner.c]:[])];
        pendingPathColors=pendingPathColors.filter(c=>!colors.includes(c));
        const houses=[cand.box,...(cand.partner?[cand.partner]:[])];
        houses.forEach(b=>{pathGlowUntil[b.id]=Date.now()+1600;});
        setStatus(cand.partner
          ?`새 길이 열렸어요! 🎀 ${NAMES[cand.box.c]}·${NAMES[cand.partner.c]} 짝꿍 집을 보낼 수 있어요 ✨`
          :`새 길이 열렸어요! ${NAMES[cand.box.c]} 집을 보낼 수 있어요 ✨`);
        drawCols();
        const ids=houses.map(b=>b.id);
        setTimeout(()=>{let dirty=false;
          ids.forEach(id=>{if(pathGlowUntil[id]&&Date.now()>=pathGlowUntil[id]){delete pathGlowUntil[id];dirty=true;}});
          if(dirty&&g)drawCols();},1650);
        // 다음 색 안내도 스로틀 뒤에 이어지도록 예약 (영구 누락 방지)
        if(pendingPathColors.length&&HP2.pathOpenedCandidates(g,pendingPathColors).length&&!pathQueueTimer){
          const gen=pathGuideGen;
          pathQueueTimer=setTimeout(()=>{pathQueueTimer=null;if(gen===pathGuideGen&&g)checkPathOpened();},2630);
        }
      }
    }
  }
  const pct=g.total?100*(1-remaining()/g.total):100,m=Math.floor(pct/25);
  if(m>lastMilestone&&m<4){lastMilestone=m;if(!announced)setStatus(`그림 ${m*25}% 운반 완료!`);}
}
// 막혔을 때 실제로 쓸 수 있는 복구 수단만 골라 안내한다.
function recoveryOptionIds(){
  const ids=[];
  if(history.length&&!runners.some(r=>r.phase!=="wait"))ids.push("undoBtn");
  const pickable=g.slots.some(box=>box&&box.left>0&&!box.pair&&!runners.some(r=>r.slotId===box.id));
  if(!paused&&items.pickup>0&&pickable)ids.push("pickupBtn");
  const specialActivatable=!paused&&!specialBusy&&specialMochiAvailable()
    &&runners.length<5&&!runners.some(r=>r.special)
    &&HP2.specialMochiCandidates(g).some(c=>HP2.specialSacrificeEligible(g,c))
    &&HP2.reachableColors(g).some(color=>{
      const target=HP2.pickSafeCell(g.board,g.layers,color,g.mode,reserved,null,g.obstacles);
      return target>=0&&HP2.findPath(g.board,target,g.mode);
    });
  if(specialActivatable)ids.push("specialBtn");
  return ids;
}
function recoveryOptions(){
  const labels={undoBtn:"↩ 되돌리기",pickupBtn:"🏠 집어내기",specialBtn:"✨ 특별 모찌"};
  return recoveryOptionIds().map(id=>labels[id]);
}
// 출동·아이템 사용·되돌리기 등 상태가 바뀔 때마다 호출한다.
// 러너가 왕복 중이면 아직 길이 열릴 수 있어 막힘/클리어를 확정하지 않는다.
// 배너는 전이 시에만 띄우고, 상태 문구는 복구 수단이 바뀌면 갱신한다.
function finishCheck(){
  if(!g)return;
  const st=HP2.status(g);
  if(runners.some(r=>r.phase!=="wait")){
    if(st==="playing"){finishState="";$("nextBtn").hidden=true;}
    if(recoveryCoachIds.size){recoveryCoachIds=new Set();drawItems();}
    return;
  }
  if(st==="won"&&runners.length)return; // 기다리던 러너가 귀환을 마칠 때까지 클리어 확정 보류
  if(st==="won"){
    if(recoveryCoachIds.size)recoveryCoachIds=new Set();
    if(finishState!=="won"){
      finishState="won";
      banner("🎉 클리어!");SoundFX.play("clear");
      const h=holePos();burst(h.x,h.y,"#ffd23f",26);burst(h.x,h.y,"#ff8fb3",18);
      const rec=dailyDate?HP2.recordDailyClear(save,dailyDate):HP2.recordClear(save,level,g.picture,g.theme);
      save=rec.save;
      let grantMsg="";
      if(!dailyDate){ // 25판 단위 클리어 지급 (오늘의 판은 레벨 마일스톤과 분리)
        const gr=HP2.grantSpecialMochi(save);save=gr.save;
        if(gr.granted)grantMsg=`✨ 특별 모찌 ${gr.granted}마리 지급! (보유 ${save.specialMochi}마리)`;
        else if(gr.capped)grantMsg="✨ 특별 모찌 보유 상한(99마리)이라 이번 지급은 받지 못했어요";
      }
      persist();drawMeta();drawItems();
      if(grantMsg)setTimeout(()=>SoundFX.play("specialAppear"),700);
      setTimeout(()=>{if(finishState==="won")showClear(rec.isNew,grantMsg);},650);
    }
    setStatus("그림을 다 운반했어요!");$("nextBtn").hidden=false;
    $("nextBtn").textContent=dailyDate?"레벨로 돌아가기":"다음 레벨 ▶";
  }else if(st==="lost"){
    if(finishState!=="lost"){finishState="lost";banner("막혔어요 😢");SoundFX.play("stuck");breakStreak("대기칸 교착");}
    const ids=recoveryOptionIds();
    recoveryCoachIds=new Set(ids);
    const opts=recoveryOptions();
    setStatus(opts.length
      ? `대기 칸이 막혔어요. 반짝이는 ${opts.join(" 또는 ")} 버튼을 눌러 빠져나올 수 있어요.`
      : "대기 칸이 막혔어요. 다시 시작해 주세요.");
    drawSlots();drawItems();
    $("nextBtn").hidden=true;
  }else{
    finishState="";
    if(recoveryCoachIds.size){recoveryCoachIds=new Set();drawItems();}
    $("nextBtn").hidden=true;
  }
}


/* ===== 특별 모찌 UI (2026-12-26 설계, 2026-12-27 팝업 제거) =====
   보유 버튼 클릭 즉시 발동(확인 팝업·카드 선택 없음, 희생 카드는 랜덤 한 장)
   → 원자적 발동(재검사·동시 입력 차단·저장 실패 시 롤백) → 반짝 등장·운반·퇴장.
   대기 5칸은 만들지 않고, 동시 5마리 상한에 포함되며, 같은 색 1개씩 운반한다.
   속도는 일반보다 느린 고정 속도(SPECIAL_MOCHI_SPEED, 2배속에서도 그대로). */
let specialBusy=false,specialStuckSince=0,specialRecommend=false,specialRouletteTimer=null,lastSpecialCheck=0;
// 모찌 기본형 얼굴: 흰색 날씬 (버튼 아이콘, 2026-12-26 오너 지시)
const MOCHI_SPRITE="data:image/webp;base64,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"; // 흰색 모찌 기본형 (mochi-basic.webp)
// 특별모찌 전용 흰 모찌 스프라이트 (2026-12-28 오너 지시: 기어가지 않고 두발로 걷기, 먹으면 볼빵빵 정면)
const MOCHI_WALK_SPRITE="data:image/webp;base64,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"; // 옆모습 (나갈 때 모습)
const MOCHI_CHEEK_SPRITE="data:image/webp;base64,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"; // 볼빵빵 정면 (귀환)
const SPECIAL_MOCHI_SPEED=150; // px/s 고정: 일반(270~300)보다 느리고 2배속에서도 그대로
const SPECIAL_MOCHI_SCALE=1.5; // 특별모찌는 일반보다 크게 (2026-12-27 오너 지시)
const RAINBOW_COLORS=["#ff5c5c","#ff9d2e","#ffd23f","#69f0ae","#4dc3ff","#b388ff","#ff6b9d"];
function rainbowBurst(x,y,n){for(let k=0;k<n;k++)burst(x,y,RAINBOW_COLORS[k%RAINBOW_COLORS.length],1);}
function mochiFaceSVG(){
  return `<svg viewBox="0 0 100 84" aria-hidden="true">`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="#fff0f6"/>`
    +`<defs><clipPath id="mochiFaceClip"><ellipse cx="50" cy="36" rx="36" ry="29"/></clipPath></defs>`
    +`<g clip-path="url(#mochiFaceClip)"><image href="${MOCHI_SPRITE}" x="14" y="-34" width="72" height="104" preserveAspectRatio="xMidYMid slice"/></g>`
    +`<ellipse cx="50" cy="36" rx="40" ry="33" fill="none" stroke="#ff6b9d" stroke-width="6"/>`
    +`<text x="8" y="18" font-size="15" fill="#4dc3ff" font-weight="900">✦</text>`
    +`<text x="84" y="30" font-size="12" fill="#b388ff" font-weight="900">✦</text>`
    +`<g><rect x="24" y="62" width="52" height="19" rx="9.5" fill="#fff8e7" stroke="#ff6b9d" stroke-width="2"/>`
    +`<text x="50" y="76" text-anchor="middle" font-size="12.5" font-weight="900" fill="#8a5a00" font-family="sans-serif">특별 모찌</text></g></svg>`;
}
// 특별 러너: 흰 모찌 두발 걷기/볼빵빵 + 무지개 동선 (2026-12-28 오너 지시).
// 먹이 색은 기호 배지로 구분한다. 개수 글씨는 발밑에 둬 돌아오는 볼빵빵 얼굴을 가리지 않는다 (2026-12-27).
function specialHamSVG(color,cap,load,front,facing){
  const c=COLORS[color];cap=cap||10;load=load||0;
  const fill=Math.min(1,load/cap);
  // 평소(나갈 때)는 두발로 서서 걷는 모습, 먹어 볼이 차면 볼빵빵 정면.
  // 누런 금빛 아우라 대신 무지개 아치로 흰 모찌와 대비를 준다.
  const img=front?MOCHI_CHEEK_SPRITE:MOCHI_WALK_SPRITE;
  const grow=front?1:0.94+fill*0.1;
  const w=(front?29:25)*grow,h=41*grow,x=(56-w)/2,y=38-h;
  facing=facing<0?-1:1;
  return `<svg viewBox="0 0 56 40">`
    +`<path d="M6 36 A24 24 0 0 1 50 36" fill="none" stroke="#ff5c5c" stroke-width="2.6" opacity=".75"/>`
    +`<path d="M9.5 36 A20.5 20.5 0 0 1 46.5 36" fill="none" stroke="#ffd23f" stroke-width="2.6" opacity=".75"/>`
    +`<path d="M13 36 A17 17 0 0 1 43 36" fill="none" stroke="#4dc3ff" stroke-width="2.6" opacity=".75"/>`
    +`<ellipse cx="28" cy="37" rx="17" ry="2.6" fill="#000" opacity=".16"/>`
    +`<g class="runnerFacing" transform="translate(28 0) scale(${facing} 1) translate(-28 0)"><g class="charWobble">`
    +`<image href="${img}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`
    +`</g></g>`
    +`<g><circle cx="50" cy="32" r="5" fill="${c}" stroke="#fff" stroke-width="1.6"/>`
    +`<text x="50" y="35.5" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fff" font-family="sans-serif">${SYMBOLS[color]||""}</text></g>`
    +(load>0?`<g><rect x="12" y="41" width="32" height="11.5" rx="5.75" fill="#fff8e7" stroke="#ff6b9d" stroke-width="1.4"/><text x="28" y="49.8" text-anchor="middle" font-size="8.6" font-weight="900" fill="#5a3423" font-family="sans-serif">🌈${load}/${cap}</text></g>`:"")
    +`</svg>`;
}
function specialNotice(t){
  SoundFX.play("denied");banner(t);setStatus(t,true);
}
// 교착 추천: 가능한 일반 행동이 없는 상태가 5초 지속될 때만 버튼을 반짝인다.
// 추천은 표시일 뿐 발동을 강제하지 않고 구매 유도와 연결하지 않는다.
function checkSpecialRecommend(){
  const now=performance.now();
  if(now-lastSpecialCheck<500)return;
  lastSpecialCheck=now;
  if(!g||finishState==="won"||!specialMochiAvailable()){specialStuckSince=0;
    if(specialRecommend){specialRecommend=false;drawItems();}return;}
  const moving=runners.some(r=>r.phase==="go"||r.phase==="back");
  const cnt=accessibleCounts();
  const slotCanEat=g.slots.some(b=>b&&b.left>0&&(cnt[b.c]||0)>0);
  const reachableFront=HP2.dispatchableFronts(g).some(f=>(cnt[f.box.c]||0)>0
    ||(f.partner&&(cnt[f.partner.c]||0)>0));
  const activatable=runners.length<5&&!runners.some(r=>r.special)
    &&HP2.specialMochiCandidates(g).some(c=>HP2.specialSacrificeEligible(g,c))&&HP2.reachableColors(g).length>0;
  const noAction=activatable&&!moving&&!slotCanEat&&!reachableFront&&HP2.status(g)!=="won";
  if(noAction){
    if(!specialStuckSince)specialStuckSince=now;
    const rec=now-specialStuckSince>=5000;
    if(rec!==specialRecommend){specialRecommend=rec;drawItems();}
  }else{
    specialStuckSince=0;
    if(specialRecommend){specialRecommend=false;drawItems();}
  }
}
function launchSpecialMochi(){
  if(specialBusy)return;
  if(paused){specialNotice("✨ 일시정지 중이에요. 계속을 눌러주세요");return;}
  if(!g||finishState==="won"){specialNotice("✨ 지금은 특별 모찌를 부를 수 없어요");return;}
  if(!specialMochiAvailable()){
    specialNotice(`✨ 보유한 특별 모찌가 없어요 · 25판 클리어마다 1마리 지급 (지금 깬 레벨 ${save.cleared.length}개)`);
    return;
  }
  if(runners.some(r=>r.special)){specialNotice("✨ 특별 모찌가 이미 운반 중이에요");return;}
  if(runners.length>=5){specialNotice("✨ 지금은 햄스터가 가득해요 (동시 5마리)");return;}
  const cands=HP2.specialMochiCandidates(g).filter(c=>HP2.specialSacrificeEligible(g,c));
  if(!cands.length){specialNotice("✨ 내줄 뒤 카드가 없어요");return;}
  if(!HP2.reachableColors(g).length){specialNotice("✨ 지금 닿을 수 있는 먹이가 없어요");return;}
  // 팝업·카드 선택 없이 클릭 즉시 발동: 희생 카드는 후보 중 랜덤 한 장
  // (2026-12-27 오너 지시: 팝업이 올라오면 흐름이 끊긴다)
  // 삭제가 눈에 보이게 화면에 보이는 뒤 카드(앞 4장 안)를 먼저 고른다.
  const visible=cands.filter(c=>c.row<=3);
  const pool=visible.length?visible:cands;
  const cand=pool[Math.floor(Math.random()*pool.length)];
  activateSpecialMochi(cand.box.id);
}
// 원자적 발동: 클릭 시점에 전부 다시 검사하고, 통과할 때만 카드 삭제와
// 보유 차감을 한 번에 확정해 즉시 저장한다. 저장 실패 시 원상 복구한다.
function activateSpecialMochi(boxId){
  if(specialBusy)return;
  specialBusy=true;
  try{
    if(paused||!g||finishState==="won"){specialNotice("✨ 지금은 특별 모찌를 부를 수 없어요");return;}
    if(!specialMochiAvailable()){specialNotice("✨ 보유한 특별 모찌가 없어요");return;}
    if(runners.some(r=>r.special)){specialNotice("✨ 특별 모찌가 이미 운반 중이에요");return;}
    if(runners.length>=5){specialNotice("✨ 지금은 햄스터가 가득해요 (동시 5마리)");return;}
    const cand=HP2.specialMochiCandidates(g).find(c=>c.box.id===boxId);
    if(!cand||!HP2.specialSacrificeEligible(g,cand)){specialNotice("✨ 카드 위치가 바뀌었어요. 다시 눌러주세요");return;}
    // 닿는 색 중 실제로 집을 수 있는 칸이 있는 색만 후보 (예약·경로 포함)
    const options=HP2.reachableColors(g).map(color=>({
      color,target:HP2.pickSafeCell(g.board,g.layers,color,g.mode,reserved,null,g.obstacles)
    })).filter(o=>o.target>=0&&HP2.findPath(g.board,o.target,g.mode));
    if(!options.length){specialNotice("✨ 지금 닿을 수 있는 먹이가 없어요");return;}
    const pick=options[Math.floor(Math.random()*options.length)];
    const cap=HP2.rollSpecialMochiCap(cand.box.cap||10);
    const path=HP2.findPath(g.board,pick.target,g.mode);
    // 러너 생성을 차감보다 먼저 해 생성 예외 시 재고·카드가 소모되지 않게 한다
    const runner=makeRunner("special-mochi-"+Date.now(),pick.color,pick.target,"go",0,path,cap,0,1,true);
    const removed=g.cols[cand.col].splice(cand.row,1)[0];
    // 삭제한 카드 몫은 같은 색 다른 카드/대기 집으로 옮겨 고아 블록을 만들지 않는다
    const transferred=HP2.transferSpecialSacrifice(g,removed);
    if(!transferred){ // 이전 대상이 사라졌으면 삭제하지 않고 취소 (고아 방지)
      g.cols[cand.col].splice(cand.row,0,removed);
      runner.el.remove();
      specialNotice("✨ 카드 위치가 바뀌었어요. 다시 눌러주세요");
      drawAll();return;
    }
    if(!specialMochiUnlimited())save.specialMochi--; // 마스터 모드는 차감 없음
    let savedOk=false;try{savedOk=persist();}catch(e){savedOk=false;}
    if(!savedOk){ // 저장 실패/예외: 카드·재고·러너 DOM 원상 복구, 발동 취소 (마스터도 카드·DOM 복구, 재고는 원래 무차감)
      if(transferred){if(transferred.kind==="slot")transferred.box.left-=removed.n;else transferred.box.n-=removed.n;}
      g.cols[cand.col].splice(cand.row,0,removed);
      if(!specialMochiUnlimited())save.specialMochi++;
      runner.el.remove();
      specialNotice("✨ 저장에 실패해 특별 모찌를 부르지 않았어요");
      drawAll();return;
    }
    history=[]; // 희생 카드는 되돌리기로도 복구되지 않는다 (영구 삭제)
    reserved.add(pick.target);
    runners.push(runner);
    breakStreak("특별 모찌 사용");
    specialRecommend=false;specialStuckSince=0;
    const dim=$("specialDim");
    if(dim){dim.classList.add("show");setTimeout(()=>dim.classList.remove("show"),750);}
    banner("✨ 특별 모찌 등장! ✨");
    SoundFX.play("specialAppear");
    const h=holePos();rainbowBurst(h.x,h.y,28);popRing(h.x,h.y,"#ff6b9d");
    // 색 룰렛 연출: 확정된 색으로 끝난다 (판정은 발동 시점에 이미 확정)
    const names=options.map(o=>NAMES[o.color]);
    let tick=0;const gameRef=g;
    if(specialRouletteTimer)clearInterval(specialRouletteTimer);
    setStatus(`🎲 특별 모찌가 어떤 색을 가져올까요…`,true);
    specialRouletteTimer=setInterval(()=>{
      tick++;
      if(g!==gameRef||tick>8){
        clearInterval(specialRouletteTimer);specialRouletteTimer=null;
        if(g===gameRef)setStatus(`✨ 특별 모찌! ${NAMES[removed.c]} 카드 삭제 · ${NAMES[pick.color]} 먹이를 볼주머니 ${cap}개로 가져와요`,true);
        return;
      }
      setStatus(`🎲 ${names[tick%names.length]}…`,true);
      SoundFX.play("specialSparkle");
    },95);
    drawAll();finishCheck();
  }finally{
    specialBusy=false;drawItems();
  }
}

/* ===== 효과음 v3: WebAudio 합성 레이어드 SFX, 파일 없음, 오프라인 동작 =====
   2026-12-26 오너 지시 "협업으로 좀 더 끌리는 효과음": 해씨 크런치+서브 팝,
   귀환 코인 샤워, 연쇄 고조, 막힘은 부드럽게. A/B/C 토글:
   prefs.sfxStyle "v3"(기본) / "new"(v2) / "old"(기존 단음 5종 그대로).
   BGM은 인트로곡+하이원 크리스마스+CC0 12곡(아래 TRACKS, Ogg Opus 임베드). 효과음만 합성이다. */
const SoundFX=(()=>{
  let ctx=null,sfxGain=null,bgmAudio=null,bgmAudioTrackId=null,lastPickupAt=0;
  let bgmGen=0;const bgmLoadPromises={}; // 곡 전환 경합 방지 세대 + base64 곡 파일 로딩 캐시
  let pageActive=true; // 화면을 벗어나면 false: 스케줄러 정지 + resume 금지 (게임 꺼도 음악 계속 피드백)
  let bgmResumeAt=0,bgmResumeTrack=null,bgmSuppressed=false; // 이탈 시 위치 저장+오디오 해제, 중복 인스턴스 억제
  const instanceId=Math.random().toString(36).slice(2);let bgmChannel=null;
  let noiseBuf=null,duckTimer=null,duckUntil=0,demoGen=0,demoTimers=[],pickupStreak=0,lastStreakAt=0,lastLaunchAt=0,lastIceAt=0,lastRevealAt=0,lastDeniedAt=0;
  const activeVoices=new Set(); // 예약 포함 살아있는 보이스 레지스트리. voices 수는 집합 크기로만 센다(음수/중복 감소 불가)
  function registerVoice(node,gainNode,extraNodes){
    const v={node,gainNode,extraNodes:extraNodes||[],released:false};
    v.release=()=>{if(v.released)return;v.released=true;activeVoices.delete(v);};
    activeVoices.add(v);
    node.onended=()=>v.release();
    return v;
  }
  function failVoice(v){ // start/예약 stop 실패 공통 정리: 소리 경로 분리 + 즉시 stop 재시도 + 해제
    try{v.gainNode.disconnect();}catch(e){}
    v.extraNodes.forEach(n=>{try{n.disconnect();}catch(e){}});
    try{v.node.disconnect();}catch(e){}
    try{v.node.stop();}catch(e){}
    v.release();
  }
  function startVoice(v,t,stopAt,offset){ // start와 예약 stop 분리: 한쪽 실패가 다른 쪽 정리를 막지 않는다
    try{if(offset===undefined)v.node.start(t);else v.node.start(t,offset);}
    catch(e){failVoice(v);return false;}
    try{v.node.stop(stopAt);}
    catch(e){failVoice(v);return false;}
    return true;
  }
  let sfxGen=0; // OFF마다 증가: setTimeout으로 미뤄둔 소리가 다시 켠 뒤 새지 않게 한다
  function cancelAllVoices(){ // OFF 즉시: 예약된 미래 보이스까지 끊는다
    sfxGen++;
    [...activeVoices].forEach(v=>{
      v.release(); // 먼저 해제 표시: 뒤늦은 onended가 다시 세지 않는다
      try{v.gainNode.disconnect();}catch(e){}
      (v.extraNodes||[]).forEach(n=>{try{n.disconnect();}catch(e){}});
      try{v.node.disconnect();}catch(e){}
      try{v.node.stop();}catch(e){}
    });
  }
  let prefs={bgm:true,sfx:true,sfxStyle:"v3",bgmTrack:"notgangsters",bgmShuffle:false};
  try{prefs={...prefs,...JSON.parse(localStorage.getItem("hpSoundPrefs")||"{}")};}catch(e){}
  prefs.bgm=!!prefs.bgm;prefs.sfx=!!prefs.sfx;
  prefs.sfxStyle=["v3","new","old"].includes(prefs.sfxStyle)?prefs.sfxStyle:"v3";
  if(prefs.sfxStyle==="new"&&!prefs.sfxV3Seen){prefs.sfxStyle="v3";} // v2 사용자는 v3로 자동 업그레이드, 토글로 v2 복귀 가능
  if(!prefs.sfxV3Seen){prefs.sfxV3Seen=true;savePrefs();} // 마이그레이션 1회만, v2 선택 유지
  // 옛 절차적 곡/3종 설정 마이그레이션: 비슷한 분위기의 CC0 곡으로 잇는다
  const oldTrackMap={kickoff:"banana",house:"party",hiphop:"happy",drive:"lasso"};
  if(oldTrackMap[prefs.bgmTrack])prefs.bgmTrack=oldTrackMap[prefs.bgmTrack];
  else if(!["notgangsters","high1","banana","happy","party","shopping","lasso","funked","bossa","circus","disco","ukelele","funkyhouse","applecider"].includes(prefs.bgmTrack))prefs.bgmTrack="notgangsters";
  delete prefs.bgmStyle;
  prefs.bgmShuffle=!!prefs.bgmShuffle;
  if(!prefs.introTrackSeen){prefs.bgmTrack="notgangsters";prefs.introTrackSeen=true;savePrefs();} // 인트로곡 도입: 기존 사용자도 첫 시작은 인트로곡, 이후 선택 유지
  function savePrefs(){try{localStorage.setItem("hpSoundPrefs",JSON.stringify(prefs));}catch(e){}}
  function pageHidden(){return typeof document!=="undefined"&&!!document.hidden;}
  function ensure(){
    if(!pageActive||pageHidden())return false; // 숨김/블러 상태에서는 컨텍스트를 깨우지 않는다
    if(!ctx){
      const AC=window.AudioContext||window.webkitAudioContext;
      if(!AC)return false;
      ctx=new AC();
      // 리미터(컴프레서): 동시 재생이 몰려도 찢어지지 않게 눌러준다
      const comp=ctx.createDynamicsCompressor();
      comp.threshold.value=-18;comp.knee.value=24;comp.ratio.value=8;
      comp.attack.value=.003;comp.release.value=.18;
      comp.connect(ctx.destination);
      sfxGain=ctx.createGain();sfxGain.gain.value=.55;sfxGain.connect(comp);
      noiseBuf=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
      const d=noiseBuf.getChannelData(0);
      for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    }
    if(ctx.state!=="running"){const r=ctx.resume();if(r&&r.catch)r.catch(()=>{});} // suspended/interrupted 모두
    return true;
  }
  function out(pan){
    if(pan&&ctx.createStereoPanner){
      const p=ctx.createStereoPanner();
      p.pan.value=Math.max(-.85,Math.min(.85,pan));
      p.connect(sfxGain);return p;
    }
    return sfxGain;
  }
  function tone(freq,dur=.12,type="sine",vol=.16,delay=0,slideTo=null,dest=null,pan=0){
    if(!ctx||activeVoices.size>=24)return; // Codex: 보이스 예산 축소(42→24, 실기기 조정 전제)
    const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(Math.max(30,freq),t);
    if(slideTo)o.frequency.exponentialRampToValueAtTime(Math.max(30,slideTo),t+dur);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(vol,t+.008); // 빠른 어택 = 액션감
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    o.connect(g);g.connect(dest||out(pan));
    const v=registerVoice(o,g);
    startVoice(v,t,t+dur+.03);
  }
  function noiseHit(dur,vol,delay=0,type="bandpass",freq=1200,q=1,pan=0,slideFreq=null,dest=null){
    if(!ctx||!noiseBuf||activeVoices.size>=24)return;
    const t=ctx.currentTime+delay,src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
    src.buffer=noiseBuf;src.loop=true;
    f.type=type;f.frequency.setValueAtTime(freq,t);f.Q.value=q;
    if(slideFreq)f.frequency.exponentialRampToValueAtTime(Math.max(40,slideFreq),t+dur);
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(vol,t+.01);
    g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
    src.connect(f);f.connect(g);g.connect(dest||out(pan));
    const v=registerVoice(src,g,[f]);
    startVoice(v,t,t+dur+.03,Math.random()*.5);
  }
  const SCALE=[0,2,4,7,9]; // 펜타토닉 — 어떻게 겹쳐도 안 부딪힌다
  const semi=n=>Math.pow(2,n/12);
  function playOld(name,opt={}){
    // 기존 단음 5종 — A/B 비교용으로 원래 그대로 유지
    if(name==="pickup"){
      const now=performance.now();
      if(now-lastPickupAt<75)return;
      lastPickupAt=now;
      const fill=Math.min(1,(opt.load||0)/Math.max(1,opt.cap||10));
      tone(520+fill*360,.07,"triangle",.10,0,430+fill*300);
    }else if(name==="full"){
      tone(620,.18,"sine",.20,0,980);
      tone(1240,.12,"triangle",.07,.03,1560);
    }else if(name==="pair"){
      tone(784,.16,"triangle",.16);tone(1046,.24,"triangle",.16,.13);
    }else if(name==="path"){
      tone(587,.14,"triangle",.13);tone(880,.20,"triangle",.13,.10);
    }else if(name==="clear"){
      [523,659,784,1046].forEach((f,i)=>tone(f,.24,"triangle",.16,i*.13));
    }else if(name==="unlock"){
      [659,880,1175].forEach((f,i)=>tone(f,.22,"triangle",.16,i*.11));
    }else if(name==="specialAppear"||name==="specialReturn"){
      [784,988,1175,1568].forEach((f,i)=>tone(f,.22,"triangle",.16,i*.09));
    }else if(name==="specialSparkle"){
      tone(2093,.10,"sine",.07,0,2637);
    }
  }
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  // 악기 레이어: 같은 음정도 질감이 매번 달라진다 (마림바/벨/플럭/팝 순환+랜덤)
  function instrument(kind,f,vol,pan,delay=0){
    const d=delay,det=rnd(.985,1.015);f*=det; // 미세 디튠으로 기계적 반복 제거
    if(kind==="marimba"){tone(f,.16,"sine",vol,d,null,null,pan);tone(f*4,.05,"sine",vol*.35,d,null,null,pan);}
    else if(kind==="bell"){tone(f,.22,"sine",vol*.8,d,null,null,pan);tone(f*2.76,.14,"sine",vol*.4,d,null,null,pan);tone(f*5.4,.06,"sine",vol*.16,d,null,null,pan);}
    else if(kind==="pluck"){tone(f,.12,"triangle",vol,d,f*.98,null,pan);tone(f*2,.06,"square",vol*.18,d,null,null,pan);}
    else if(kind==="kalimba"){tone(f,.20,"sine",vol,d,null,null,pan);tone(f*3.01,.08,"sine",vol*.30,d,null,null,pan);noiseHit(.02,vol*.18,d,"highpass",3600,.8,pan);}
    else if(kind==="wood"){tone(f,.07,"triangle",vol*1.1,d,f*.72,null,pan);noiseHit(.025,vol*.35,d,"bandpass",1800,2.2,pan);}
    else if(kind==="brass"){tone(f,.16,"sawtooth",vol*.42,d,f*1.01,null,pan);tone(f*2,.12,"triangle",vol*.30,d,null,null,pan);}
    else if(kind==="pizz"){tone(f,.14,"triangle",vol,d,f*.94,null,pan);tone(f*3,.05,"sine",vol*.22,d,null,null,pan);}
    else{tone(f,.09,"sine",vol*1.15,d,f*.52,null,pan);tone(f*2,.05,"triangle",vol*.4,d,f*1.35,null,pan);}
  }
  function squeak(pan,vol=.05){ // 햄스터 찍찍: 짧은 고음 치프, 가끔만
    const f=rnd(1700,2300);tone(f,.07,"sine",vol,0,f*rnd(1.25,1.5),null,pan);
    if(Math.random()<.5)tone(f*1.1,.06,"sine",vol*.8,.09,f*1.45,null,pan);
  }
  function chew(pan){ // 볼주머니 오물오물 ASMR: 저역 노이즈 버스트 3연타
    for(let i=0;i<3;i++)noiseHit(.045,rnd(.05,.09),i*rnd(.07,.11),"lowpass",rnd(500,900),1,pan+rnd(-.08,.08));
  }
  function crunch(pan,vol=.10){ // 해씨 까는 크런치: 짧은 대역 노이즈 2연타
    noiseHit(.028,vol,0,"bandpass",rnd(2600,3400),1.4,pan);
    noiseHit(.022,vol*.7,rnd(.02,.04),"bandpass",rnd(3400,4400),1.4,pan+rnd(-.05,.05));
  }
  function coinShower(pan,n=4,base=1568){ // 코인 샤워: 좌우로 흩어지는 동전음
    for(let i=0;i<n;i++)tone(base*semi(pick([0,4,7,12]))*rnd(.99,1.01),.16,"triangle",.075,i*.055,null,null,pan+rnd(-.45,.45));
  }
  function drumTap(pan,vol=.14,delay=0){tone(150,.10,"sine",vol,delay,62,null,pan);noiseHit(.03,vol*.4,delay,"lowpass",700,1,pan);}
  function playNew(name,opt={},v3=false){
    const pan=opt.pan||0,now=performance.now();
    if(name==="pickup"){
      if(now-lastPickupAt<(v3?60:42))return; // v3는 Codex 제안 60ms 스로틀로 피로 억제
      lastPickupAt=now;
      if(now-lastStreakAt>900)pickupStreak=0;
      lastStreakAt=now;
      pickupStreak=Math.min(pickupStreak+1,20);
      // 콤보 피치 래더: 연속으로 먹을수록 펜타토닉 계단을 오른다
      const ladder=SCALE[pickupStreak%5]+12*Math.min(2,Math.floor(pickupStreak/5));
      // 색마다 음색/기본음 차이: 색 문자 해시로 계단 시작점 이동
      const colorDeg=SCALE[((opt.color||"G").charCodeAt(0))%5];
      const fill=Math.min(1,(opt.load||0)/Math.max(1,opt.cap||10));
      const f=523*semi(colorDeg+ladder)*(.94+fill*.12); // CC0 곡이라 키 연동 없이 기본 키 고정
      // 단조로움 방지: 악기 순환(콤보 구간마다 질감 변화)+랜덤, 고빈도라 볼륨은 콤보가 길수록 살짝 낮춰 피로 관리
      const kinds=["pop","marimba","pluck","bell","kalimba","wood","pizz","brass"];
      const kind=Math.random()<.3?pick(kinds):kinds[Math.floor(pickupStreak/3)%kinds.length];
      const vol=.30*(pickupStreak>12?.72:pickupStreak>7?.86:1)*rnd(.9,1.08);
      instrument(kind,f,vol,pan+rnd(-.06,.06));
      noiseHit(.03,rnd(.03,.06),0,"highpass",rnd(2200,3200),.7,pan); // 먹는 질감 클릭
      if(v3){if(Math.random()<.3)crunch(pan,.06*(pickupStreak>12?.7:1)); // 해씨 크런치 30% 확률, 기본음보다 작게
        tone(f*.5,.07,"sine",.10,0,f*.34,null,pan); // 서브 팝: 볼주머니에 쏙
        if(fill>.75)tone(f*semi(12),.10,"sine",.05,.015,null,null,pan); // 가득 차갈수록 반짝
        if(pickupStreak===10||pickupStreak===15||pickupStreak===20)coinShower(pan,3,f*2);} // 콤보 이정표
      if(pickupStreak%4===0)tone(f*semi(7),.14,"triangle",.09,.02,null,null,pan); // 4연속마다 5도 화음
      if(pickupStreak%8===0)[0,4,7].forEach((n,i)=>instrument("bell",f*semi(n),.10,pan,.03+i*.045)); // 8연속 아르페지오 보상
      if(Math.random()<.03){squeak(pan,.045);[1568,2093].forEach((x,i)=>tone(x,.12,"sine",.06,.05+i*.05,null,null,pan));} // 레어 변주
    }else if(name==="full"){
      // 볼빵빵: 팝 + 반짝임 아르페지오
      tone(520,.18,"sine",.34,0,1040,null,pan);
      tone(260,.14,"triangle",.16,0,520,null,pan);
      [1568,2093,2637].forEach((f,i)=>tone(f,.14,"triangle",.11,.05+i*.05,null,null,pan));
      noiseHit(.22,.05,.04,"highpass",4200,.7,pan,7200);chew(pan);if(Math.random()<.6)squeak(pan,.05);
      if(v3){drumTap(pan,.16);[1046,1319,1568].forEach((f,i)=>instrument("kalimba",f,.10,pan,.08+i*.05));}
    }else if(name==="dispatch"){
      // 출동: 휙 whoosh + 종종 발소리 + 삑 상승
      noiseHit(.30,.20,0,"bandpass",620,1.1,pan,2600);
      for(let i=0;i<4;i++)noiseHit(.035,.09,i*.055,"lowpass",900,1,pan+(i%2?.12:-.12));
      if(Math.random()<.35)instrument(pick(["brass","kalimba","wood"]),rnd(660,880),.14,pan,.02);else tone(rnd(640,760),.16,"triangle",.12,.02,rnd(1150,1320),null,pan);if(Math.random()<.45)squeak(pan,.04);
      if(v3){drumTap(pan,.10);drumTap(pan,.08,.09);} // 출동 북소리 두 박
    }else if(name==="launch"){
      if(now-lastLaunchAt<320)return; // 러너 출동은 자주라 스로틀+작게
      lastLaunchAt=now;
      noiseHit(.16,.06,0,"bandpass",900,1.2,pan,1900);
      noiseHit(.03,.04,.05,"lowpass",800,1,pan);
      noiseHit(.03,.04,.11,"lowpass",800,1,pan);
    }else if(name==="return"){
      // 귀환 착지: 쿵 + 코인, 연속 귀환일수록 음정 상승
      const up=semi(Math.min(opt.combo||1,10));
      tone(170,.18,"sine",.36,0,68,null,pan);
      noiseHit(.07,.10,0,"lowpass",500,1,pan);
      instrument(pick(["bell","marimba","pluck"]),988*up*rnd(.99,1.01),.16,pan,.05);chew(pan);
      tone(1319*up,.18,"triangle",.15,.13,null,null,pan);
      if(v3&&(opt.load||0)>=8)coinShower(pan,3,1319*up); // 코인 샤워는 보상 귀환(8개+)에만 3타
    }else if(name==="houseDone"){
      tone(150,.16,"sine",.30,0,64,null,pan);
      [659,784,988,1319].forEach((f,i)=>tone(f,.18,"triangle",.17,i*.07,null,null,pan));
      noiseHit(.30,.05,.10,"highpass",4600,.7,pan,7600);
      if(v3){coinShower(pan,5);squeak(pan,.05);}
    }else if(name==="pair"){
      // 짝꿍 완료: 집 완료보다 크게
      tone(131,.30,"sine",.34,0,58,null,pan);
      [523,659,784,1046,1319,1568].forEach((f,i)=>tone(f,.24,"triangle",.18,i*.08,null,null,pan));
      [1046,1319,1568].forEach(f=>tone(f,.55,"sine",.09,.48,null,null,pan));
      noiseHit(.55,.06,.15,"highpass",4200,.7,pan,8200);
    }else if(name==="ice"){
      if(now-lastIceAt<130)return;
      lastIceAt=now;
      // 쨍그랑 크랙: 고역 노이즈 버스트 3연타 + 유리음
      for(let i=0;i<3;i++)noiseHit(.06,.13,i*.045,"highpass",3100,.8,pan);
      [2093,2637,3136].forEach((f,i)=>tone(f,.20,"sine",.07,i*.04,f*.97,null,pan));
    }else if(name==="reveal"){
      if(now-lastRevealAt<200)return;
      lastRevealAt=now;
      // ? 공개: 두근 + 반짝
      tone(92,.16,"sine",.30,0,58,null,pan);
      tone(92,.16,"sine",.26,.17,58,null,pan);
      [1046,1568,2093].forEach((f,i)=>tone(f,.18,"triangle",.12,.30+i*.07,null,null,pan));
      noiseHit(.35,.05,.30,"highpass",4800,.7,pan,8000);
    }else if(name==="numtick"){
      const left=Math.max(0,opt.left||0);
      noiseHit(.04,.09,0,"bandpass",1900,2,pan);
      tone(760+(5-Math.min(left,5))*110,.07,"square",.055,0,null,null,pan);
      if(left===0){tone(1175,.16,"triangle",.14,.06,1568,null,pan);noiseHit(.18,.05,.06,"highpass",4200,.7,pan);}
    }else if(name==="click"){
      const m=opt.pitch||1;
      noiseHit(.025,.06,0,"highpass",2400,.8,pan);
      tone(1250*m*rnd(.94,1.06),.05,"triangle",.09,0,920*m,null,pan);
    }else if(name==="hint"){
      [1319,1760,2349].forEach((f,i)=>tone(f,.20,"sine",.13,i*.06,null,null,pan));
      noiseHit(.32,.04,.05,"highpass",5200,.7,pan,8600);
    }else if(name==="denied"){
      if(v3){if(now-lastDeniedAt<500)return;lastDeniedAt=now;tone(330,.14,"sine",.10,0,262,null,pan);noiseHit(.05,.03,0,"lowpass",600,1,pan);} // 부드러운 거절+500ms 디바운스
      else{tone(220,.20,"square",.06,0,147,null,pan);tone(110,.18,"sine",.16,0,82,null,pan);}
    }else if(name==="stuck"){
      [392,330,262].forEach((f,i)=>tone(f,.24,"triangle",v3?.11:.15,i*.15,null,null,pan));
      tone(98,.5,"sine",v3?.13:.18,.30,65,null,pan);
      if(v3)tone(523,.3,"sine",.06,.55,null,null,pan); // 막힘 뒤 희망 한 음
    }else if(name==="path"){
      noiseHit(.24,.07,0,"bandpass",800,1.1,pan,2200);
      [587,740,880,1175].forEach((f,i)=>tone(f,.18,"triangle",.14,i*.06,null,null,pan));
    }else if(name==="clear"){
      // 클리어 팡파레: 멜로디 + 코드 + 반짝임
      const clearKind=pick(["bell","brass","kalimba"]);[523,659,784,1046,784,1046,1319].forEach((f,i)=>{tone(f,.30,"triangle",.20,i*.12,null,null,pan);instrument(clearKind,f*2,.06,pan,i*.12);});
      [523,659,784,1046].forEach(f=>tone(f,.80,"sine",.10,.84,null,null,pan));
      tone(131,.5,"sine",.30,.84,65,null,pan);
      noiseHit(.9,.06,.20,"highpass",4400,.7,pan,8800);
      for(let i=0;i<5;i++)noiseHit(.05,.08,.84+i*.09,"highpass",3400,.8,(i%2?.5:-.5));
      if(v3){coinShower(pan,7,1568);drumTap(pan,.18,.84);drumTap(pan,.14,.98);squeak(pan,.06);}
    }else if(name==="unlock"){
      // 혜택 해금 팡파레: 단계(level 1~4)가 높을수록 길고 화려하게, 블랙처리가 최대
      const lv=Math.max(1,Math.min(4,opt.level||1));
      const notes=[523,659,784,1046,1319,1568,2093].slice(0,3+lv);
      notes.forEach((f,i)=>{tone(f,.26,"triangle",.20,i*.09,null,null,pan);
        instrument("bell",f*2,.07,pan,i*.09);});
      tone(131,.5,"sine",.30,notes.length*.09,65,null,pan);
      [523,659,784,1046].slice(0,2+Math.ceil(lv/2)).forEach(f=>tone(f,.7,"sine",.10,notes.length*.09,null,null,pan));
      noiseHit(.7+lv*.15,.06,.1,"highpass",4400,.7,pan,8800);
      for(let i=0;i<3+lv*3;i++)noiseHit(.05,.09,.15+i*.08,"highpass",3400,.8,(i%2?.55:-.55)); // 컨페티 팡팡
      if(lv>=4){[1046,1319,1568,2093].forEach((f,i)=>tone(f,.4,"triangle",.16,.75+i*.1,null,null,pan));squeak(pan,.06);}
      if(v3){for(let i=0;i<lv+2;i++)drumTap((i%2?.3:-.3),.09+i*.02,i*.07);coinShower(pan,3+lv*2);} // 연쇄 단계 북롤+코인
    }else if(name==="undo"){
      tone(880,.18,"triangle",.12,0,440,null,pan);
      noiseHit(.16,.05,0,"bandpass",1800,1.2,pan,700);
    }else if(name==="shuffle"){
      for(let i=0;i<5;i++)noiseHit(.04,.08,i*.05,"bandpass",1200+i*300,1.6,pan);
      tone(659,.16,"triangle",.11,.26,988,null,pan);
    }else if(name==="speedup"){
      noiseHit(.28,.10,0,"bandpass",700,1.2,pan,3200);
      tone(587,.24,"triangle",.12,0,1175,null,pan);
    }else if(name==="specialAppear"){
      // 특별 모찌 등장: 반짝 아르페지오 + 찍찍 + 작은 팡파레
      [1046,1319,1568,2093,2637].forEach((f,i)=>{tone(f,.26,"sine",.15,i*.07,null,null,pan);
        instrument("bell",f,.08,pan,i*.07);});
      noiseHit(.65,.07,.02,"highpass",4600,.7,pan,9200);
      squeak(pan,.07);{const g0=sfxGen;setTimeout(()=>{if(g0===sfxGen&&prefs.sfx)squeak(pan,.06);},240);}
      [523,659,784,1046].forEach((f,i)=>tone(f,.34,"triangle",.13,.38+i*.06,null,null,pan));
      if(v3)coinShower(pan,5,2093);
    }else if(name==="specialReturn"){
      // 특별 모찌 귀환·퇴장: 팡파레 + 찍찍 인사
      [784,988,1175,1568].forEach((f,i)=>tone(f,.28,"triangle",.16,i*.08,null,null,pan));
      [1568,2093].forEach((f,i)=>tone(f,.30,"sine",.10,.34+i*.09,null,null,pan));
      noiseHit(.55,.06,.05,"highpass",4600,.7,pan,8800);
      squeak(pan,.06);if(v3)coinShower(pan,4,1568);
    }else if(name==="specialSparkle"){
      if(now-(playNew._spAt||0)<340)return;playNew._spAt=now;
      tone(rnd(1900,2600),.12,"sine",.045,0,rnd(2600,3300),null,pan);
    }
  }
  function duckBgm(ms){
    if(!bgmAudio||bgmAudio.paused)return;
    const audio=bgmAudio,base=trackById(prefs.bgmTrack).volume;
    audio.volume=base*0.45;
    const until=Date.now()+ms;
    if(until<=duckUntil)return;
    duckUntil=until;
    if(duckTimer)clearTimeout(duckTimer);
    duckTimer=setTimeout(()=>{duckUntil=0;if(bgmAudio)bgmAudio.volume=trackById(prefs.bgmTrack).volume;},ms);
  }
  function cancelDemo(){demoGen++;demoTimers.forEach(clearTimeout);demoTimers=[];}
  function restoreSfxGain(){if(ctx&&sfxGain){const t=ctx.currentTime;sfxGain.gain.cancelScheduledValues(t);sfxGain.gain.setTargetAtTime(.55,t,0.01);}}
  function play(name,opt={}){
    if(!prefs.sfx||!ensure())return;
    duckBgm(["clear","unlock","pair","houseDone"].includes(name)?1400:450);
    if(prefs.sfxStyle==="old")playOld(name,opt);
    else playNew(name,opt,prefs.sfxStyle==="v3");
  }
  /* ===== BGM: 인트로곡 + 하이원 크리스마스 + CC0 12곡 (2026-12-27 오너 제공 2곡) =====
     OpenGameArt CC0 1.0 곡을 마디 단위 루프 구간으로 줄이고 Opus 저비트레이트로
     압축해 base64 임베드했다 (2026-12-24 크기 최적화, bgm_cc0/LICENSES.md).
     전곡 -18 LUFS 정규화, Shopping Time!만 구간 음량 차가 커서 볼륨을 낮게 잡았다.
     선택한 곡만 Audio 객체를 만들어 재생한다 (디코딩 메모리 절약).
     기본은 loop 반복, 랜덤 재생일 때만 loop를 끄고 ended에서 다음 곡으로 넘어간다
     (loop=true면 ended 이벤트가 오지 않는다). */
  const TRACKS=[
   {id:"notgangsters",title:"🐹 NOT GANGSTERS (인트로)",artist:"jindorose",genre:"인트로 송",mood:"We're not gangsters, we're hamsters",volume:.55,src:"bgm/not_gangsters.js"},
   {id:"high1",title:"🎄 하이원 크리스마스",artist:"jindorose",genre:"크리스마스 송",mood:"High1 Christmas",volume:.55,src:"bgm/high1_christmas.js"},
   {id:"banana",title:"🍌 Banana Track",artist:"skrjablin",genre:"펀 재즈",mood:"웃기고 신나는 레벨곡",volume:.55,src:"bgm/banana_track.js"},
   {id:"happy",title:"👏 Happy Clappy Loop",artist:"OwlishMedia",genre:"핸드클랩 팝",mood:"귀엽고 가벼운 루프",volume:.55,src:"bgm/happy_clappy_loop.js"},
   {id:"party",title:"🪩 Party Sector",artist:"Joth",genre:"댄스 일렉트로닉",mood:"신나는 파티 무드",volume:.55,src:"bgm/party_sector.js"},
   {id:"shopping",title:"🛍️ Shopping Time!",artist:"SkyleTheFrench",genre:"8비트 숍 테마",mood:"픽셀 게임 쇼핑 무드",volume:.45,src:"bgm/shopping_time_loop.js"},
   {id:"lasso",title:"🤠 Lasso Lady",artist:"congusbongus",genre:"칩튠 웨스턴",mood:"NES 웨스턴 액션",volume:.55,src:"bgm/lasso_lady.js"},
   {id:"funked",title:"🕺 Funked Up",artist:"Joth",genre:"펑크 그루브",mood:"70년대 펑크, 대표곡 후보",volume:.55,src:"bgm/funked_up.js"},
   {id:"disco",title:"🪩 Funky Disco Beats",artist:"Fupi",genre:"디스코 펑크",mood:"색소폰·브라스 디스코",volume:.55,src:"bgm/funky_disco_beats.js"},
   {id:"funkyhouse",title:"🏖️ Funky House",artist:"Of Far Different Nature",genre:"트로피컬 하우스",mood:"비치파티 하우스",volume:.55,src:"bgm/funky_house.js"},
   {id:"bossa",title:"🌴 Bossa Nova",artist:"Joth",genre:"보사노바 라운지",mood:"여유로운 보사 그루브",volume:.55,src:"bgm/bossa_nova.js"},
   {id:"circus",title:"🎪 Taking you to the Circus",artist:"Pro Sensory",genre:"서커스 재즈",mood:"카니발 재즈",volume:.55,src:"bgm/taking_you_to_the_circus.js"},
   {id:"ukelele",title:"🏄 Happy Ukelele Island Surfing",artist:"Tarush Singhal",genre:"우쿨렐레 서프",mood:"어쿠스틱 섬 무드",volume:.55,src:"bgm/happy_ukelele_island_surfing.js"},
   {id:"applecider",title:"🍎 Apple Cider",artist:"Zane Little Music",genre:"코지 어쿠스틱",mood:"포근한 동숲풍 퓨전",volume:.55,src:"bgm/apple_cider.js"}
  ];
  const trackById=id=>TRACKS.find(t=>t.id===id)||TRACKS[0];
  function disposeBgmAudio(){
    if(!bgmAudio)return;
    try{bgmAudio.onended=null;bgmAudio.onerror=null;bgmAudio.pause();
        bgmAudio.removeAttribute("src");bgmAudio.load();}catch(e){}
    bgmAudio=null;bgmAudioTrackId=null;
  }
  // 배포본 곡 파일은 bgm/<곡>.js (window.__BGM_DATA__에 data URI 등록)이다.
  // GitHub 커넥터가 바이너리를 못 올려 .opus.ogg를 직접 둘 수 없어서다.
  // (2026-12-24 버그: game.js가 없는 .opus.ogg를 가리켜 404, 랜덤 재생 포함 BGM 무음)
  function loadBgmData(tr){
    const key=tr.src.split("/").pop().replace(/\.js$/,"");
    const store=(typeof window!=="undefined"&&window.__BGM_DATA__)||{};
    if(store[key])return Promise.resolve(store[key]);
    if(bgmLoadPromises[key])return bgmLoadPromises[key];
    bgmLoadPromises[key]=new Promise((resolve,reject)=>{
      const sc=document.createElement("script");
      sc.src=tr.src;sc.async=true;
      sc.onload=()=>{const d=(window.__BGM_DATA__||{})[key];
        if(d)resolve(d);else{delete bgmLoadPromises[key];reject(new Error("bgm data missing"));}};
      sc.onerror=()=>{delete bgmLoadPromises[key];reject(new Error("bgm load failed"));};
      document.head.appendChild(sc);
    });
    return bgmLoadPromises[key];
  }
  function preloadBgm(){ // 랜덤 재생 전환이 끊기지 않게 나머지 곡을 유휴 시간에 미리 받는다
    if(!prefs.bgmShuffle)return;
    const load=()=>{}; // 전곡 프리로드는 base64 파싱으로 메인 스레드를 막아 멈춤처럼 느껴진다
    if(typeof requestIdleCallback==="function")requestIdleCallback(load,{timeout:4000});
    else setTimeout(load,2500);
  }
  function startBgm(){
    if(!pageActive||pageHidden()||!prefs.bgm||bgmSuppressed)return; // 켜둔 설정은 복귀 시 resumeAudio가 살린다
    ensure(); // 효과음 컨텍스트도 같이 깨운다 (실패해도 BGM 재생은 시도)
    const tr=trackById(prefs.bgmTrack);
    if(bgmAudio&&bgmAudioTrackId===tr.id){ // 같은 곡: 위치 유지하고 재개/설정만 반영
      bgmAudio.volume=tr.volume*(Date.now()<duckUntil?0.45:1);
      bgmAudio.loop=!prefs.bgmShuffle;
      if(bgmAudio.paused){const p=bgmAudio.play();if(p&&p.catch)p.catch(()=>{});}
      preloadBgm();
      return;
    }
    const gen=++bgmGen;
    disposeBgmAudio();
    if(typeof Audio==="undefined")return;
    loadBgmData(tr).then(dataUri=>{
      // 로딩 중 곡이 바뀌었거나 껐거나 화면을 벗어났으면 재생하지 않는다
      if(gen!==bgmGen||!prefs.bgm||!pageActive||pageHidden())return;
      if(trackById(prefs.bgmTrack).id!==tr.id)return;
      const audio=new Audio(dataUri);
      bgmAudio=audio;bgmAudioTrackId=tr.id;
      audio.loop=!prefs.bgmShuffle; // 랜덤 재생일 때만 loop 끄고 ended로 전환
      if(bgmResumeTrack===tr.id&&bgmResumeAt>0){try{audio.currentTime=bgmResumeAt;}catch(e){}bgmResumeAt=0;bgmResumeTrack=null;} // 이탈 전 위치에서 재개
      audio.volume=tr.volume*(Date.now()<duckUntil?0.45:1);
      audio.preload="auto";
      audio.onended=()=>{ // 랜덤 재생: 다른 곡으로 자동 전환
        if(bgmAudio!==audio)return;
        if(!prefs.bgm||!prefs.bgmShuffle||!pageActive||pageHidden())return;
        const others=TRACKS.filter(t=>t.id!==prefs.bgmTrack);
        const nx=others[Math.floor(Math.random()*others.length)];
        playTrack(nx.id);
        setStatus("🔀 다음 곡: "+nx.title+" — "+nx.artist);
      };
      audio.onerror=()=>{ // 코덱 미지원 등: 효과음은 그대로 나온다고 알린다
        if(bgmAudio!==audio)return;
        setStatus("⚠️ 이 브라우저에서는 배경음악 재생이 안 돼요 (효과음은 나와요)");
      };
      // 자동재생 정책: 첫 터치/클릭 뒤에만 성공한다. 실패하면 다음 터치(unlock)에서 재시도.
      const p=audio.play();
      if(p&&p.catch)p.catch(()=>{});
      preloadBgm();
    }).catch(()=>{
      if(gen!==bgmGen)return;
      setStatus("⚠️ 배경음악 파일을 불러오지 못했어요 (효과음은 나와요)");
    });
  }
  function stopBgm(){bgmGen++;if(bgmAudio&&!bgmAudio.paused)bgmAudio.pause();} // 로딩 중인 곡 재생도 취소
  function clearMediaSession(){ // 안드로이드 미디어 알림에 "재생 중"이 남지 않게 세션 자체를 지운다
    try{if(typeof navigator!=="undefined"&&navigator.mediaSession){
      navigator.mediaSession.playbackState="none";navigator.mediaSession.metadata=null;
      ["play","pause","stop"].forEach(a=>{try{navigator.mediaSession.setActionHandler(a,null);}catch(e){}});
    }}catch(e){}
  }
  // 화면 이탈(숨김/pagehide/blur/freeze): pause만 하면 미디어 알림이 남고
  // 다른 탭/PWA 인스턴스와 겹쳐 어디서 나는지 알 수 없어, 위치만 저장하고
  // 오디오 요소와 미디어 세션을 완전히 해제한다. 복귀 시 같은 위치에서 새로 만든다.
  function suspendAudio(){
    pageActive=false;bgmGen++;cancelDemo();cancelAllVoices(); // 예약 SFX가 복귀 때 몰려 나오지 않게
    if(bgmAudio){bgmResumeAt=bgmAudio.currentTime||0;bgmResumeTrack=bgmAudioTrackId;}
    disposeBgmAudio();clearMediaSession();
    if(ctx&&ctx.state!=="suspended"&&ctx.state!=="closed"){const r=ctx.suspend();if(r&&r.catch)r.catch(()=>{});}
  }
  function claimBgmInstance(){ // 탭+PWA 중복 실행 시 마지막으로 누른 화면만 재생
    bgmSuppressed=false;
    try{if(bgmChannel)bgmChannel.postMessage({type:"hp-bgm-claim",id:instanceId});}catch(e){}
  }
  // 복귀(보임/pageshow/focus): 사용자가 켜둔 경우에만, 멈췄던 위치에서 재개한다.
  function resumeAudio(){
    if(pageHidden())return;
    pageActive=true;claimBgmInstance();
    if(prefs.bgm)startBgm();
    else if(prefs.sfx)ensure();
  }
  function playTrack(id){
    claimBgmInstance();bgmResumeAt=0;bgmResumeTrack=null;
    prefs.bgmTrack=trackById(id).id;
    if(!prefs.bgm)prefs.bgm=true;
    savePrefs();refresh();startBgm();
    const tr=trackById(prefs.bgmTrack);
    setStatus("🎧 "+tr.title+" 재생 중 — "+tr.artist+" · "+tr.genre+", "+tr.mood);
  }
  function nextTrack(){
    const i=TRACKS.findIndex(t=>t.id===prefs.bgmTrack);
    playTrack(TRACKS[(i+1)%TRACKS.length].id);
  }
  function refresh(){
    const b=$("bgmBtn"),s=$("sfxBtn"),t=$("sfxStyleBtn"),bs=$("bgmStyleBtn");
    if(bs)bs.textContent=prefs.bgm?"🎶 곡 목록":"🎶 곡 켜기";
    TRACKS.forEach((t,i)=>{const el=$("trackBtn"+i);if(el)el.setAttribute("aria-pressed",String(prefs.bgm&&t.id===prefs.bgmTrack));});
    const sh=$("bgmShuffleBtn");if(sh){sh.setAttribute("aria-pressed",String(prefs.bgmShuffle));sh.textContent=prefs.bgmShuffle?"🔀 랜덤 재생 중":"🔀 랜덤 재생";}
    if(b){b.textContent=prefs.bgm?"🎵 BGM 끄기":"🎵 BGM 켜기";b.setAttribute("aria-pressed",String(prefs.bgm));b.setAttribute("aria-label",prefs.bgm?"배경음악 끄기":"배경음악 켜기");}
    if(s){s.textContent=prefs.sfx?"🔊 효과 끄기":"🔊 효과 켜기";s.setAttribute("aria-pressed",String(prefs.sfx));s.setAttribute("aria-label",prefs.sfx?"효과음 끄기":"효과음 켜기");}
    if(t){const lbl={v3:"🎛 효과음 v3",new:"🎛 효과음 v2",old:"🎛 옛 효과음"}[prefs.sfxStyle];t.textContent=lbl;t.setAttribute("aria-pressed",String(prefs.sfxStyle==="v3"));t.setAttribute("aria-label","현재 "+lbl+", 눌러서 효과음 버전 바꾸기 (v3/v2/옛날 순환)");}
  }
  function toggle(kind){
    prefs[kind]=!prefs[kind];savePrefs();refresh();
    if(kind==="bgm"){if(prefs.bgm)startBgm();else stopBgm();}
    if(kind==="sfx"&&!prefs.sfx){cancelDemo();cancelAllVoices(); // 예약 보이스까지 취소: 다시 켜도 옛 소리가 새지 않는다
      if(ctx&&sfxGain){const t=ctx.currentTime;sfxGain.gain.cancelScheduledValues(t);sfxGain.gain.setTargetAtTime(0,t,0.01);}
    }
    if(kind==="sfx"&&prefs.sfx){ensure();restoreSfxGain();play("path");}
    setStatus(kind==="bgm"?(prefs.bgm?"🎵 "+trackById(prefs.bgmTrack).title+" 재생 중":"🎵 배경음악을 껐어요"):(prefs.sfx?"🔊 효과음을 켰어요":"🔊 효과음을 껐어요"));
  }
  function toggleStyle(){
    prefs.sfxStyle={v3:"new",new:"old",old:"v3"}[prefs.sfxStyle];
    if(!prefs.sfx)prefs.sfx=true; // 비교하려면 소리가 나야 하니 같이 켠다
    savePrefs();refresh();ensure();restoreSfxGain();
    // 짧은 시연: 출동 → 먹기 콤보 → 볼빵빵 (옛 모드에선 출동 무음, 먹기 단음)
    cancelDemo();const gen=demoGen;
    play("dispatch");
    [[220,"pickup",{load:3,cap:10,color:"G"}],[380,"pickup",{load:6,cap:10,color:"R",pan:.3}],[560,"full",{}]]
      .forEach(([ms,n,o])=>demoTimers.push(setTimeout(()=>{if(gen===demoGen)play(n,o);},ms)));
    setStatus({v3:"🎛 효과음 v3예요. 해씨 크런치·코인 샤워를 들어보세요",
      new:"🎛 효과음 v2예요. 같은 순서로 비교해 보세요",
      old:"🎛 옛 효과음이에요. 같은 순서로 비교해 보세요"}[prefs.sfxStyle]);
  }
  function init(){
    refresh();
    $("bgmBtn").onclick=()=>toggle("bgm");
    const bs=$("bgmStyleBtn"),panel=$("bgmPanel");
    if(bs)bs.onclick=()=>{if(panel)panel.hidden=!panel.hidden;};
    if(panel)panel.addEventListener("click",e=>{const btn=e.target.closest(".bgmTrackBtn[data-track]");if(btn)playTrack(btn.dataset.track);}); // 이벤트 위임: 곡 수/버튼 순서와 무관하게 클릭
    const nb=$("bgmNextBtn");if(nb)nb.onclick=nextTrack;
    const sh=$("bgmShuffleBtn");if(sh)sh.onclick=()=>{
      prefs.bgmShuffle=!prefs.bgmShuffle;
      if(prefs.bgmShuffle&&!prefs.bgm)prefs.bgm=true;
      savePrefs();refresh();if(prefs.bgm)startBgm();preloadBgm();
      setStatus(prefs.bgmShuffle?"🔀 랜덤 재생을 켰어요. 곡이 끝나면 다음 곡이 나와요":"🔀 랜덤 재생을 껐어요. 지금 곡이 반복돼요");
    };
    const cb=$("bgmCloseBtn");if(cb)cb.onclick=()=>{if(panel)panel.hidden=true;};document.addEventListener&&document.addEventListener("keydown",e=>{if(e.key==="Escape"&&panel&&!panel.hidden)panel.hidden=true;});
    $("sfxBtn").onclick=()=>toggle("sfx");
    const t=$("sfxStyleBtn");if(t)t.onclick=toggleStyle;
    // 버튼 클릭음 (힌트/출동은 전용 소리가 있어 제외)
    const clickMap={undoBtn:"undo",shuffleBtn:"shuffle",speedBtn:"speedup"};
    ["undoBtn","pauseBtn","speedBtn","pickupBtn","shuffleBtn","resetBtn","nextBtn",
     "collectionBtn","levelBtn","dressBtn","dailyBtn","statsBtn","tutorialOk"].forEach(id=>{
      const el=$(id);
      if(el&&el.addEventListener)el.addEventListener("click",()=>play(clickMap[id]||"click"));
    });
    // 자동재생 정책: 첫 터치 뒤에야 소리가 난다. once로 소비하면 컨텍스트가
    // interrupted로 멈춘 뒤 다시 깨울 기회가 없어 매 터치마다 확인한다.
    const unlock=()=>{
      if(pageHidden())return;
      pageActive=true;claimBgmInstance(); // 화면을 직접 누른 경우에만 활성으로 본다
      if(prefs.bgm){if(!bgmAudio||bgmAudio.paused||!ctx||ctx.state!=="running")startBgm();}
      else if(prefs.sfx)ensure();
    };
    document.addEventListener&&document.addEventListener("pointerdown",unlock);
    // 게임 화면을 닫거나 벗어나면 음악이 계속 나오지 않게 확실히 멈춘다
    document.addEventListener&&document.addEventListener("visibilitychange",()=>{
      if(document.hidden)suspendAudio();
      else resumeAudio();
    });
    if(typeof window!=="undefined"&&window.addEventListener){
      window.addEventListener("pagehide",suspendAudio);
      window.addEventListener("pageshow",resumeAudio);
      window.addEventListener("blur",suspendAudio);
      window.addEventListener("focus",resumeAudio);
      window.addEventListener("beforeunload",suspendAudio);
      if(document.addEventListener)document.addEventListener("freeze",suspendAudio);
    }
    try{ // 다른 탭/PWA가 재생을 가져가면 이쪽은 즉시 해제 (어디서 나는지 모르는 재생 방지)
      if(typeof BroadcastChannel!=="undefined"){
        bgmChannel=new BroadcastChannel("hamster-pop-bgm");
        bgmChannel.onmessage=e=>{const d=e&&e.data;
          if(d&&d.type==="hp-bgm-claim"&&d.id!==instanceId){bgmSuppressed=true;suspendAudio();}};
      }
    }catch(e){}
    // 이벤트를 놓치는 경우(안드로이드 PWA 종료 등) 대비 감시: 숨김인데 재생 중이면 해제
    if(typeof setInterval==="function")setInterval(()=>{if(pageHidden()&&bgmAudio)suspendAudio();},1000);
  }
  return {init,play,get prefs(){return {...prefs};},debug(){return {ctxState:ctx?ctx.state:null,bgmVolume:bgmAudio?bgmAudio.volume:null,bgmPlaying:!!(bgmAudio&&!bgmAudio.paused),bgmTrack:prefs.bgmTrack,bgmAudioTrackId,bgmLoop:bgmAudio?bgmAudio.loop:null,pageActive,voices:activeVoices.size};}};
})();
function frame(ts){
  requestAnimationFrame(frame);
  if(edgesDirty&&g){edgesDirty=false;if(g.display)drawSceneCellEdges();drawLockRegions();}
  if(lastTs===null)lastTs=ts;
  const dt=Math.min(0.05,(ts-lastTs)/1000);lastTs=ts;
  if(previewColors&&previewExpiresAt&&performance.now()>previewExpiresAt)clearPreview(); // 일시정지/changed와 무관하게 만료
  if(paused||!g){specialStuckSince=0;for(const r of runners)if(r.phase==="wait"&&r.waitSince)r.waitSince+=dt*1000;return;}
  checkSpecialRecommend();
  spawnTimer-=dt;
  if(spawnTimer<=0){spawnStep();spawnTimer=((g.tier?g.tier.spawnMs:90)/1000)/speed;drawItems();}
  let changed=false;
  for(const r of [...runners]){
    if(r.phase==="wait"){
      // 덜 찬 볼로는 귀환하지 않는다. 길이 열리면 이어서 먹고, 다 차거나 집 몫이 끝나면 귀환.
      // 대기 중에는 그림 위가 아니라 보드 아래 대기 띠에 주차한다.
      const park=parkPos(r);
      if(r.px===undefined){const pos=posAt(r.line,r.len);r.px=pos.x;r.py=pos.y;}
      r.px+=(park.x-r.px)*0.14;r.py+=(park.y-r.py)*0.14;
      r.el.style.left=r.px+"px";r.el.style.top=(r.py-Math.abs(Math.sin(Date.now()/180))*2)+"px";
      if(!r.waitRetry||Date.now()>=r.waitRetry){
        r.waitRetry=Date.now()+250;
        const next=nextTargetFor(r);
        if(next&&next!=="wait"){
          reserved.add(next.cell);r.target=next.cell;r.path=next.path;r.to=arenaPos(next.cell);
          r.line=polyline([{x:r.px,y:r.py},...next.path.map(pt=>gridPos(pt.x,pt.y))]);r.len=r.line.len;r.dist=0;r.phase="go";r.px=undefined;r.py=undefined;refreshRunnerSVG(r);
        }else if(next===null){
          r.phase="back";refreshRunnerSVG(r);
          r.line=polyline([{x:r.px,y:r.py},holePos()]);r.len=r.line.len;r.dist=0;r.px=undefined;r.py=undefined;
        }else if(r.special&&Date.now()-(r.waitSince||0)>4000){
          // 특별 모찌는 덜 차도 영구 대기하지 않고 들고 있는 만큼 귀환한다
          r.phase="back";refreshRunnerSVG(r);
          r.line=polyline([{x:r.px,y:r.py},holePos()]);r.len=r.line.len;r.dist=0;r.px=undefined;r.py=undefined;
        }else if(Date.now()-(r.waitSince||0)>6000&&!runners.some(x=>x.phase==="go")){
          // v4.4: 덜 찬 채 귀환하면 남은 수가 용량 미만이 돼 영구히 막힌다(2/8 오류).
          // 귀환시키지 않고 복구 수단(되돌리기 등)을 안내한다.
          if(!r.stuckTold){r.stuckTold=true;SoundFX.play("stuck");setStatus("길이 막혔어요. ↩ 되돌리기나 🔄 다시로 빠져나올 수 있어요");}
        }
      }
      continue;
    }
    r.dist+=dt*(r.special?SPECIAL_MOCHI_SPEED:HP2.cheekSpeed(r.cap,r.load)*speed); // 특별모찌는 일반보다 느린 고정 속도 (2배속에서도 느리게)
    const pos=posAt(r.line,r.dist);
    const x=pos.x,y=pos.y-Math.abs(Math.sin(r.dist*0.11))*3; // 종종걸음: 작고 잦은 바운스
    r.el.style.left=x+"px";r.el.style.top=y+"px";
    if(Math.abs(pos.dx)>0.5){const facing=pos.dx<0?-1:1;if(r.facing!==facing){r.facing=facing;const fg=r.el.querySelector(".runnerFacing");if(fg)fg.setAttribute("transform",`translate(28 0) scale(${facing} 1) translate(-28 0)`);}}
    // 발자국: 일정 거리마다 좌우 번갈아 찍고 잠깐 남았다 사라진다
    if(!r.special&&r.dist-(r.lastStep||0)>16&&footprints.length<50){
      r.lastStep=r.dist;r.stepSide=-(r.stepSide||1);
      const ang=Math.atan2(pos.dy,pos.dx);
      const fp=document.createElement("div");fp.className="footprint";
      fp.style.left=(x+Math.cos(ang+Math.PI/2)*4*r.stepSide)+"px";
      fp.style.top=(y+20+Math.sin(ang+Math.PI/2)*4*r.stepSide)+"px";
      fp.style.transform=`rotate(${ang}rad)`;
      $("fx").appendChild(fp);footprints.push(fp);
      setTimeout(()=>{fp.remove();footprints=footprints.filter(e=>e!==fp);},1300);
    }
    r.trail-=dt; if(r.trail<=0){
      if(r.special){r.trail=0.03;rainbowTrail(x,y,pos.dx,pos.dy,r);
        r.sparkle=(r.sparkle||0)-0.045;if(r.sparkle<=0){r.sparkle=0.36;SoundFX.play("specialSparkle");}}
      else{r.trail=0.16;if(particles.length<55)burst(x,y+20,"#d9b078",2);}} // 발밑 먼지 / 특별모찌 무지개 동선
    if(r.dist>=r.len){
      if(r.phase==="go"){
        // 볼에 먹이 하나 넣기
        const box=g.slots.find(b=>b&&b.id===r.slotId);
        let obChanged=[];const prevObs=g.obstacles?g.obstacles.slice():null;
        const eatPan=((r.target%HP2.W)/HP2.W)*1.6-.8;
        if(g.layers){g.layers[r.target]--;if(g.layers[r.target]<=0){g.board[r.target]=null;obChanged=HP2.onCellCleared(g,r.target);}}
        else{g.board[r.target]=null;obChanged=HP2.onCellCleared(g,r.target);}
        if(obChanged.length){obChanged.forEach(ci=>clearCell(ci));colsDirty=true;
          if(prevObs){let iceHit=false,qHit=false,numLeft=null;
            for(const ci of obChanged){const pv=prevObs[ci],nv=g.obstacles[ci];
              if(pv==="ice"&&!nv)iceHit=true;
              else if(pv==="q"&&!nv)qHit=true;
              else if(typeof pv==="number")numLeft=nv===null?0:nv;}
            if(iceHit)SoundFX.play("ice",{pan:eatPan});
            if(qHit)SoundFX.play("reveal",{pan:eatPan});
            if(numLeft!==null)SoundFX.play("numtick",{left:numLeft,pan:eatPan});}
          if(!obstacleTold){obstacleTold=true;setStatus("주변을 지우면 얼음이 녹고 잠긴 조각이 열려요!");}}
        if(box&&box.left>0)box.left--;
        r.load++;SoundFX.play("pickup",{load:r.load,cap:r.cap,color:r.color,pan:eatPan});
        reserved.delete(r.target);clearCell(r.target);colsDirty=true;progressDirty=true; // 먹을 때마다 진행도 갱신 예약
        refreshRunnerSVG(r);
        burst(r.to.x,r.to.y,COLORS[r.color],4);
        if(r.special)rainbowBurst(r.to.x,r.to.y-8,7);
        popRing(r.to.x,r.to.y,g.board[r.target]?"#ffffff":COLORS[r.color]);
        if(r.load>=r.cap){ // 볼 가득 팝 연출
          r.frontUntil=Date.now()+300;refreshRunnerSVG(r);setTimeout(()=>{if(runners.includes(r))refreshRunnerSVG(r);},320);r.el.classList.remove("cheekpop");void r.el.offsetWidth;r.el.classList.add("cheekpop");
          SoundFX.play("full",{pan:eatPan});popRing(r.to.x,r.to.y,"#ffd23f");floatNum(r.to.x,r.to.y-14,"볼 빵빵! 🐹");
          save=HP2.bumpStat(save,"cheekPops",1);persist();
        }
        if(!g.board[r.target])checkPathOpened(); // 칸이 비워졌을 때만 길 열림 검사 (성능)
        const next=nextTargetFor(r);
        if(next==="wait"){
          r.phase="wait";r.waitSince=Date.now();r.dist=r.len;r.px=pos.x;r.py=pos.y;refreshRunnerSVG(r);
          setStatus(`볼이 덜 찼어요. ${NAMES[r.color]} 햄스터가 길이 열리길 기다려요 🐹`);finishCheck();
        }else if(next){
          reserved.add(next.cell);
          r.target=next.cell;r.path=next.path;r.to=arenaPos(next.cell);
          r.line=polyline(next.path.map(pt=>gridPos(pt.x,pt.y)));
          r.len=r.line.len;r.dist=0;
        }else{
          // 볼이 가득 찼거나 더 닿는 먹이가 없으면 구멍으로 돌아간다
          r.phase="back";refreshRunnerSVG(r); // 귀환 시작부터 볼빵빵 정면샷, 구멍 도착까지 유지
          const backPath=HP2.findPathToHole(g.board,r.target,g.mode);
          const pts=backPath?backPath.map(pt=>gridPos(pt.x,pt.y)):[arenaPos(r.target)];
          pts.push(holePos());
          r.line=polyline(pts);r.len=r.line.len;r.dist=0;
          if(r.load>=r.cap)setStatus(`볼이 빵빵해요! ${NAMES[r.color]} 햄스터 ${r.load}개 들고 돌아와요`);
        }
      }else{
        r.el.remove();runners=runners.filter(x=>x!==r);changed=true;
        addStreak(r.load); // 구멍으로 귀환한 블록 수 — 팝업과 카운터가 같은 숫자를 쓴다
        if(r.special){HP2.reduceSpecialColorDemand(g,r.color,r.load); // 먹은 만큼 그 색 수요 차감 (고아/부족 방지)
          SoundFX.play("specialReturn");banner("✨ 특별 모찌, 고마워!");
          const hh=holePos();rainbowBurst(hh.x,hh.y,28);popRing(hh.x,hh.y,"#ff6b9d");}
        else SoundFX.play("return",{combo:Math.ceil(streakBlocks/15),load:r.load});
        // 연속 귀환 블록 수 최고 기록 저장
        if(streakBlocks>(save.stats.bestReturnStreak||0)){save=HP2.bumpStat(save,"bestReturnStreak",streakBlocks);persist();}
        const hole=$("hole");hole.classList.add("gulp");setTimeout(()=>hole.classList.remove("gulp"),130);
        {const h=holePos();floatNum(h.x,h.y-22,"+"+r.load+" 🐹");burst(h.x,h.y,COLORS[r.color],Math.min(10,3+r.load));}
        // 상자 완료 시 대기 칸 비우기
        const s=g.slots.findIndex(box=>box&&box.id===r.slotId);
        if(s>=0&&g.slots[s].left<=0&&!runners.some(x=>x.slotId===r.slotId)){
          const doneBox=g.slots[s];
          setStatus("상자 완료! 다음 상자를 고르세요");
          const h=holePos();burst(h.x,h.y,COLORS[r.color],14);popRing(h.x,h.y,"#ffd23f");
          if(doneBox.pair){
            pairDone[doneBox.pair]=pairDone[doneBox.pair]||[];
            if(!pairDone[doneBox.pair].includes(doneBox.id))pairDone[doneBox.pair].push(doneBox.id);
            if(pairDone[doneBox.pair].length>=2){
              banner("짝꿍 완료 🎀");SoundFX.play("pair");setStatus("🎀 짝꿍 완료! 두 칸이 비었어요");
              burst(h.x,h.y,"#ff8fb3",22);burst(h.x,h.y,"#ffc7d9",16);popRing(h.x,h.y,"#ff8fb3");
              delete pairDone[doneBox.pair];
            }else{SoundFX.play("houseDone");setStatus("🎀 짝꿍 한쪽 완료! 다른 쪽도 힘내요");}
          }else SoundFX.play("houseDone");
        }
        releaseStuckSlots();
      }
    }
  }
  for(const p of [...particles]){
    p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.grav===undefined?320:p.grav)*dt;
    if(!p.line){p.el.style.left=p.x+"px";p.el.style.top=p.y+"px";}p.el.style.opacity=p.fade?Math.max(0,Math.min(1,p.life/(p.fade*0.6))):Math.max(0,p.life*2);
    if(p.life<=0){p.el.remove();particles=particles.filter(x=>x!==p);}
  }
  if(changed){drawAll();finishCheck();checkPathOpened();} // 슬롯이 비면 길 안내 재평가
  else{
    const nowMs=performance.now();
    if(runners.length&&nowMs-lastSlotsDraw>260){lastSlotsDraw=nowMs;drawSlots();}
    if(colsDirty&&nowMs-lastColsDraw>320){lastColsDraw=nowMs;colsDirty=false;drawCols();}
    // 진행도 바는 처음부터 끝까지 먹을 때마다 차오르게 (2026-12-26 검토:
    // 기존에는 출동/귀환 때만 drawAll로 갱신돼 먹는 동안 멈춰 보였음)
    if(progressDirty&&nowMs-lastProgressDraw>100){lastProgressDraw=nowMs;progressDirty=false;drawProgress();}
    if(previewColors&&previewDirty&&nowMs-lastPreviewDraw>240){lastPreviewDraw=nowMs;previewDirty=false;drawBoard();}
  }
  if(streakPopupAt&&performance.now()-streakPopupAt>1700){streakPopupAt=0;$("combo").classList.remove("show");} // 팝업만 사라지고 연속 숫자는 유지
  if(performance.now()<linkAnimUntil)drawRibbonLinks();
}
$("hintBtn").onclick=()=>{
  // v5.2: 눌렀는데 아무 반응 없어 보이던 문제 수정 — 어떤 경우에도 배너+문구로
  // 즉시 반응하고, 추천 집은 💡 여기! 배지+강한 펄스로 표시한다.
  // 힌트 문구는 5초간 다른 상태 문구에 덮이지 않는다.
  const say=(t,b)=>{hintStatusUntil=performance.now()+5000;setStatus(t,true);banner(b||t);};
  if(paused){SoundFX.play("denied");say("💡 일시정지 중이에요. 계속을 눌러주세요");return;}
  if(items.hint<=0){SoundFX.play("denied");say("💡 힌트를 다 썼어요");return;}
  if(!g||!g.cols.some(c=>c.length)){say("💡 보낼 집이 없어요");return;}
  const pick=HP2.chooseHint(g,accessibleCounts(),{reserveLast:true});
  if(pick.col>=0){
    SoundFX.play("hint");
    hintedCol=pick.col;items.hint--;
    {const colors=new Set([pick.box.c]);
     if(pick.box.pair){const p=g.cols.find(c=>c[0]&&c[0].id===pick.box.partner);if(p)colors.add(p[0].c);}
     showPreview(colors,false,2500);}
    hintedPartnerCol=pick.box.pair?g.cols.findIndex(c=>c[0]&&c[0].id===pick.box.partner):-1;
    say(pick.reason==="open"
      ?`💡 ${NAMES[pick.box.c]} 집부터 열어 뒤를 드러내세요 (여유칸 1개 남기기)`
      :`💡 ${NAMES[pick.box.c]} 볼주머니 ${pick.box.cap}개 집${pick.box.pair?" 🎀 짝꿍과 함께":""}부터 보내세요`,
      `💡 ${NAMES[pick.box.c]} 집 여기!`);
  }else{
    SoundFX.play("denied");
    hintedCol=-1;hintedPartnerCol=-1;
    if(pick.reason==="wait-eat")say("💡 지금은 기다리세요. 대기 집이 길을 여는 중이에요 (힌트 안 줄어요)","💡 지금은 기다리세요");
    else if(pick.reason==="wait-reserve")say("💡 마지막 여유칸을 채우면 막혀요. 되돌리기/집어내기를 권합니다");
    else if(pick.reason==="pair-slots")say("💡 🎀 짝꿍 차례예요. 대기칸 2개를 비우세요");
    else if(pick.reason==="pair-wait")say("💡 🎀 짝꿍 열 앞 집부터 보내세요");
    else say("💡 대기 칸이 막혔어요. 되돌리기를 권합니다");
  }
  drawCols();drawItems();
};
$("undoBtn").onclick=()=>{if(!history.length||runners.some(r=>r.phase!=="wait"))return;breakStreak("되돌리기 사용");restore(history.pop());hintedCol=-1;setStatus("되돌렸어요");drawAll();finishCheck();};
$("pauseBtn").onclick=()=>{paused=!paused;$("pauseBtn").textContent=paused?"▶ 계속":"⏸ 일시정지";drawCols();if(!paused)checkPathOpened();};
$("speedBtn").onclick=()=>{speed=speed===1?2:1;persist();setStatus(speed===2?"⏩ 2배속 ON! 귀환이 빨라져 연속 귀환도 빨리 쌓여요 (실수하면 끊겨요)":"2배속 OFF");drawAll();drawStreak();};
$("pickupBtn").onclick=()=>{
  if(paused||items.pickup<=0)return;
  pickMode=!pickMode;
  setStatus(pickMode?"🏠 되돌릴 대기 집을 누르세요 (왕복 중인 집은 제외)":"집어내기 취소");
  drawSlots();drawItems();
};
function usePickup(slotIdx){
  if(!pickMode||items.pickup<=0)return;
  const box=g.slots[slotIdx];
  if(!slotPickable(box)){setStatus("그 집은 지금 집어낼 수 없어요");return;}
  history.push(snapshot());if(history.length>60)history.shift();
  if(HP2.pickup(g,slotIdx)){
    items.pickup--;pickMode=false;hintedCol=-1;breakStreak("집어내기 사용");
    banner("🏠 집어냈어요!");setStatus(`${NAMES[box.c]} 집을 열 맨 앞으로 되돌렸어요`);
  }else{history.pop();setStatus("집어낼 수 없어요");}
  drawAll();finishCheck();checkPathOpened();
}
$("shuffleBtn").onclick=()=>{
  if(paused||items.shuffle<=0||runners.length)return;
  history.push(snapshot());if(history.length>60)history.shift();
  if(HP2.shuffleFronts(g)){
    items.shuffle--;hintedCol=-1;breakStreak("섞기 사용");
    banner("🔀 섞었어요!");setStatus("맨 앞 집들의 자리를 바꿨어요");
  }else{history.pop();setStatus("지금은 섞어도 클리어가 보장되지 않아 섞지 않았어요");}
  drawAll();finishCheck();checkPathOpened();
};
$("specialBtn").onclick=()=>launchSpecialMochi();
$("resetBtn").onclick=()=>setup();
$("nextBtn").onclick=()=>{if(dailyDate){dailyDate=null;}else{level++;}persist();setup();};
$("collectionBtn").onclick=showCollection;
$("levelBtn").onclick=showLevelSelect;
$("dressBtn").onclick=showDress;
$("dailyBtn").onclick=startDaily;
$("statsBtn").onclick=showStats;
$("tutorialOk").onclick=()=>dismissTutorial(true);
$("tutorialSkip").onclick=()=>dismissTutorial(false);
$("helpBtn").onclick=()=>{showTutorial();};
$("overlay").addEventListener("click",e=>{if(e.target.id==="overlay")closeOverlay();});
window.addEventListener("pointerdown",e=>{pointerIsDown=true;
  const pid=e.pointerId??"mouse";
  if(!activePointers.has(pid))activePointers.set(pid,{seq:++pointerSeq,col:-1,timer:null});
  if(previewColors&&!previewHold)clearPreview();},true);
["pointerup","pointercancel"].forEach(ev=>window.addEventListener(ev,e=>{
  const pid=e.pointerId??"mouse",entry=activePointers.get(pid);
  if(entry){if(entry.timer)clearTimeout(entry.timer);releaseClickSuppress(entry.col,pid);activePointers.delete(pid);}
  pointerIsDown=activePointers.size>0;
  if(previewColors&&previewHold&&previewOwnerId===pid)clearPreview();},true));
function resetPointers(){activePointers.forEach(en=>{if(en.timer)clearTimeout(en.timer);});
  activePointers.clear();pointerIsDown=false;suppressClickCols.clear();clearPreview();}
window.addEventListener("blur",resetPointers);
document.addEventListener("visibilitychange",()=>{if(document.hidden)resetPointers();});
document.querySelectorAll("[data-shortcut]").forEach(b=>{b.onclick=()=>{level=+b.dataset.shortcut;dailyDate=null;paused=false;const w=$("shortcutWrap");if(w)w.open=false;persist();setup();};});
function markShortcut(){document.querySelectorAll("[data-shortcut]").forEach(b=>b.classList.toggle("cur",+b.dataset.shortcut===level&&!dailyDate));}
window.addEventListener("resize",()=>{rectCache=null;resize();drawBoard();drawRibbonLinks();});
if(window.visualViewport)visualViewport.addEventListener("resize",()=>{rectCache=null;resize();drawBoard();drawRibbonLinks();});
const scw=$("shortcutWrap");if(scw)scw.addEventListener("toggle",()=>{rectCache=null;resize();drawBoard();drawRibbonLinks();});
$("bonusModeBtn").onclick=()=>{bonusMode=!bonusMode;streakBlocks=0;guideNextStreak=tierAt(STREAK_TIERS[0]);showCombo();
  try{localStorage.setItem("hpDemoBonusMode",bonusMode?"bonus":"test");}catch(e){}
  clearPreview();drawStreak();drawItems();drawCols();
  setStatus(bonusMode?"🎁 보너스 모드: 연속 귀환이 쌓이면 추천·가능 개수·미리보기·블랙처리가 차례로 열려요":"🧪 마스터 모드 켜짐: 추천·가능 개수·미리보기 켜짐 · 블랙처리는 일반 규칙대로 · ✨ 특별 모찌 ∞ 잠금해제",true);};
window.__hpLevel=()=>level;window.__hpSetup=()=>{if(!dailyDate)setup();}; // 오늘의 판 진행 중 늦은 청크가 리셋 금지
SoundFX.init();resize();
loadSceneChunk(Math.floor(level/25)*25).then(()=>{
  window.__hpBooted=true;setup();resize();drawBoard();
  const rest=[0,25,50,75].filter(s=>s!==Math.floor(level/25)*25);
  const idle=window.requestIdleCallback||(fn=>setTimeout(fn,1500));
  idle(()=>{let i=0;const next=()=>{if(i<rest.length)loadSceneChunk(rest[i++]).then(()=>setTimeout(next,300));};next();});
});
/* 집/대기칸이 채워지며 보드 영역이 줄어들면 캔버스를 다시 맞춘다 (그림 넘침 방지) */
if(typeof ResizeObserver!=="undefined"){
  let lastBW=0,lastBH=0;
  new ResizeObserver(es=>{
    const r=es[0].contentRect;
    if(Math.abs(r.width-lastBW)<1&&Math.abs(r.height-lastBH)<1)return;
    lastBW=r.width;lastBH=r.height;
    rectCache=null;resize();drawBoard();drawRibbonLinks();
  }).observe($("boardWrap"));
}
requestAnimationFrame(frame);
}