import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Github, Linkedin, Mail, Menu as MenuIcon, X, ChevronRight } from 'lucide-react';
import { profile, projects, skills, milestones, openSource, devLog } from './data/portfolio.js';

const pages = [
  ['ABOUT', '/about'], ['EXPERIENCE', '/career'], ['SKILLS', '/skills'], ['PROJECTS', '/projects'],
  ['OPEN SOURCE', '/opensource'], ['TROPHIES', '/achievements'], ['BOOKS', '/books'], ['DEV LOG', '/blog'], ['CONTACT', '/contact'],
];

function PixelWorld({ onNavigate }) {
  const canvasRef = useRef(null);
  const [dialogue, setDialogue] = useState('Welcome to World 1 — The Server Forge. Move around and explore.');
  const [progress, setProgress] = useState(0);
  const [worldName, setWorldName] = useState('WORLD 1 · THE SERVER FORGE');
  const [mobileMove, setMobileMove] = useState(0);
  const mobileMoveRef = useRef(0);
  useEffect(() => { mobileMoveRef.current = mobileMove; }, [mobileMove]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const W = 960, H = 430;
    canvas.width = W; canvas.height = H;
    const keys = new Set();
    const player = { x: 112, y: 0, vy: 0, jumping: false, resting: false, frame: 0 };
    const objects = [
      { x: 205, label: 'ABOUT', message: 'A little about the person behind the keyboard.', path: '/about', color: '#e4a34c' },
      { x: 385, label: 'PROJECTS', message: 'The things I have been building and experimenting with.', path: '/projects', color: '#8ab9db' },
      { x: 565, label: 'OPEN SOURCE', message: 'Code is better when it is shared. See my open-source work.', path: '/opensource', color: '#9acb9a' },
      { x: 745, label: 'ACHIEVEMENTS', message: 'A few milestones from the journey so far.', path: '/achievements', color: '#d8ae70' },
      { x: 885, label: 'CONTACT', message: 'Want to build something together? Find me here.', path: '/contact', color: '#d88b80' },
    ];
    const stars = Array.from({length:130},(_,i)=>({x:(i*173)%W,y:(i*83)%245,s:i%9===0?3:2,a:.35+(i%5)*.12}));
    const buildings = Array.from({length:26},(_,i)=>({x:i*42-5,w:28+(i%4)*8,h:65+(i*37)%145,shade:i%3}));
    let raf=0, last=0, camera=0, near=-1, completed=new Set(), currentWorldName='WORLD 1 · THE SERVER FORGE';

    const rect=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
    const text=(value,x,y,size=10,color='#f1e8e5',align='left')=>{ctx.fillStyle=color;ctx.font=`bold ${size}px monospace`;ctx.textAlign=align;ctx.fillText(value,x,y);ctx.textAlign='left';};
    const drawHero=(x,y,frame,resting)=>{
      ctx.save(); ctx.translate(Math.round(x),Math.round(y));
      if(resting){rect(-15,-7,31,9,'#20232b');rect(-12,-12,11,7,'#d9a16d');rect(4,-13,8,7,'#d9a16d');}
      else {
        const step=Math.sin(frame)*3;
        rect(-9,-42,18,17,'#d79a70'); rect(-11,-46,22,8,'#25222a'); rect(-8,-33,16,7,'#1a1b22');
        rect(-12,-26,24,18,'#a83232'); rect(-10,-24,20,13,'#20242c');
        rect(-17,-24,6,18,'#d79a70'); rect(11,-24,6,18,'#d79a70');
        rect(-10,-8,7,10+step,'#262a36'); rect(3,-8,7,10-step,'#262a36');
        rect(-11,1+step,10,4,'#9d3434'); rect(2,1-step,10,4,'#9d3434');
        rect(-6,-37,3,3,'#fff'); rect(3,-37,3,3,'#fff');
        rect(-12,-25,24,2,'#e45b51'); rect(-2,-23,4,10,'#d74b44');
      }
      ctx.restore();
    };
    const draw=(time)=>{
      const dt=Math.min((time-last)/16.67||1,2); last=time;
      const moving=keys.has('ArrowRight')||keys.has('KeyD')||keys.has('ArrowLeft')||keys.has('KeyA')||mobileMoveRef.current!==0;
      if(keys.has('ArrowRight')||keys.has('KeyD')) player.x+=3.1*dt;
      if(keys.has('ArrowLeft')||keys.has('KeyA')) player.x-=3.1*dt;
      if(mobileMoveRef.current) player.x+=mobileMoveRef.current*3.1*dt;
      player.x=Math.max(48,Math.min(910,player.x));
      const nextWorldName=player.x>450?'WORLD 2 · INTERFACE CITY':'WORLD 1 · THE SERVER FORGE';
      if(nextWorldName!==currentWorldName){currentWorldName=nextWorldName;setWorldName(nextWorldName);}
      if(player.jumping){player.vy+=.42*dt;player.y+=player.vy*dt;if(player.y>=0){player.y=0;player.vy=0;player.jumping=false;}}
      if(moving&&!player.resting) player.frame+=.18*dt;
      camera=Math.max(0,Math.min(230,player.x-320));
      near=objects.findIndex(o=>Math.abs(o.x-player.x)<48);
      ctx.clearRect(0,0,W,H);
      rect(0,0,W,H,'#070707');
      stars.forEach(s=>{ctx.globalAlpha=s.a;rect(s.x,s.y,s.s,s.s,'#d8d0d1');});ctx.globalAlpha=1;
      // Crescent moon.
      ctx.beginPath();ctx.arc(826,60,33,0,Math.PI*2);ctx.fillStyle='#a7a0a2';ctx.fill();
      ctx.beginPath();ctx.arc(842,48,30,0,Math.PI*2);ctx.fillStyle='#080808';ctx.fill();
      // Distant red nebula and city skyline.
      for(let i=0;i<90;i++){const x=470+(i*19)%95,y=150+(i*31)%110;rect(x,y,2,2,'#241319');}
      rect(0,225,W,82,'#180e10');
      buildings.forEach((b,i)=>{const x=b.x-camera*.22; if(x+b.w<0||x>W)return;const c=['#211b1e','#292326','#181719'][b.shade];rect(x,307-b.h,b.w,b.h,c);rect(x,307-b.h,b.w,3,'#4b4143');for(let yy=318-b.h;yy<300;yy+=18)for(let xx=x+7;xx<x+b.w-4;xx+=14)if((Math.floor(xx+yy+i)%3)!==0)rect(xx,yy,4,5,'#5c5152');});
      // Ground and repeating tile grid.
      rect(0,307,W,123,'#09090a');rect(0,307,W,5,'#776b6b');
      for(let x=-((camera*1.2)%40);x<W;x+=40)rect(x,312,1,118,'#383033');
      for(let y=312;y<H;y+=22)rect(0,y,W,1,'#383033');
      // World markers.
      objects.forEach((o,i)=>{const x=o.x-camera;if(x<-20||x>W+20)return;rect(x-14,273,28,28,'#171315');rect(x-11,276,22,22,o.color);rect(x-7,280,14,14,'#171315');text(String(i+1),x,291,10,o.color,'center');if(near===i){rect(x-54,245,108,19,'#e8e1df');text(o.label,x,258,9,'#171315','center');}});
      // Character.
      drawHero(player.x-camera,307+player.y,player.frame,player.resting);
      // Interaction hint and controls.
      if(near>=0){rect(600,18,330,30,'#141011');text('PRESS E / ENTER TO INTERACT',615,37,11,'#f2e8e4');}
      text(currentWorldName,76,28,13,'#eee5e4');
      rect(76,40,245,26,'#171315');rect(82,46,231,14,'#050505');
      for(let i=0;i<5;i++){rect(93+i*43,50,11,7,i<completed.size?'#e5ad62':'#55494b');}
      rect(0,0,W,3,'#241b1d');
      raf=requestAnimationFrame(draw);
    };
    const interact=()=>{if(near<0){setDialogue('Keep exploring. Walk towards a marker to discover a section.');return;}const o=objects[near];completed.add(near);setProgress(completed.size);setDialogue(o.message);onNavigate(o.path);};
    const onKeyDown=(e)=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space'].includes(e.code))e.preventDefault();keys.add(e.code);if((e.code==='Space'||e.code==='ArrowUp'||e.code==='KeyW')&&!player.jumping){player.jumping=true;player.vy=-8;}if(e.code==='KeyL')player.resting=!player.resting;if(e.code==='KeyE'||e.code==='Enter')interact();};
    const onKeyUp=(e)=>keys.delete(e.code);
    const onClick=(e)=>{const r=canvas.getBoundingClientRect();const x=(e.clientX-r.left)/r.width*W+camera;const o=objects.findIndex(v=>Math.abs(v.x-x)<45);if(o>=0){player.x=objects[o].x;near=o;interact();}};
    window.addEventListener('keydown',onKeyDown);window.addEventListener('keyup',onKeyUp);canvas.addEventListener('click',onClick);
    raf=requestAnimationFrame(draw);
    return()=>{cancelAnimationFrame(raf);window.removeEventListener('keydown',onKeyDown);window.removeEventListener('keyup',onKeyUp);canvas.removeEventListener('click',onClick);};
  },[onNavigate]);

  return <section className="game-stage" aria-label="2D pixel-art portfolio game">
    <canvas ref={canvasRef} className="pixel-world" aria-label="Night city game world. Walk with A and D, jump with Space, interact with E."/>
    <div className="game-hud"><div className="hud-title">{worldName}</div><div className="hud-progress"><span>{progress}/5 SECTORS FOUND</span><i><b style={{width:`${progress*20}%`}}/></i></div></div>
    <div className="dialogue-box"><div className="dialogue-avatar">H</div><div><small>HARSIMRAT</small><p>{dialogue}</p></div><span>▼</span></div>
    <div className="game-controls"><span>← → WALK</span><span>↑ JUMP</span><span>L LIE DOWN</span><span>E INTERACT</span></div>
    <div className="touch-controls"><button aria-label="Move left" onPointerDown={()=>setMobileMove(-1)} onPointerUp={()=>setMobileMove(0)} onPointerLeave={()=>setMobileMove(0)} onPointerCancel={()=>setMobileMove(0)}>◀</button><button aria-label="Move right" onPointerDown={()=>setMobileMove(1)} onPointerUp={()=>setMobileMove(0)} onPointerLeave={()=>setMobileMove(0)} onPointerCancel={()=>setMobileMove(0)}>▶</button><button aria-label="Jump" onClick={()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space'}))}>JUMP</button><button aria-label="Interact" onClick={()=>window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyE'}))}>TALK</button></div>
  </section>;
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
  else content=<><header className="home-header"><a href="/" onClick={e=>e.preventDefault()}>HARSIMRAT <small>PLAYER 01</small></a><span>PORTFOLIO · 2026</span></header><PixelWorld onNavigate={navigate}/><section className="home-intro"><small>PLAYER PROFILE / 001</small><h1>Harsimrat Singh Khehra</h1><p>{profile.role}. Building things, learning systems and contributing to open source.</p><div className="home-links"><button onClick={()=>navigate('/projects')}>VIEW PROJECTS <ArrowUpRight size={14}/></button><button onClick={()=>navigate('/opensource')}>OPEN SOURCE <ArrowUpRight size={14}/></button></div></section></>;
  return <div className="site-shell"><div className="starfield"/>{content}<Menu open={menuOpen} setOpen={setMenuOpen} navigate={navigate}/><footer className="site-footer"><span>© 2026 HARSIMRAT SINGH KHEHRA</span><span>BUILT WITH CURIOSITY · PRESS START TO EXPLORE</span></footer></div>;
}
