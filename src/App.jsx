import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Github, Linkedin, Mail, Menu as MenuIcon, X, ChevronRight } from 'lucide-react';
import { profile, projects, skills, milestones, openSource, devLog } from './data/portfolio.js';

const pages = [
  ['ABOUT', '/about'], ['EXPERIENCE', '/career'], ['SKILLS', '/skills'], ['PROJECTS', '/projects'],
  ['OPEN SOURCE', '/opensource'], ['TROPHIES', '/achievements'], ['BOOKS', '/books'], ['DEV LOG', '/blog'], ['CONTACT', '/contact'],
];

const worldDestinations = [
  ['ABOUT', '/about'], ['PROJECTS', '/projects'], ['OPEN SOURCE', '/opensource'],
  ['ACHIEVEMENTS', '/achievements'], ['CONTACT', '/contact'],
];

function PixelWorld({ onNavigate }) {
  const canvasRef = useRef(null);
  const trackRef = useRef(null);
  const [dialogue, setDialogue] = useState('Incoming! Your rocket is approaching the Server Forge...');
  const [progress, setProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentLandmark, setCurrentLandmark] = useState(0);
  const [introMode,setIntroMode]=useState('arrival');
  const introSkipRef=useRef(false);
  const snapRef=useRef(false);
  const snapStartedRef=useRef(0);
  const launchQuest=()=>{introSkipRef.current=true;snapRef.current=true;snapStartedRef.current=performance.now();setIntroMode('snap');window.setTimeout(()=>{snapRef.current=false;setIntroMode('done');},1050);};
  const skipIntro=()=>{introSkipRef.current=true;snapRef.current=false;setIntroMode('done');setDialogue('Welcome to the Server Forge. Scroll to travel or choose a landmark.');};
  const worldName = 'WORLD 1 · THE SERVER FORGE';
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const W = 960, H = 430;
    canvas.width = W; canvas.height = H;
    const player = { x: 112, y: 0, frame: 0 };
    const objects = [
      { x: 205, label: 'ABOUT', message: 'A little about the person behind the keyboard.', path: '/about', color: '#e4a34c' },
      { x: 385, label: 'PROJECTS', message: 'The things I have been building and experimenting with.', path: '/projects', color: '#8ab9db' },
      { x: 565, label: 'OPEN SOURCE', message: 'Code is better when it is shared. See my open-source work.', path: '/opensource', color: '#9acb9a' },
      { x: 745, label: 'ACHIEVEMENTS', message: 'A few milestones from the journey so far.', path: '/achievements', color: '#d8ae70' },
      { x: 885, label: 'CONTACT', message: 'Want to build something together? Find me here.', path: '/contact', color: '#d88b80' },
    ];
    const stars = Array.from({length:130},(_,i)=>({x:(i*173)%W,y:(i*83)%245,s:i%9===0?3:2,a:.35+(i%5)*.12}));
    const buildings = Array.from({length:26},(_,i)=>({x:i*42-5,w:28+(i%4)*8,h:65+(i*37)%145,shade:i%3}));
    let raf=0, camera=0, near=-1, hovered=-1, travel=0, displayTravel=0, walkPhase=0, lastArea=-1, lastAnnouncedArea=-1, completed=new Set(), clickBurst=null, clickTimer=0, introTimer=0, previousFrameTime=0, chapterTransitionStarted=0;
    let introStarted=0;
    const zoom=1.55;
    let verticalOffset=0;

    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
    const text=(value,x,y,size=10,color='#f1e8e5',align='left')=>{ctx.fillStyle=color;ctx.font=`bold ${size}px monospace`;ctx.textAlign=align;ctx.fillText(value,x,y);ctx.textAlign='left';};
    const drawHero=(x,y,frame,resting)=>{
      ctx.save();
      ctx.translate(Math.round(x),Math.round(y));
      const stride=resting?0:Math.sin(frame)*2.4;
      const bob=resting?Math.sin(performance.now()/360)*.65:Math.abs(Math.sin(frame))*1.1;
      ctx.translate(0,-bob);
      // Ground shadow keeps the explorer anchored to the pixel pavement.
      ctx.globalAlpha=.38;rect(-13,1,26,3,'#050609');ctx.globalAlpha=1;
      // Backpack and straps: a small field pack with a brass clasp.
      rect(-15,-34,7,20,'#49352e');rect(-17,-31,3,12,'#b8794a');
      rect(-14,-38,6,5,'#76513a');rect(-12,-29,3,8,'#d29a5b');
      // Legs, cuffs and sturdy boots animate independently for a readable walk.
      rect(-8,-13,7,12+stride,'#263342');rect(2,-13,7,12-stride,'#303b4b');
      rect(-9,-3+stride,9,4,'#8e3932');rect(1,-3-stride,10,4,'#8e3932');
      rect(-10,0+stride,11,4,'#191b22');rect(1,-stride,11,4,'#191b22');
      rect(-9,0+stride,6,1,'#d29a5b');rect(3,-1-stride,6,1,'#d29a5b');
      // Coat silhouette with dark outline, warm red panels and a high collar.
      rect(-13,-34,26,22,'#171b24');rect(-11,-33,22,19,'#a83b35');
      rect(-8,-32,16,16,'#c34b3e');rect(-3,-32,6,17,'#26313c');
      rect(-12,-17,24,4,'#202832');rect(-10,-14,20,2,'#d3a15e');
      rect(-3,-28,2,2,'#f4c879');rect(-3,-22,2,2,'#f4c879');
      // Arms swing with the stride; leather gloves and sleeve highlights.
      rect(-17,-32,5,14+stride,'#252c37');rect(12,-32,5,14-stride,'#252c37');
      rect(-17,-20+stride,5,4,'#d49a70');rect(12,-20-stride,5,4,'#d49a70');
      rect(-16,-30,3,7,'#d15a49');rect(13,-30,3,7,'#d15a49');
      // Neck, face and hair are layered to give the tiny sprite a clear silhouette.
      rect(-5,-39,10,7,'#b87557');rect(-9,-49,18,13,'#17171d');
      rect(-8,-47,16,11,'#d99b72');rect(-9,-45,3,7,'#b87557');
      rect(6,-45,3,7,'#b87557');rect(-7,-39,14,3,'#b87557');
      // Swept dark hair, side fringe and a subtle copper highlight.
      rect(-10,-51,20,5,'#17171d');rect(-9,-54,15,4,'#24202a');
      rect(4,-52,7,5,'#17171d');rect(-7,-50,8,3,'#41303a');
      rect(-5,-46,3,2,'#fff0d5');rect(4,-46,3,2,'#fff0d5');
      rect(-4,-45,2,2,'#28202a');rect(5,-45,2,2,'#28202a');
      rect(0,-41,3,1,'#8b4f42');
      // A short scarf and shoulder pin add a distinctive explorer identity.
      rect(-8,-36,16,4,'#e0b66f');rect(-2,-33,5,9,'#e0b66f');
      rect(8,-31,3,3,'#f3d18b');
      ctx.restore();
    };
    const draw=()=>{
      // Frame-rate independent easing keeps movement fluid across 60Hz and mobile displays.
      const now=performance.now();
      const frameDelta=previousFrameTime?Math.min(50,now-previousFrameTime):16.67;
      previousFrameTime=now;
      const previousDisplayTravel=displayTravel;
      const easing=1-Math.exp(-frameDelta/185);
      displayTravel+=(travel-displayTravel)*easing;
      if(Math.abs(travel-displayTravel)<.00012)displayTravel=travel;
      const travelDelta=Math.abs(displayTravel-previousDisplayTravel);
      const arrivalElapsed=introStarted?now-introStarted:-1;
      walkPhase+=travelDelta*1150;
      const isMoving=travelDelta>.00008;
      player.x=112+displayTravel*760;
      camera=Math.max(0,Math.min(W-W/zoom,player.x-W/(2*zoom)));
      verticalOffset=(H-H*zoom)/2;
      const scrollFocus=objects.reduce((best,o,i)=>Math.abs(o.x-player.x)<Math.abs(objects[best].x-player.x)?i:best,0);
      near=scrollFocus;
      if(scrollFocus!==lastArea){
        lastArea=scrollFocus;
        chapterTransitionStarted=now;
        setCurrentLandmark(scrollFocus);
      }
      // Announce the chapter when the explorer actually arrives. This is checked
      // every frame so the intro timer cannot leave the dialogue stuck behind.
      if((introSkipRef.current||arrivalElapsed>2500)&&scrollFocus!==lastAnnouncedArea){
        lastAnnouncedArea=scrollFocus;
        setDialogue(objects[scrollFocus].message);
      }
      ctx.clearRect(0,0,W,H);
      ctx.save();
      ctx.setTransform(zoom,0,0,zoom,-camera*zoom,verticalOffset);
      const landingElapsed=arrivalElapsed-2200;
      const shake=landingElapsed>=0&&landingElapsed<420?(1-landingElapsed/420)*3:0;
      if(shake>0)ctx.translate(Math.sin(performance.now()/19)*shake,Math.cos(performance.now()/23)*shake*.55);
      // The Server Forge: a storybook RPG environment with warm industrial light.
      // Every destination is staged as its own chapter slide, with a distinct atmosphere.
      const chapterSkies=[
        ['#24344a','#526276','#9a735b','#28232b'],
        ['#182e40','#36586b','#557b80','#18262d'],
        ['#202b42','#48516d','#7880a0','#252438'],
        ['#382b42','#76536a','#b27b69','#2c202e'],
        ['#18343b','#38666a','#8b8b73','#1b292d'],
      ][scrollFocus];
      const sky=ctx.createLinearGradient(0,0,0,H);
      sky.addColorStop(0,chapterSkies[0]);sky.addColorStop(.48,chapterSkies[1]);sky.addColorStop(.76,chapterSkies[2]);sky.addColorStop(1,chapterSkies[3]);
      ctx.fillStyle=sky;ctx.fillRect(0,0,W,H);
      // Tiny, gently twinkling pixels add depth to the night sky.
      const skyTime=performance.now()/900;
      stars.forEach((star,i)=>{
        ctx.globalAlpha=star.a*(.62+.38*Math.sin(skyTime+i));
        rect(star.x,star.y,star.s,star.s,'#d9dbe0');
      });
      ctx.globalAlpha=1;
      // Broad dusk glow behind the forge.
      const forgeGlow=ctx.createRadialGradient(490,238,10,490,238,330);
      forgeGlow.addColorStop(0,'rgba(246,137,67,.30)');forgeGlow.addColorStop(1,'rgba(246,137,67,0)');
      ctx.fillStyle=forgeGlow;ctx.fillRect(140,30,700,300);
      // Each chapter gets its own subtle light signature as the explorer arrives.
      const chapter=objects[scrollFocus];
      const chapterGlow=ctx.createRadialGradient(chapter.x,264,4,chapter.x,264,112);
      chapterGlow.addColorStop(0,chapter.color+'55');
      chapterGlow.addColorStop(.48,chapter.color+'18');
      chapterGlow.addColorStop(1,chapter.color+'00');
      ctx.fillStyle=chapterGlow;ctx.fillRect(chapter.x-115,150,230,180);
      // Pixel clouds and distant mountain ridges.
      for(let i=0;i<8;i++){
        const x=(i*137+34)%W,y=65+(i*31)%90,w=46+(i%3)*18;
        rect(x,y,w,5,'#35404b');rect(x+8,y-5,w-16,5,'#35404b');
        rect(x+13,y+5,w-25,3,'#46505a');
      }
      ctx.fillStyle='#27313a';ctx.beginPath();ctx.moveTo(0,265);
      for(let x=0;x<=W;x+=64)ctx.lineTo(x,205+((x*13)%48));
      ctx.lineTo(W,310);ctx.lineTo(0,310);ctx.closePath();ctx.fill();
      ctx.fillStyle='#34404a';ctx.beginPath();ctx.moveTo(0,280);
      for(let x=0;x<=W;x+=96)ctx.lineTo(x,235+((x*5)%35));
      ctx.lineTo(W,310);ctx.lineTo(0,310);ctx.closePath();ctx.fill();
      // Distant industrial stacks and their drifting smoke.
      for(let i=0;i<5;i++){
        const x=70+i*190,h=42+(i%3)*19;
        rect(x,286-h,18,h,'#34343a');rect(x-4,286-h,26,6,'#59606a');
        rect(x+5,286-h-9,8,9,'#8b5a45');
        for(let p=0;p<3;p++){
          const sx=x+4+(p*13),sy=286-h-28-p*9;
          rect(sx,sy,10+p*3,4,'#56606a');rect(sx+5,sy-4,8,4,'#46515c');
        }
      }
      // The central Server Forge: stone keep, copper roof, furnace windows.
      rect(355,148,250,151,'#282b32');rect(369,132,222,17,'#42414a');
      rect(385,112,190,22,'#5b4540');rect(397,101,166,11,'#a56a43');
      rect(414,83,132,18,'#3d3436');rect(431,67,98,16,'#b47a4c');
      rect(446,49,68,18,'#34343c');rect(463,32,34,17,'#b47a4c');
      // Roof ridges and crenellations.
      for(let x=378;x<584;x+=28){rect(x,143,10,8,'#8a5b45');rect(x+3,136,4,7,'#b77b4c');}
      rect(347,164,266,8,'#9a6747');rect(360,173,240,4,'#d18a4e');
      // Furnace core and glowing vents.
      rect(425,178,110,121,'#171c23');rect(435,188,90,111,'#4c302b');
      rect(446,199,68,100,'#17191e');rect(455,213,50,86,'#d16c3e');
      rect(463,222,34,77,'#f1a04d');rect(470,234,20,65,'#ffd078');
      rect(477,246,6,53,'#fff0a4');
      for(let y=188;y<294;y+=18){rect(425,y,10,5,'#c27b4b');rect(525,y,10,5,'#c27b4b');}
      // Side towers, vents and copper pipework.
      rect(323,190,36,109,'#34343b');rect(316,180,50,12,'#9b6547');
      rect(601,184,39,115,'#34343b');rect(594,174,53,12,'#9b6547');
      rect(333,206,17,4,'#e29a58');rect(611,202,18,4,'#e29a58');
      rect(300,220,18,7,'#a56b49');rect(293,227,7,44,'#a56b49');rect(293,265,37,7,'#a56b49');
      rect(640,215,18,7,'#a56b49');rect(651,222,7,48,'#a56b49');rect(622,263,36,7,'#a56b49');
      // Chimney glow and forge insignia.
      rect(472,22,16,9,'#e6a05d');rect(477,12,6,10,'#ffd07a');
      rect(475,155,10,10,'#f5c26b');rect(479,151,2,18,'#fff0a4');
      // Nearby workshops, awnings and stacked materials.
      rect(92,239,112,60,'#34343b');rect(84,230,128,12,'#7d5141');
      rect(105,251,28,48,'#171b22');rect(145,254,42,7,'#a76d48');
      rect(742,231,124,68,'#34343b');rect(730,221,148,12,'#7d5141');
      rect(763,248,35,51,'#171b22');rect(811,250,40,7,'#a76d48');
      // Warm workshop windows and lanterns.
      for(const x of [111,157,762,824]){
        rect(x,264,13,18,'#d7834c');rect(x+3,267,7,12,'#ffd083');
        rect(x-2,261,17,3,'#4d4140');
      }
      for(const x of [278,681]){
        rect(x,215,5,21,'#4b3834');rect(x-5,211,15,5,'#b5794b');
        rect(x-3,220,11,12,'#f0a85e');rect(x,222,5,7,'#ffe0a0');
      }
      // A few drifting embers give the forge a living focal point.
      for(let i=0;i<24;i++){
        const x=390+(i*47)%180,y=164+(i*29)%125;
        rect(x,y,2,2,i%3===0?'#ffe29a':'#e58b4e');
      }
      // Ground plane, curb and worn stone paving.
      rect(0,307,W,123,'#09090a');rect(0,307,W,5,'#776b6b');
      rect(0,312,W,3,'#282124');rect(0,315,W,2,'#171416');
      for(let y=320;y<H;y+=22){
        rect(0,y,W,1,'#30282b');
        const offset=((Math.floor(y/22)%2)*20);
        for(let x=offset;x<W;x+=40)rect(x,y+1,1,20,'#211c1f');
      }
      // Worn pavement seams, drainage grates and rain-darkened puddles.
      for(let i=0;i<18;i++){
        const x=(i*67+19)%W,y=326+(i*23)%91;
        rect(x,y,8+(i%3)*4,1,'#403437');
        rect(x+3,y+2,2,1,'#171315');
      }
      for(const x of [72,468,824]){
        rect(x,333,31,5,'#171416');rect(x+2,334,27,1,'#625054');
        for(let k=0;k<6;k++)rect(x+4+k*4,335,1,2,'#09090a');
      }
      for(const p of [{x:150,y:380,w:54},{x:622,y:407,w:72},{x:886,y:355,w:35}]){
        rect(p.x,p.y,p.w,2,'#17191f');rect(p.x+5,p.y+3,p.w-12,1,'#34313a');
        rect(p.x+Math.floor(p.w*.65),p.y+1,7,1,'#5a343b');
      }
      // Sparse weeds growing through cracks soften the hard city geometry.
      for(const x of [34,286,530,704,932]){
        const y=310+(x%3)*4;
        rect(x,y-5,2,5,'#52634a');rect(x-3,y-3,3,2,'#3d5742');rect(x+2,y-7,3,2,'#60704d');
      }
      // Five distinct destinations, each built as a small landmark in the forge town.
      // Reveal one destination at a time as the explorer reaches each chapter.
      objects.forEach((o,i)=>{
        if(i!==scrollFocus)return;
        const x=o.x;
        if(x<-70||x>W+70)return;
        const active=hovered===i||scrollFocus===i;
        const glow=active?'#fff0c8':o.color;
        const stone='#343039', shade='#211d25', trim='#8b6048';
        rect(x-34,296,68,8,'#08090c');
        rect(x-30,292,60,3,active?'#f2e5cf':'#756365');
        if(i===0){
          // About: a welcoming guild house with a peaked roof and lit doorway.
          rect(x-25,259,50,34,stone);rect(x-31,255,62,7,trim);
          rect(x-28,250,56,5,'#b77a4c');rect(x-19,242,38,8,'#513b39');
          rect(x-12,235,24,7,'#b77a4c');rect(x-5,229,10,6,trim);
          rect(x-17,268,9,11,'#f4b96d');rect(x+8,268,9,11,'#f4b96d');
          rect(x-5,274,10,19,'#17171c');rect(x-3,277,6,13,'#e59a54');
          rect(x-2,246,4,7,'#ffe0a0');
        } else if(i===1){
          // Projects: a workshop bench, tool rack and active work lamp.
          rect(x-29,267,58,26,stone);rect(x-34,261,68,7,trim);
          rect(x-23,250,46,10,'#4b3d3b');rect(x-19,254,38,4,'#c28a55');
          rect(x-24,276,5,17,shade);rect(x+19,276,5,17,shade);
          rect(x-8,244,16,5,'#b77a4c');rect(x-3,231,6,13,'#d9a15d');
          rect(x-1,226,2,5,'#ffe0a0');rect(x+12,248,8,12,'#8ab9db');
          rect(x+14,251,4,6,'#d6efff');rect(x-20,281,40,3,'#d18a4e');
        } else if(i===2){
          // Open source: an archive tower with an open-book emblem.
          rect(x-23,247,46,46,stone);rect(x-29,241,58,8,trim);
          rect(x-19,235,38,6,'#b77a4c');rect(x-12,229,24,6,stone);
          rect(x-4,222,8,7,'#b77a4c');
          rect(x-15,257,30,23,'#17191f');
          rect(x-13,260,12,17,'#d9c39a');rect(x+1,260,12,17,'#f0dfb7');
          rect(x-1,260,2,17,'#74533f');
          rect(x-4,283,8,10,'#9acb9a');
          rect(x-25,252,5,5,'#9acb9a');rect(x+20,252,5,5,'#9acb9a');
        } else if(i===3){
          // Achievements: a stepped monument with a trophy at its summit.
          rect(x-28,282,56,11,stone);rect(x-23,274,46,8,'#51424a');
          rect(x-18,265,36,9,'#7c5b4b');rect(x-12,256,24,9,'#a77a4b');
          rect(x-8,247,16,9,'#d8ae70');rect(x-4,239,8,8,'#f1c878');
          rect(x-3,228,6,11,'#e8b85e');rect(x-12,230,9,5,'#e8b85e');
          rect(x+3,230,9,5,'#e8b85e');rect(x-1,224,2,5,'#fff0a4');
          rect(x-2,259,4,25,'#ffe0a0');
        } else {
          // Contact: a signal beacon with a glowing mast and message board.
          rect(x-25,269,50,24,stone);rect(x-31,263,62,7,trim);
          rect(x-20,276,40,13,'#17191f');rect(x-15,279,30,7,'#d88b80');
          rect(x-3,235,6,28,'#b77a4c');rect(x-7,230,14,6,'#d88b80');
          rect(x-2,218,4,12,'#f4c875');rect(x-13,222,8,4,'#f4c875');
          rect(x+5,222,8,4,'#f4c875');rect(x-20,248,40,4,'#8c7771');
          rect(x-15,253,30,5,'#d88b80');
        }
        // Shared stone plinth and hover illumination keep every landmark clickable.
        rect(x-32,298,64,2,o.color);
        rect(x-2,216,4,4,glow);
        text(String(i+1),x,288,8,active?'#ffffff':o.color,'center');
        text(o.label,x,319,active?10:9,active?'#ffffff':'#e8e1df','center');
        if(active){
          rect(x-37,224,74,2,glow);rect(x-37,224,2,7,glow);rect(x+35,224,2,7,glow);
          rect(x-35,301,70,2,glow);
        }
      });
      // Intro arrival: the explorer rides a small pixel rocket into the forge.
      if(!introSkipRef.current&&arrivalElapsed>=0&&arrivalElapsed<2200){
        const t=Math.min(1,arrivalElapsed/2200);
        const ease=1-Math.pow(1-t,3);
        const rx=-112+ease*224;
        const ry=205-Math.sin(t*Math.PI)*12+ease*48;
        // Flickering exhaust and drifting sparks.
        const flame=9+(Math.sin(arrivalElapsed/45)+1)*5;
        rect(rx-51,ry+11,flame,8,'#e65c3d');
        rect(rx-45-flame*.45,ry+13,flame*.65,4,'#ffd078');
        rect(rx-62,ry+8,4,3,'#ffe3a0');
        rect(rx-69,ry+19,3,3,'#e58b4e');
        // Rocket fins, fuselage and pointed nose.
        rect(rx-42,ry+7,67,22,'#c8cbd0');
        rect(rx-31,ry+3,45,4,'#f0f0e9');
        rect(rx+25,ry+11,12,14,'#e8e7df');
        rect(rx+37,ry+14,7,8,'#f3bd69');
        rect(rx-36,ry+27,13,9,'#a83b32');
        rect(rx+7,ry+27,13,9,'#a83b32');
        rect(rx-20,ry+10,18,15,'#6b9fb4');
        rect(rx-17,ry+12,12,10,'#bce3e8');
        rect(rx-10,ry+2,16,5,'#d79a70');
        rect(rx-12,ry-2,18,6,'#25222a');
        rect(rx-9,ry+8,14,12,'#a83232');
        rect(rx-7,ry+9,3,3,'#fff');
        rect(rx+1,ry+9,3,3,'#fff');
        rect(rx-7,ry+20,5,7,'#262a36');
        rect(rx+1,ry+20,5,7,'#262a36');
        rect(rx-25,ry+14,3,3,'#fff0a4');
        rect(rx-25,ry+20,3,3,'#fff0a4');
      }
      // Landing dust, impact sparks and a quick ground shockwave.
      if(!introSkipRef.current&&landingElapsed>=0&&landingElapsed<620){
        const t=landingElapsed/620;
        ctx.save();ctx.globalAlpha=1-t;
        ctx.strokeStyle='#f0c17c';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(112,306,8+t*42,3+t*8,0,0,Math.PI*2);ctx.stroke();
        for(let p=0;p<14;p++){
          const side=p%2?1:-1,step=Math.floor(p/2),px=112+side*(10+t*(18+step*5)),py=305-t*(5+(step%4)*7);
          rect(px,py,step%3===0?5:3,step%2?3:2,p%3===0?'#f5d49a':'#b77b55');
        }
        ctx.restore();
      }
      // The forge gauntlet interaction triggers a brief screen-wide pixel pulse.
      if(snapRef.current){
        const pulse=1-Math.min(1,(performance.now()-snapStartedRef.current)/1050);
        ctx.save();ctx.globalAlpha=Math.max(0,pulse)*.28;rect(0,0,W,H,'#ffd18a');ctx.globalAlpha=Math.max(0,pulse);
        for(let p=0;p<34;p++){const px=(p*173+Math.floor(performance.now()/30)*7)%W,py=(p*71+Math.floor(performance.now()/45)*5)%H;rect(px,py,3+(p%3),3+(p%2),'#ffe6a8');}
        ctx.restore();
      }
      // A short pixel-art impact burst marks a successful landmark click.
      if(clickBurst){
        const elapsed=performance.now()-clickBurst.started;
        if(elapsed<520){
          const t=elapsed/520;
          ctx.save();
          ctx.globalAlpha=1-t;
          ctx.strokeStyle='#ffe0a0';ctx.lineWidth=2;
          ctx.beginPath();ctx.arc(clickBurst.x,clickBurst.y,8+t*42,0,Math.PI*2);ctx.stroke();
          ctx.strokeStyle='#d88b52';ctx.lineWidth=1;
          ctx.beginPath();ctx.arc(clickBurst.x,clickBurst.y,4+t*27,0,Math.PI*2);ctx.stroke();
          for(let p=0;p<12;p++){
            const angle=(Math.PI*2*p)/12;
            const distance=12+t*(28+(p%3)*8);
            const size=p%3===0?5:3;
            rect(clickBurst.x+Math.cos(angle)*distance-size/2,clickBurst.y+Math.sin(angle)*distance-size/2,size,size,p%2?'#ffe0a0':'#e58b4e');
          }
          ctx.font='bold 9px monospace';ctx.textAlign='center';ctx.fillStyle='#fff0c8';
          ctx.fillText('QUEST FOUND',clickBurst.x,clickBurst.y-30-t*13);ctx.textAlign='left';
          ctx.restore();
        } else clickBurst=null;
      }
      // The character is a visual guide; navigation stays scroll-and-click.
      if(arrivalElapsed>=2200||introSkipRef.current)drawHero(player.x,307,walkPhase,!isMoving);
      ctx.restore();
      // A brief dusk-to-scene dissolve makes each temple feel like a separate slide.
      const transitionElapsed=now-chapterTransitionStarted;
      if(chapterTransitionStarted&&transitionElapsed<520){
        const fade=(1-transitionElapsed/520)*.28;
        ctx.save();
        ctx.globalAlpha=fade;
        ctx.fillStyle='#10131d';
        ctx.fillRect(0,0,W,H);
        ctx.globalAlpha=fade*.9;
        ctx.fillStyle=objects[scrollFocus].color;
        const sweep=Math.min(W,(transitionElapsed/520)*W*1.35);
        ctx.fillRect(sweep-18,0,3,H);
        ctx.restore();
      }
      // Keep canvas art clear; the accessible DOM HUD owns title and progress.
      text('SCROLL TO TRAVEL · CLICK TO ENTER',W-76,28,9,'#f2e8e4','right');
      rect(0,0,W,3,'#241b1d');
      raf=requestAnimationFrame(draw);
    };
    const markerAt=(e)=>{
      const r=canvas.getBoundingClientRect();
      const x=(e.clientX-r.left)/r.width*W/zoom+camera;
      const y=((e.clientY-r.top)/r.height*H-verticalOffset)/zoom;
      return y>=214&&y<=330?objects.findIndex(v=>Math.abs(v.x-x)<39):-1;
    };
    const onMove=(e)=>{hovered=markerAt(e);canvas.style.cursor=hovered>=0?'pointer':'default';};
    const onLeave=()=>{hovered=-1;canvas.style.cursor='default';};
    const onClick=(e)=>{
      const o=markerAt(e);
      if(o<0)return;
      if(clickTimer)window.clearTimeout(clickTimer);
      near=o;
      clickBurst={x:objects[o].x,y:264,started:performance.now()};
      setDialogue(`You discovered ${objects[o].label}. Opening quest...`);
      clickTimer=window.setTimeout(()=>{const destination=objects[o];completed.add(o);setProgress(completed.size);setDialogue(destination.message);onNavigate(destination.path);clickTimer=0;},420);
    };
    const updateTravel=()=>{
      const track=trackRef.current;
      if(!track)return;
      const bounds=track.getBoundingClientRect();
      if(!introStarted&&bounds.top<window.innerHeight*.45){introStarted=performance.now();setDialogue('Incoming! Your rocket is approaching the Server Forge...');introTimer=window.setTimeout(()=>setDialogue('Welcome to DevWorld. Scroll to explore the portfolio or click a landmark.'),2500);}
      const range=Math.max(1,bounds.height-window.innerHeight);
      travel=Math.min(1,Math.max(0,-bounds.top/range));
      setScrollProgress(Math.round(travel*100));
    };
    window.addEventListener('scroll',updateTravel,{passive:true});
    window.addEventListener('resize',updateTravel);
    updateTravel();
    canvas.addEventListener('mousemove',onMove);
    canvas.addEventListener('mouseleave',onLeave);
    canvas.addEventListener('click',onClick);
    raf=requestAnimationFrame(draw);
    return()=>{
      cancelAnimationFrame(raf);
      if(clickTimer)window.clearTimeout(clickTimer);
      if(introTimer)window.clearTimeout(introTimer);
      window.removeEventListener('scroll',updateTravel);
      window.removeEventListener('resize',updateTravel);
      canvas.removeEventListener('mousemove',onMove);
      canvas.removeEventListener('mouseleave',onLeave);
      canvas.removeEventListener('click',onClick);
    };
  },[onNavigate]);

  return <div className="world-scroll-track" ref={trackRef}><section className="game-stage" aria-label="2D pixel-art portfolio world">
    <canvas ref={canvasRef} className="pixel-world" aria-label="Server Forge pixel-art portfolio world with a rocket arrival animation. Scroll the page or click a landmark to explore."/>
    <div className="area-indicator" aria-live="polite"><span>YOU ARRIVED AT</span><b>{String(currentLandmark+1).padStart(2,'0')} / 05 · {worldDestinations[currentLandmark][0]}</b></div>
    <nav className="world-destinations" aria-label="World landmarks">{worldDestinations.map(([label,path])=><button key={path} onClick={()=>onNavigate(path)}>{label}<ChevronRight size={12}/></button>)}</nav>
    <div className="game-hud"><div className="hud-title">{worldName}</div><div className="hud-progress"><span>JOURNEY {scrollProgress}%</span><i><b style={{width:`${scrollProgress}%`}}/></i><span>{progress}/5 LANDMARKS VISITED</span></div></div>
    <aside className="quest-panel" aria-label="Current quest">
      <div className="quest-panel-top"><span>MAIN QUEST</span><b>01 / 01</b></div>
      <h2>EXPLORE THE SERVER FORGE</h2>
      <p>Discover the people, projects and milestones behind this world.</p>
      <div className="quest-objective"><span>OBJECTIVE</span><b>Visit all 5 landmarks</b></div>
      <div className="quest-dots" aria-label={`${progress} of 5 landmarks visited`}>{Array.from({length:5},(_,i)=><i key={i} className={i<progress?'complete':''}/>)}</div>
    </aside>
    <div className="party-panel"><span>PLAYER 01 · PARTY STATUS</span><b>HARSIMRAT</b><small>JAVA · BACKEND · OPEN SOURCE</small><div className="party-roles"><i>BACKEND BUILDER</i><i>OPEN-SOURCE CONTRIBUTOR</i><i>PROJECT MAKER</i></div></div>
    {introMode!=='done'&&<div className="arrival-actions" aria-label="Intro controls"><span>{introMode==='arrival'?'ARRIVAL IN PROGRESS':'THE FORGE IS YOURS'}</span><button className="forge-snap" onClick={launchQuest}>{introMode==='arrival'?'✦ FORGE THE JOURNEY':'✦ SNAP!'}</button><button className="skip-intro" onClick={skipIntro}>SKIP INTRO ↗</button></div>}
    <div className="dialogue-box" role="status" aria-live="polite"><div className="dialogue-avatar" aria-hidden="true">H</div><div><small>HARSIMRAT</small><p>{dialogue}</p></div><span>▼</span></div>
  </section></div>;
}

function Menu({open,setOpen,navigate}) {
  useEffect(()=>{if(!open)return;const closeOnEscape=(event)=>{if(event.key==='Escape')setOpen(false);};window.addEventListener('keydown',closeOnEscape);return()=>window.removeEventListener('keydown',closeOnEscape);},[open,setOpen]);
  return <><button className="menu-button" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="pixel-navigation"><MenuIcon size={18}/> MENU</button>{open&&<nav id="pixel-navigation" className="pixel-menu" aria-label="Main navigation"><button className="menu-close" onClick={()=>setOpen(false)}><X size={16}/> CLOSE</button>{pages.map(([label,path])=><button key={path} onClick={()=>{setOpen(false);navigate(path);}}>{label}<ChevronRight size={14}/></button>)}</nav>}</>;
}

function PixelCard({eyebrow,title,description,tags=[],href,action='GITHUB'}) {
  return <article className="pixel-card"><div className="card-top"><span>{eyebrow}</span><b>FEATURED</b></div><div className="card-screen"><h3>{title}</h3><p>{description}</p></div><div className="tag-list">{tags.map(t=><span key={t}>{t}</span>)}</div>{href&&<a className="pixel-button" href={href} target="_blank" rel="noreferrer">{action} <ArrowUpRight size={14}/></a>}</article>;
}

function PageShell({eyebrow,title,description,children,navigate}) {
  return <main className="content-page"><div className="page-topline"><button onClick={()=>navigate('/')}><ArrowLeft size={14}/> TITLE SCREEN</button><span>HARSIMRAT / DEVWORLD</span></div><header className="page-heading"><small>{eyebrow}</small><h1>{title}</h1><p>{description}</p></header>{children}</main>;
}

function AboutPage({navigate}) {
  return <PageShell navigate={navigate} eyebrow="PLAYER PROFILE · ABOUT" title="About Me" description="A little about the person behind the keyboard.">
    <section className="about-layout"><div className="avatar-panel"><div className="large-pixel-avatar">H</div><b>PLAYER 01</b><span>JAVA BACKEND DEVELOPER IN PROGRESS</span></div><div className="paper-panel"><h2>HELLO, WORLD.</h2><p>{profile.intro}</p><div className="stat-row"><span>EDUCATION</span><b>{profile.education}</b></div><div className="stat-row"><span>FOCUS</span><b>Java · Spring Boot · Backend Engineering</b></div><div className="stat-row"><span>LOCATION</span><b>{profile.location}</b></div></div></section>
  </PageShell>;
}


function SkillsPage({navigate}) {
  const groups=[...new Set(skills.map(skill=>skill.group))];
  return <PageShell navigate={navigate} eyebrow="EXPLORE · SKILLS" title="Skill Tree" description="The tools and concepts I am learning and using, one branch at a time.">
    <div className="skill-tree-heading"><b>PLAYER 01 · SKILL INVENTORY</b><span>{skills.length} SKILLS TRACKED</span></div>
    <div className="skill-branches">{groups.map(group=><section className="paper-panel skill-branch" key={group}><small>{group.toUpperCase()}</small><div className="skill-cards">{skills.filter(skill=>skill.group===group).map(skill=><div className="skill-chip" key={skill.name}><b>{skill.name}</b><small>{skill.group}</small></div>)}</div></section>)}</div>
  </PageShell>;
}

function BooksPage({navigate}) {
  const resources=[
    {title:'Kunal Kushwaha · Java Playlist',author:'Video learning resource',note:'Core Java concepts, object-oriented programming and the path toward backend development.',status:'LEARNING'},
    {title:'Jakob Jenkov · Java Concurrency',author:'Tutorial series',note:'Threads, synchronization, the Java Memory Model and practical concurrency concepts.',status:'IN PROGRESS'},
  ];
  return <PageShell navigate={navigate} eyebrow="EXPLORE · LIBRARY" title="Learning Shelf" description="Resources guiding my current learning journey.">
    <div className="library-grid">{resources.map((resource,index)=><article className="paper-panel library-card" key={resource.title}><div className="library-cover"><span>RESOURCE 0{index+1}</span><b>{index===0?'JAVA':'JMM'}</b><small>{resource.status}</small></div><div><small>{resource.author}</small><h2>{resource.title}</h2><p>{resource.note}</p></div></article>)}</div>
    <p className="library-note">This shelf currently highlights learning resources rather than books; I’ll add a reading list as it develops.</p>
  </PageShell>;
}

function CareerPage({navigate}) {
  const roles = [
    ['EDUCATION','B.Tech · Computer Science & Engineering','IKGPTU','Building foundations in programming, software engineering and computer science.'],
    ['PROJECT BUILDING','Independent software developer','Android · Web · AI · Developer tooling','Learning by taking ideas from problem statements to working prototypes.'],
    ['OPEN SOURCE','Contributor · AI-on-Demand REST API','Community collaboration','Submitted a focused validator fix with regression tests; PR #782 is open for maintainer review.']
  ];
  return <PageShell navigate={navigate} eyebrow="PLAYER PROFILE · CAREER MODE" title="Career Mode" description="My current path, the systems I am learning and the work I am growing into.">
    <div className="career-grid">{roles.map((r,i)=><article className="paper-panel career-card" key={r[1]}><small>PROFILE SLOT 0{i+1} · {r[0]}</small><h2>{r[1]}</h2><b>{r[2]}</b><p>{r[3]}</p></article>)}</div>
  </PageShell>;
}

function ProjectsPage({navigate}) {
  return <PageShell navigate={navigate} eyebrow="EXPLORE · PROJECTS" title="Projects" description="Things I have built, broken, improved and learned from."><div className="project-grid">{projects.map((p,i)=><PixelCard key={p.name} eyebrow={`SLOT ${String(i+1).padStart(2,'0')} · ${p.type}`} title={p.name} description={p.description} tags={p.tags} href={p.url}/>)}</div></PageShell>;
}
function OpenSourcePage({navigate}) {
  return <PageShell navigate={navigate} eyebrow="COMMUNITY · OPEN SOURCE" title="Open Source" description="Learning in public by reading unfamiliar codebases, writing tests and collaborating with maintainers."><div className="open-source-list">{openSource.map(item=><article className="paper-panel contribution-card" key={item.name}><div><small>{item.project} · {item.status}</small><h2>{item.name}</h2><p>{item.description}</p><p className="contribution-meta">{item.details}</p></div><a className="pixel-button" href={item.url} target="_blank" rel="noreferrer">VIEW CONTRIBUTION <ArrowUpRight size={14}/></a></article>)}</div></PageShell>;
}
function AchievementsPage({navigate}) {
  return <PageShell navigate={navigate} eyebrow="PLAYER RECORD · TROPHIES" title="Trophy Room" description="Achievements unlocked so far through building, learning and contributing."><div className="achievement-grid">{milestones.map((m,i)=><article className="paper-panel achievement-card" key={m.title}><small>ACHIEVEMENT 0{i+1}</small><h2>{m.title}</h2><p>{m.detail}</p></article>)}</div></PageShell>;
}
function BlogPage({navigate}) {
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('ALL');
  const categories=['ALL','PROJECTS','OPEN SOURCE','LEARNING'];
  const filtered=devLog.filter(d=>(category==='ALL'||d.category===category)&&(d.title+' '+d.detail).toLowerCase().includes(query.toLowerCase()));
  return <PageShell navigate={navigate} eyebrow="EXPLORE · DEV LOG" title="Dev Log" description="Build notes, project updates and lessons from the engineering journey."><div className="blog-tools"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search titles..." aria-label="Search dev log"/><span>{filtered.length} ENTRIES</span></div><div className="blog-filters">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="blog-list">{filtered.map((entry,i)=><article className="paper-panel blog-entry" key={entry.title}><small>{entry.category} · {entry.date} · DEV LOG / {String(i+1).padStart(2,'0')}</small><h2>{entry.title}</h2><p>{entry.detail}</p></article>)}</div></PageShell>;
}
function ContactPage({navigate}) {
  return <PageShell navigate={navigate} eyebrow="CONNECT · CONTACT" title="Let's Talk" description="Have an idea, an opportunity or a project to discuss? Send a message."><div className="contact-grid"><a className="paper-panel contact-tile" href={`mailto:${profile.email}`}><Mail/><b>EMAIL</b><span>{profile.email}</span></a><a className="paper-panel contact-tile" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/><b>LINKEDIN</b><span>Connect professionally</span></a><a className="paper-panel contact-tile" href={profile.github} target="_blank" rel="noreferrer"><Github/><b>GITHUB</b><span>@harsimrats-khehra</span></a></div><form className="contact-form" onSubmit={e=>{e.preventDefault();const form=e.currentTarget;const body=`Name: ${form.elements.namedItem('name').value}\nEmail: ${form.elements.namedItem('email').value}\n\n${form.elements.namedItem('message').value}`;window.location.href=`mailto:${profile.email}?subject=${encodeURIComponent(form.elements.namedItem('subject').value)}&body=${encodeURIComponent(body)}`;}}><div className="form-title"><b>SEND A MESSAGE</b><span>OPENS EMAIL APP</span></div><label>YOUR NAME<input name="name" required/></label><label>YOUR EMAIL<input name="email" type="email" required/></label><label>WHAT'S IT ABOUT?<select name="subject"><option>Project collaboration</option><option>Internship opportunity</option><option>Open source</option><option>Something else</option></select></label><label>MESSAGE<textarea name="message" rows="5" required/></label><button className="pixel-button" type="submit">SEND MESSAGE <ArrowUpRight size={14}/></button></form></PageShell>;
}

export default function App(){
  const [path,setPath]=useState(window.location.pathname);
  const [menuOpen,setMenuOpen]=useState(false);
  const navigate=useCallback((next)=>{if(window.location.pathname!==next)window.history.pushState({},'',next);setPath(next);window.scrollTo(0,0);},[]);
  useEffect(()=>{const back=()=>setPath(window.location.pathname);window.addEventListener('popstate',back);return()=>window.removeEventListener('popstate',back);},[]);
  const pageProps={navigate};
  let content;
  if(path==='/about')content=<AboutPage {...pageProps}/>;
  else if(path==='/career')content=<CareerPage {...pageProps}/>;
  else if(path==='/skills')content=<SkillsPage {...pageProps}/>;
  else if(path==='/books')content=<BooksPage {...pageProps}/>;
  else if(path==='/projects')content=<ProjectsPage {...pageProps}/>;
  else if(path==='/opensource')content=<OpenSourcePage {...pageProps}/>;
  else if(path==='/achievements')content=<AchievementsPage {...pageProps}/>;
  else if(path==='/blog')content=<BlogPage {...pageProps}/>;
  else if(path==='/contact')content=<ContactPage {...pageProps}/>;
  else content=<><header className="home-header"><a href="/" onClick={e=>e.preventDefault()}>HARSIMRAT <small>PLAYER 01</small></a><span>PORTFOLIO · 2027</span></header><section className="home-intro"><small>PLAYER PROFILE / 001 · DEVELOPER QUEST</small><h1>Harsimrat Singh Khehra</h1><p>{profile.role}. Building things, learning systems and contributing to open source.</p><div className="intro-stats"><div><b>07</b><span>PROJECTS</span></div><div><b>05</b><span>CONTRIBUTIONS</span></div><div><b>01</b><span>PLAYER</span></div></div><div className="home-links"><button onClick={()=>navigate('/projects')}>VIEW PROJECTS <ArrowUpRight size={14}/></button><button onClick={()=>navigate('/opensource')}>OPEN SOURCE <ArrowUpRight size={14}/></button></div><div className="scroll-launch-cue"><span>↓</span> SCROLL TO LAUNCH <span>↓</span></div></section><PixelWorld onNavigate={navigate}/></>;
  return <div className="site-shell"><div className="starfield"/>{content}<Menu open={menuOpen} setOpen={setMenuOpen} navigate={navigate}/><footer className="site-footer"><span>© 2026 HARSIMRAT SINGH KHEHRA</span><span>BUILT WITH CURIOSITY · PRESS START TO EXPLORE</span></footer></div>;
}
