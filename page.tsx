'use client';

import { useState } from 'react';
import { ArrowRight, Play, Film, Sparkles, Image as ImageIcon, Clapperboard, Menu, X, WandSparkles, Video, Layers3 } from 'lucide-react';

const examples = [
  { title: 'Beyond the horizon', type: 'Cinematic adventure', cls: 'scene scene-one', time: '00:08' },
  { title: 'A world of wonder', type: 'Fantasy film', cls: 'scene scene-two', time: '00:12' },
  { title: 'The last sunset', type: 'Visual storytelling', cls: 'scene scene-three', time: '00:06' },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [prompt, setPrompt] = useState('A cinematic shot of a futuristic city at sunset, dramatic lighting...');
  const [notice, setNotice] = useState('');
  const message = (text: string) => { setNotice(text); window.setTimeout(() => setNotice(''), 3200); };

  return <main>
    <header className="topbar wrap">
      <a className="brand" href="#home" aria-label="Frameflow home"><span className="brand-mark"><Film size={25}/><span>F</span></span><span>FRAMEFLOW</span></a>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        <a href="#explore" onClick={() => setMenuOpen(false)}>Explore</a><a href="#features" onClick={() => setMenuOpen(false)}>Features</a><a href="#how" onClick={() => setMenuOpen(false)}>How it works</a>
        <button className="mobile-auth" onClick={() => message('Account sign-in will be added in the next development stage.')}>Sign in</button>
      </nav>
      <div className="nav-actions"><button className="signin" onClick={() => message('Account sign-in will be added in the next development stage.')}>Sign in</button><button className="button button-small" onClick={() => message('Account creation will be added in the next development stage.')}>Get started <ArrowRight size={16}/></button></div>
      <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero wrap" id="home">
      <div className="hero-copy"><div className="eyebrow"><span className="pulse"/> YOUR AI FILMMAKING SPACE</div>
        <h1>Your imagination.<br/><span>Your next movie.</span></h1>
        <p className="hero-text">Turn the ideas in your head into moving pictures. Create scenes, explore visual stories and bring your imagination to life.</p>
        <div className="hero-buttons"><button className="button" onClick={() => message('The creation studio is coming in the next development stage.')}>Start creating <ArrowRight size={18}/></button><a className="watch-link" href="#explore"><span><Play size={14} fill="currentColor"/></span> Explore creations</a></div>
        <div className="hero-note"><Sparkles size={15}/> A new way to imagine what’s possible</div>
      </div>
      <div className="hero-art"><div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="glow-ball"/><div className="art-card card-back"><span>SCENE 02</span><div className="mini-sun"/></div><div className="art-card card-front"><div className="art-top"><span><span className="live-dot"/> PREVIEW</span><span>16:9</span></div><div className="mountain mountain-a"/><div className="mountain mountain-b"/><div className="art-bottom"><span>ANOTHER WORLD</span><span>▶</span></div></div><div className="floating-chip chip-one"><WandSparkles size={16}/> AI magic</div><div className="floating-chip chip-two"><Video size={16}/> Your story, moving</div></div>
    </section>

    <section className="prompt-section wrap"><div className="prompt-box"><div className="prompt-head"><span><Sparkles size={16}/> TRY AN IDEA</span><span className="demo-label">PROMPT PREVIEW</span></div><textarea value={prompt} onChange={e => setPrompt(e.target.value)} aria-label="Example video prompt"/><div className="prompt-foot"><span>Describe the scene you imagine</span><button className="button button-small" onClick={() => message('AI video generation is not connected yet. This is a visual preview of the future studio.')}>Imagine this <ArrowRight size={15}/></button></div></div></section>

    <section className="section wrap" id="explore"><div className="section-heading"><div><div className="eyebrow">MADE WITH IMAGINATION</div><h2>Stories can start anywhere.</h2></div><p>Explore the kind of cinematic moments you’ll be able to create with Frameflow.</p></div><div className="examples">{examples.map((item, i) => <article className="example" key={item.title}><div className={item.cls}><span className="scene-number">0{i+1}</span><span className="scene-play"><Play size={17} fill="currentColor"/></span><span className="scene-time">{item.time}</span></div><div className="example-meta"><div><h3>{item.title}</h3><p>{item.type}</p></div><ArrowRight size={18}/></div></article>)}</div></section>

    <section className="section feature-section" id="features"><div className="wrap"><div className="section-heading"><div><div className="eyebrow">YOUR CREATIVE TOOLKIT</div><h2>From a simple idea<br/>to a whole new world.</h2></div><p>Build your visual ideas step by step with tools designed around the way you imagine.</p></div><div className="feature-grid"><article className="feature-card"><span className="feature-icon"><WandSparkles/></span><h3>Text to video</h3><p>Describe a scene in your own words and turn your idea into a moving visual.</p></article><article className="feature-card"><span className="feature-icon"><ImageIcon/></span><h3>Image to video</h3><p>Start with an image and imagine how that moment could move.</p></article><article className="feature-card"><span className="feature-icon"><Layers3/></span><h3>Build your story</h3><p>Bring scenes and creative concepts together into a bigger vision.</p></article></div></div></section>

    <section className="section wrap how-section" id="how"><div className="eyebrow">A SIMPLE CREATIVE FLOW</div><h2>Imagine it. Describe it.<br/><span>Bring it to life.</span></h2><div className="steps"><div><b>01</b><h3>Start with an idea</h3><p>Think of a moment, a character or a world.</p></div><div><b>02</b><h3>Shape your scene</h3><p>Describe what you want to see and set your direction.</p></div><div><b>03</b><h3>Create and explore</h3><p>Generate, review and refine your visual story.</p></div></div></section>

    <footer className="footer wrap"><a className="brand" href="#home"><span className="brand-mark"><Film size={22}/><span>F</span></span><span>FRAMEFLOW</span></a><p>Your imagination. Your next movie.</p><span>© 2026 Frameflow. Built for creators.</span></footer>
    {notice && <div className="toast" role="status">{notice}</div>}
  </main>;
}
