import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, ArrowUpRight, BookOpen, Github, GraduationCap,
  Info, Joystick, Linkedin, Mail, Map, Menu, MousePointer2, Rocket,
  ShieldCheck, Sparkles, Trophy, X, ScrollText, Compass,
} from 'lucide-react';
const GameCanvas = lazy(() => import('./world/GameCanvas.jsx'));
import { profile, projects, skills, milestones, experience, devLog, learningTracks } from './data/portfolio.js';

const sections = ['ABOUT', 'EXPERIENCE', 'SKILLS', 'PROJECTS', 'TROPHIES', 'BOOKS', 'DEV LOG', 'CONTACT'];


class WorldErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="world-error" role="alert">
          <div>
            <b>THE 3D WORLD COULDN'T LOAD</b>
            <p>The portfolio sections are still available. You can try loading the experience again.</p>
            <button onClick={() => window.location.reload()}>RELOAD EXPERIENCE</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const contentMap = {
  ABOUT: {
    title: 'The person behind the keyboard',
    icon: Info,
    body: <><p>{profile.intro}</p><div className="profile-note"><span>BASED IN</span><b>{profile.location}</b><span>FOCUS</span><b>Java · Backend · Product building</b></div></>,
  },
  EXPERIENCE: {
    title: 'Where I am learning by building',
    icon: GraduationCap,
    body: <div className="experience-list">{experience.map((item) => <article className="experience-card" key={item.title}><div className="experience-meta"><span>{item.eyebrow}</span><small>{item.period}</small></div><h3>{item.title}</h3><b>{item.organization}</b><p>{item.detail}</p></article>)}</div>,
  },
  SKILLS: {
    title: 'My skill tree',
    icon: Sparkles,
    body: <><p className="section-intro">A snapshot of the tools and concepts I am using or actively learning.</p><div className="skill-grid">{skills.map((skill) => <div className="skill-node" key={skill.name}><span>{skill.name}</span><small>{skill.group}</small></div>)}</div></>,
  },
  PROJECTS: {
    title: 'Things I am building',
    icon: Rocket,
    body: <div className="project-list">{projects.map((project) => <article className="project-card" key={project.name}><div className="project-card-top"><span>{project.type}</span><small>{project.status}</small></div><h3>{project.name}</h3><p>{project.description}</p>{project.url ? <a href={project.url} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={15}/></a> : <span className="project-link-pending">Repository link will be added when verified</span>}</article>)}</div>,
  },
  TROPHIES: {
    title: 'Progress, not pretend trophies',
    icon: Trophy,
    body: <><p className="section-intro">A few real milestones from the journey so far. No inflated numbers or made-up awards.</p><div className="timeline">{milestones.map((item, index) => <div className="timeline-item" key={item.title}><b>0{index + 1}</b><div><h3>{item.title}</h3><p>{item.detail}</p></div></div>)}</div></>,
  },
  BOOKS: {
    title: 'The learning shelf',
    icon: BookOpen,
    body: <><p className="section-intro">A living list of the areas shaping my engineering journey.</p><div className="learning-list">{learningTracks.map((track) => <article className="learning-card" key={track.title}><BookOpen size={17}/><div><h3>{track.title}</h3><p>{track.detail}</p></div></article>)}</div></>,
  },
  'DEV LOG': {
    title: 'Notes from the build',
    icon: ScrollText,
    body: <div className="dev-log">{devLog.map((entry) => <article className="dev-log-entry" key={entry.title}><span>{entry.date}</span><div><h3>{entry.title}</h3><p>{entry.detail}</p></div></article>)}</div>,
  },
  CONTACT: {
    title: 'Find me around the web',
    icon: Mail,
    body: <><p>For project updates, collaboration and conversations, you can reach me through any of these channels.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail/> Email <span>{profile.email}</span><ArrowUpRight/></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight/></a><a href={profile.github} target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight/></a></div><p className="contact-note">Open to learning, building and connecting with fellow developers.</p></>,
  },
};

function StartScreen({ onStart, onSkip }) {
  return <div className="start-screen">
    <div className="start-grid"/>
    <div className="start-content">
      <div className="eyebrow"><span className="pulse-dot"/> AN INTERACTIVE DEVELOPER PORTFOLIO</div>
      <div className="start-mark"><span>H</span></div>
      <h1>Harsimrat's<br/><em>DevWorld</em></h1>
      <p>Not just a portfolio.<br/>A world built from things I make and learn.</p>
      <button className="primary-button" onClick={onStart}><Joystick size={18}/> START QUEST <ArrowUpRight size={17}/></button>
      <button className="skip-intro" onClick={onSkip}>SKIP INTRO · SHOW PORTFOLIO <ArrowDown size={13}/></button>
      <div className="start-foot"><span>BUILT WITH CURIOSITY</span><span>WORLD 01 · THE BUILDER'S GROVE</span></div>
    </div>
    <div className="start-orbit orbit-one"/><div className="start-orbit orbit-two"/>
  </div>;
}

function MobilePad({ setVector, jump, rest, webShoot }) {
  const press = (x, y) => (event) => { event.preventDefault(); event.currentTarget.setPointerCapture(event.pointerId); setVector({ x, y }); };
  const release = () => setVector({ x: 0, y: 0 });
  return <div className="mobile-pad" onContextMenu={(event) => event.preventDefault()}>
    <div className="dpad">
      <button onPointerDown={press(0, 1)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} aria-label="Move forward"><ArrowUp/></button>
      <div>
        <button onPointerDown={press(-1, 0)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} aria-label="Move left">‹</button>
        <button onPointerDown={press(1, 0)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} aria-label="Move right">›</button>
      </div>
      <button onPointerDown={press(0, -1)} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} aria-label="Move backward"><ArrowDown/></button>
    </div>
    <button className="jump-button" onClick={jump} aria-label="Jump">JUMP</button><button className="rest-button" onClick={rest} aria-label="Lie down or stand up">REST</button><button className="web-button" onClick={webShoot} aria-label="Shoot web">WEB</button>
  </div>;
}

function Overlay({ selected, onClose }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!selected || !contentMap[selected]) return undefined;

    const previouslyFocused = document.activeElement;
    const panel = panelRef.current;
    const firstFocusable = panel?.querySelector('button, a[href], input, [tabindex]:not([tabindex="-1"])');
    firstFocusable?.focus();

    const keepFocusInside = (event) => {
      if (event.key !== 'Tab' || !panel) return;
      const focusable = [...panel.querySelectorAll('button, a[href], input, [tabindex]:not([tabindex="-1"])')]
        .filter((element) => !element.disabled && element.getAttribute('aria-hidden') !== 'true');
      if (!focusable.length) {
        event.preventDefault();
        panel.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', keepFocusInside);
    return () => {
      document.removeEventListener('keydown', keepFocusInside);
      if (previouslyFocused instanceof HTMLElement && previouslyFocused.isConnected) {
        previouslyFocused.focus();
      } else {
        document.querySelector('.menu-toggle')?.focus();
      }
    };
  }, [selected]);

  if (!selected || !contentMap[selected]) return null;
  const item = contentMap[selected];
  const Icon = item.icon;
  return <div className="panel-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section ref={panelRef} className="info-panel" role="dialog" aria-modal="true" aria-labelledby="panel-title" tabIndex={-1}>
      <div className="panel-top"><span><Icon size={16}/> FIELD NOTES / {selected}</span><button onClick={onClose} aria-label="Close panel"><X/></button></div>
      <h2 id="panel-title">{item.title}</h2>
      <div className="panel-body">{item.body}</div>
      <div className="panel-bottom"><span>HARSIMRAT · DEVWORLD</span><span>ESC TO CLOSE</span></div>
    </section>
  </div>;
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState('');
  const [mobileVector, setMobileVector] = useState({ x: 0, y: 0 });
  const [menuOpen, setMenuOpen] = useState(false);
  const [showHelp, setShowHelp] = useState(true);
  const [visited, setVisited] = useState([]);
  const menuToggleRef = useRef(null);

  const choose = (name) => {
    setMobileVector({ x: 0, y: 0 });
    setSelected(name);
    setMenuOpen(false);
    setVisited((current) => current.includes(name) ? current : [...current, name]);
  };
  const start = () => setStarted(true);
  const skipIntro = () => { setStarted(true); choose('ABOUT'); };
  const triggerKey = (code) => {
    window.dispatchEvent(new KeyboardEvent('keydown', { code, bubbles: true }));
    window.dispatchEvent(new KeyboardEvent('keyup', { code, bubbles: true }));
  };
  const jump = () => triggerKey('Space');
  const webShoot = () => triggerKey('KeyE');
  const rest = () => { window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyL', bubbles: true })); window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyL', bubbles: true })); };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (!started && event.code === 'Enter') start();
      if (event.code === 'Escape') {
        setSelected('');
        setMenuOpen(false);
        if (window.matchMedia('(max-width: 760px)').matches) {
          window.requestAnimationFrame(() => menuToggleRef.current?.focus());
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [started]);

  return <main className="app-shell">
    {!started ? <StartScreen onStart={start} onSkip={skipIntro}/> : <>
      <div className="game-canvas"><WorldErrorBoundary><Suspense fallback={<div className="world-loading" role="status">Loading your world…</div>}><GameCanvas onSelect={choose} mobileVector={mobileVector} started={started} paused={!!selected || menuOpen}/></Suspense></WorldErrorBoundary></div>
      <header className="game-header">
        <a className="brand" href="#top" onClick={(event) => { event.preventDefault(); setSelected(''); }}><span className="brand-icon">H</span><span>HARSIMRAT <small>DEVWORLD</small></span></a>
        <nav aria-label="Portfolio sections">{sections.map((name) => <button key={name} onClick={() => choose(name)} className={selected === name ? 'active' : ''}>{name}</button>)}</nav>
        <button ref={menuToggleRef} className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu" aria-expanded={menuOpen}><Menu/></button>
        <a className="github-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={14}/></a>
      </header>
      {menuOpen && <div className="mobile-menu">{sections.map((name) => <button key={name} onClick={() => choose(name)}>{name}</button>)}</div>}
      <div className="world-title"><span className="live-label"><i/> WORLD 01 · THE BUILDER'S GROVE</span><h1>THE<br/><em>DEVVERSE</em></h1><p>{profile.role}. Explore the places that make up my journey.</p></div>
      <div className={`quest-card ${visited.length === sections.length ? 'quest-complete' : ''}`} aria-label={`Exploration progress: ${visited.length} of ${sections.length} landmarks discovered`}><div className="quest-icon"><Compass size={18}/></div><div className="quest-copy"><small>{visited.length === sections.length ? 'QUEST COMPLETE' : 'ACTIVE QUEST'}</small><b>{visited.length === sections.length ? 'World discovered' : 'Discover my world'}</b><span>{visited.length === sections.length ? 'Every landmark explored' : 'Visit the glowing landmarks'}</span><div className="quest-progress" role="progressbar" aria-label="Landmarks discovered" aria-valuemin="0" aria-valuemax={sections.length} aria-valuenow={visited.length}><i style={{ width: `${(visited.length / sections.length) * 100}%` }}/></div></div><span className="quest-count">{String(visited.length).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}</span></div>
      {showHelp && !selected && !menuOpen && <div className="controls-hint"><button className="hint-close" onClick={() => setShowHelp(false)} aria-label="Dismiss controls"><X size={13}/></button><b><MousePointer2 size={14}/> HOW TO EXPLORE</b><span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> Move around</span><span><kbd>SPACE</kbd> Jump</span><span><kbd>L</kbd> Lie down / stand up</span><span><kbd>E</kbd> Shoot a web strand</span><span>Tap a glowing landmark to explore</span></div>}
      {!selected && !menuOpen && <MobilePad setVector={setMobileVector} jump={jump} rest={rest} webShoot={webShoot}/>}
      <div className="bottom-status"><span><ShieldCheck size={14}/> PORTFOLIO BUILD 0.2</span><span>MOVE TO EXPLORE <i>·</i> CLICK TO INTERACT</span></div>
      <Overlay selected={selected} onClose={() => setSelected('')}/>
    </>}
  </main>;
}
