import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Loader } from '@react-three/drei';
import { ArrowDown, ArrowUpRight, BookOpen, Github, Heart, Info, Joystick, Mail, Map, Menu, MousePointer2, Rocket, ShieldCheck, Sparkles, Trophy, X } from 'lucide-react';
import World from './world/World.jsx';
import { profile, projects, skills, milestones } from './data/portfolio.js';

const contentMap = {
  ABOUT: { title: 'A little about me', icon: Info, body: <><p>{profile.intro}</p><p>Currently focused on strengthening my foundations in Java, data structures, backend development and collaborative software engineering.</p></> },
  PROJECTS: { title: 'Things I am building', icon: Rocket, body: <div className="project-list">{projects.map(p=><article className="project-card" key={p.name}><div className="project-card-top"><span>{p.type}</span><small>{p.status}</small></div><h3>{p.name}</h3><p>{p.description}</p><a href={p.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15}/></a></article>)}</div> },
  SKILLS: { title: 'My skill tree', icon: Sparkles, body: <div className="skill-grid">{skills.map(s=><div className="skill-node" key={s.name}><span>{s.name}</span><small>{s.group}</small></div>)}</div> },
  JOURNEY: { title: 'The journey so far', icon: Trophy, body: <div className="timeline">{milestones.map((m,i)=><div className="timeline-item" key={m.title}><b>0{i+1}</b><div><h3>{m.title}</h3><p>{m.detail}</p></div></div>)}</div> },
  CONTACT: { title: 'Let’s connect', icon: Mail, body: <><p>Have an interesting project, an open-source opportunity or just want to talk tech? Find me here.</p><div className="contact-links"><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Heart/> LinkedIn <ArrowUpRight/></a><a href={`mailto:${profile.email}`}><Mail/> Email <ArrowUpRight/></a></div></> },
};

function StartScreen({ onStart }) {
  return <div className="start-screen"><div className="start-grid"/><div className="start-content"><div className="eyebrow"><span className="pulse-dot"/> AN INTERACTIVE DEVELOPER PORTFOLIO</div><div className="start-mark"><span>H</span></div><h1>Harsimrat's<br/><em>DevWorld</em></h1><p>Every project tells a story.<br/>Step inside and explore mine.</p><button className="primary-button" onClick={onStart}> <Joystick size={18}/> START EXPLORING <ArrowUpRight size={17}/></button><div className="start-foot"><span>BUILT WITH CURIOSITY</span><span>EST. 2026</span></div></div><div className="start-orbit orbit-one"/><div className="start-orbit orbit-two"/></div>;
}

function MobilePad({ setVector, jump }) {
  const press = (x,y) => setVector({x,y});
  return <div className="mobile-pad" onContextMenu={e=>e.preventDefault()}>
    <div className="dpad"><button onTouchStart={()=>press(0,1)} onTouchEnd={()=>press(0,0)} onMouseDown={()=>press(0,1)} onMouseUp={()=>press(0,0)} aria-label="Move forward"><ArrowDown/></button><div><button onTouchStart={()=>press(-1,0)} onTouchEnd={()=>press(0,0)} onMouseDown={()=>press(-1,0)} onMouseUp={()=>press(0,0)} aria-label="Move left">‹</button><button onTouchStart={()=>press(1,0)} onTouchEnd={()=>press(0,0)} onMouseDown={()=>press(1,0)} onMouseUp={()=>press(0,0)} aria-label="Move right">›</button></div><button onTouchStart={()=>press(0,-1)} onTouchEnd={()=>press(0,0)} onMouseDown={()=>press(0,-1)} onMouseUp={()=>press(0,0)} aria-label="Move backward"><ArrowDown/></button></div>
    <button className="jump-button" onClick={jump}>JUMP</button>
  </div>;
}

function Overlay({ selected, onClose }) {
  if (!selected || !contentMap[selected]) return null;
  const item = contentMap[selected]; const Icon = item.icon;
  return <div className="panel-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}><section className="info-panel"><div className="panel-top"><span><Icon size={16}/> FIELD NOTES / {selected}</span><button onClick={onClose} aria-label="Close panel"><X/></button></div><h2>{item.title}</h2><div className="panel-body">{item.body}</div><div className="panel-bottom"><span>HARSIMRAT · DEVWORLD</span><span>ESC TO CLOSE</span></div></section></div>;
}

export default function App() {
  const [started,setStarted] = useState(false);
  const [selected,setSelected] = useState('');
  const [mobileVector,setMobileVector] = useState({x:0,y:0});
  const [menuOpen,setMenuOpen] = useState(false);
  const [showHelp,setShowHelp] = useState(true);
  const choose = name => { setSelected(name); setMenuOpen(false); };
  const jump = () => window.dispatchEvent(new KeyboardEvent('keydown',{code:'Space',bubbles:true}));
  return <main className="app-shell">
    {!started ? <StartScreen onStart={()=>setStarted(true)}/> : <>
      <div className="game-canvas"><Canvas shadows camera={{position:[0,5,7],fov:52}} dpr={[1,1.7]} gl={{antialias:true, powerPreference:'high-performance'}}><Suspense fallback={null}><World onSelect={choose} mobileVector={mobileVector} started={started}/></Suspense></Canvas><Loader containerStyles={{background:'transparent'}} innerStyles={{background:'#e4a34c'}} barStyles={{background:'#e4a34c'}} dataStyles={{color:'#fff'}} /></div>
      <header className="game-header"><a className="brand" href="#top"><span className="brand-icon">H</span><span>HARSIMRAT <small>DEVWORLD</small></span></a><nav>{['ABOUT','PROJECTS','SKILLS','JOURNEY','CONTACT'].map(n=><button key={n} onClick={()=>choose(n)}>{n}</button>)}</nav><button className="menu-toggle" onClick={()=>setMenuOpen(!menuOpen)}><Menu/></button><a className="github-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={14}/></a></header>
      {menuOpen && <div className="mobile-menu">{['ABOUT','PROJECTS','SKILLS','JOURNEY','CONTACT'].map(n=><button key={n} onClick={()=>choose(n)}>{n}</button>)}</div>}
      <div className="world-title"><span className="live-label"><i/> WORLD ONLINE</span><h1>THE<br/><em>DEVVERSE</em></h1><p>Explore the places that make up my journey.</p></div>
      <div className="quest-card"><div className="quest-icon"><Map size={18}/></div><div><small>ACTIVE QUEST</small><b>Discover my world</b><span>Visit the glowing landmarks</span></div><span className="quest-count">01 / 05</span></div>
      {showHelp && <div className="controls-hint"><button className="hint-close" onClick={()=>setShowHelp(false)}><X size={13}/></button><b><MousePointer2 size={14}/> HOW TO EXPLORE</b><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move around</span><span><kbd>SPACE</kbd> Jump</span><span>Tap a landmark to open it</span></div>}
      <MobilePad setVector={setMobileVector} jump={jump}/>
      <div className="bottom-status"><span><ShieldCheck size={14}/> PORTFOLIO BUILD 0.1</span><span>MOVE TO EXPLORE <i>·</i> CLICK TO INTERACT</span></div>
      <Overlay selected={selected} onClose={()=>setSelected('')}/>
    </>}
  </main>;
}