import React,{useEffect,useRef,useState} from 'react';
import {Link,useNavigate} from 'react-router-dom';
import {ArrowUpRight,ChevronLeft,ChevronRight,Compass,Menu,Volume2,VolumeX,Play,MapPin,Mountain,Heart,Users,Camera,Route,CalendarDays, X} from 'lucide-react';

const media='/media/';
const destinations=[
 {name:'Ladakh',sub:'High-altitude roads & Himalayan landscapes',tag:'UPLOADED JOURNEY',video:'hero-ladakh.mp4',available:true},
 {name:'Gulmarg',sub:'Snow peaks & mountain escapes',tag:'UPLOADED JOURNEY',video:'forest-retreat.mp4',available:true},
 {name:'Kashmir',sub:'Valleys, lakes & mountain stories',tag:'UPLOADED JOURNEY',video:'tropical-escape.mp4',available:true},
 {name:'Rajasthan',sub:'Culture, colour & heritage',tag:'MEDIA NEEDED',video:'table-stories.mp4',available:false},
 {name:'Kerala',sub:'Backwaters & green landscapes',tag:'MEDIA NEEDED',video:'forest-retreat.mp4',available:false},
 {name:'Meghalaya',sub:'Waterfalls & living roots',tag:'MEDIA NEEDED',video:'hero-ladakh.mp4',available:false}
];
const emotions=[
 ['Adventure','For the roads less travelled','↗','hero-ladakh.mp4'],
 ['Peace & solitude','Find room to breathe','◌','forest-retreat.mp4'],
 ['Mountains','Go where the air feels different','⌁','hero-ladakh.mp4'],
 ['Culture & heritage','Stories etched into places','✳','table-stories.mp4'],
 ['Food & flavours','Follow the taste of somewhere new','⌖','tropical-escape.mp4'],
 ['Spirituality','Journeys that bring you closer','☼','forest-retreat.mp4'],
 ['Wildlife & nature','Step into the living world','❋','forest-retreat.mp4'],
 ['Hidden gems','The places worth keeping close','✧','tropical-escape.mp4']
];
const features=[
 [Compass,'Discover by feeling','Find places through moods, interests and the experiences you want to remember.'],
 [Route,'AI trip planner','Turn a travel idea into a practical itinerary with routes, timing and budget.'],
 [Users,'Find your tribe','Meet travellers with similar plans, interests and pace.'],
 [Camera,'Travel stories & reels','Explore real journeys, save inspiring places and share your own perspective.'],
 [MapPin,'Local experiences','Connect with local guides, storytellers and independent experiences.'],
 [Heart,'Travel memories','Collect journeys in your passport and turn moments into lasting stories.']
];
function Video({src,className='',muted=true,active=true,poster}){const ref=useRef(null);useEffect(()=>{if(!ref.current)return;if(active){ref.current.play().catch(()=>{});}else{ref.current.pause();ref.current.currentTime=0;}},[active,src]);return <video ref={ref} className={className} src={media+src} muted={muted} playsInline loop preload="metadata" poster={poster}/>;}
function Bell(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(880,c.currentTime);o.frequency.exponentialRampToValueAtTime(660,c.currentTime+.32);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+.025);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.7);o.connect(g);g.connect(c.destination);o.start();o.stop(c.currentTime+.72);o.onended=()=>c.close();}catch{}}
export default function App(){
 const [sound,setSound]=useState(false),[active,setActive]=useState(0),[menu,setMenu]=useState(false),[transition,setTransition]=useState(false),[modal,setModal]=useState('');
 const [user,setUser]=useState(()=>{try{return JSON.parse(localStorage.getItem('saarthi_user')||'null')}catch{return null}});
 const [token,setToken]=useState(()=>localStorage.getItem('saarthi_access')||'');
 const sessionRestoreStarted=useRef(false);
 const [form,setForm]=useState({name:'',email:'',password:'',caption:'',destination:'',title:'',budget:''});
 const [notice,setNotice]=useState(''),[busy,setBusy]=useState(false);
 const api=async(path,options={})=>{const headers={'Content-Type':'application/json',...(options.headers||{})};if(token)headers.Authorization='Bearer '+token;const apiBase=(import.meta.env.VITE_API_URL||`${window.location.protocol}//${window.location.hostname}:5000`).replace(/\/$/,'');let res;try{res=await fetch(apiBase+'/api'+path,{...options,headers,credentials:'include'});}catch{throw new Error('Could not reach Saarthi. Check that the API is running and that this device can reach it.');}const data=await res.json().catch(()=>({}));if(!res.ok){const error=new Error(data.message||`Request failed (${res.status})`);error.status=res.status;throw error;}return data};
 useEffect(()=>{if(sessionRestoreStarted.current)return;sessionRestoreStarted.current=true;const restoreSession=async()=>{try{const data=await api('/auth/refresh',{method:'POST'});setUser(data.user);setToken(data.accessToken);localStorage.setItem('saarthi_user',JSON.stringify(data.user));localStorage.setItem('saarthi_access',data.accessToken);}catch(error){if(error.status===401){setUser(null);setToken('');localStorage.removeItem('saarthi_user');localStorage.removeItem('saarthi_access');}}};restoreSession()},[]);
 const updateForm=e=>setForm(v=>({...v,[e.target.name]:e.target.value}));
 const submitModal=async e=>{e.preventDefault();setBusy(true);setNotice('');try{
 if(modal==='Login'||modal==='Sign up'){const data=await api('/auth/'+(modal==='Login'?'login':'register'),{method:'POST',body:JSON.stringify({name:form.name,email:form.email,password:form.password})});setUser(data.user);setToken(data.accessToken);localStorage.setItem('saarthi_user',JSON.stringify(data.user));localStorage.setItem('saarthi_access',data.accessToken);setModal('');}
 else if(modal==='Start planning'){const data=await api('/itineraries',{method:'POST',body:JSON.stringify({title:form.title||'My '+form.destination+' journey',destination:form.destination,budget:Number(form.budget)||0})});setNotice('Journey saved: '+data.title);}
 else if(modal==='Create a travel post'){await api('/posts',{method:'POST',body:JSON.stringify({caption:form.caption})});setNotice('Your post is published.');setForm(v=>({...v,caption:''}));}
 }catch(err){setNotice(err.message)}finally{setBusy(false)}};
 const logout=async()=>{try{await api('/auth/logout',{method:'POST'})}catch{}setUser(null);setToken('');localStorage.removeItem('saarthi_user');localStorage.removeItem('saarthi_access');};
 const nav=useNavigate(),hero=useRef(null),track=useRef(null),[focused,setFocused]=useState(0);
 const auth=(mode)=>{Bell();setTransition(true);setTimeout(()=>{setModal(mode);setTransition(false)},520)};
 const scroll=(id)=>document.getElementById(id)?.scrollIntoView({behavior:'smooth'});
 const shift=(dir)=>{const n=Math.max(0,Math.min(destinations.length-1,active+dir));setActive(n);track.current?.children[n]?.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});};
 const chooseDestination=(d)=>{setModal(d.available?`Explore ${d.name}`:`${d.name} — coming soon`);};
 useEffect(()=>{const el=track.current;if(!el)return;const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const i=[...el.children].indexOf(e.target);if(i>=0)setFocused(i);}}),{root:el,threshold:.65});[...el.children].forEach(x=>obs.observe(x));return()=>obs.disconnect()},[]);
 return <div className="app">
  <header className="nav"><Link to="/" className="brand"><span className="brand-mark">S</span> SAARTHI</Link><nav className={menu?'open':''}><button onClick={()=>scroll('explore')}>Explore India</button><button onClick={()=>scroll('experiences')}>Experiences</button><button onClick={()=>scroll('features')}>Why Saarthi</button><button onClick={()=>scroll('stories')}>Stories</button><button onClick={()=>user?setModal('Create a travel post'):auth('Login')}>Create</button></nav><div className="nav-actions"> {user?<><button className="login" onClick={()=>setModal('Create a travel post')}>Create post</button><button className="nav-cta" onClick={logout}>Log out · {user.name.split(' ')[0]}</button></>:<><button className="login" onClick={()=>auth('Login')}>Log in</button><button className="nav-cta" onClick={()=>auth('Sign up')}>Start exploring <ArrowUpRight size={15}/></button></>}<button className="mobile-menu" onClick={()=>setMenu(!menu)}><Menu/></button></div></header>
  <main>
   <section className="hero" ref={hero}><Video src="hero-ladakh.mp4" className="hero-video" muted={!sound}/><div className="hero-shade"/><div className="hero-top"><span>CURATED FOR THE WAY YOU FEEL</span><span>INDIA · BEYOND THE OBVIOUS</span></div><div className="hero-copy"><p className="eyebrow">YOUR JOURNEY, YOUR WAY</p><h1>Find your<br/><em>somewhere.</em></h1><p className="hero-desc">Not just places to go. Experiences that stay with you.</p><div className="hero-buttons"><button className="light-btn" onClick={()=>scroll('explore')}>Explore journeys <ArrowUpRight size={17}/></button><button className="round-play" onClick={()=>setSound(!sound)} aria-label="Toggle video sound">{sound?<Volume2/>:<VolumeX/>}</button><span className="sound-label">{sound?'SOUND ON':'SOUND OFF'}</span></div></div><div className="hero-bottom"><span>01 / 04 — THE HIMALAYAS</span><button onClick={()=>scroll('explore')}>SCROLL TO DISCOVER <span>↓</span></button><span>30° 22' N · 78° 04' E</span></div></section>
   <section className="intro section-pad"><div className="section-kicker">A DIFFERENT WAY TO TRAVEL <span>01 — 05</span></div><div className="intro-grid"><h2>Travel is not only<br/>about <em>where.</em></h2><p>It is about what you feel when you get there. Saarthi brings destinations, local voices and meaningful experiences together — so the journey starts with you.</p></div></section>
   <section id="explore" className="dest-section section-pad"><div className="section-head"><div><div className="section-kicker">EXPLORE INDIA <span>02 — 05</span></div><h2>One country.<br/><em>Endless ways in.</em></h2></div><div className="controls"><button onClick={()=>shift(-1)} aria-label="Previous destination"><ChevronLeft/></button><button onClick={()=>shift(1)} aria-label="Next destination"><ChevronRight/></button></div></div><div className="dest-track" ref={track}>{destinations.map((d,i)=><article className={'dest-card '+(focused===i?'focused':'')} key={d.name} onClick={()=>chooseDestination(d)}><Video src={d.video} active={focused===i} className="dest-video" muted/><div className="dest-overlay"/><div className="dest-tag">{d.tag}</div><div className="dest-info"><div><h3>{d.name}</h3><p>{d.sub}</p></div><span className="circle-arrow"><ArrowUpRight/></span></div>{!d.available&&<span className="coming">MORE STORIES COMING</span>}</article>)}</div><p className="scroll-hint">DRAG OR SWIPE TO EXPLORE <span>← →</span></p></section>
   <section id="experiences" className="experience-section section-pad"><div className="section-kicker">START WITH A FEELING <span>03 — 05</span></div><div className="section-head"><h2>What do you want<br/><em>to experience?</em></h2><p>Choose a feeling. We'll help you find the place.</p></div><div className="emotion-grid">{emotions.map(([name,desc,symbol,video],i)=><article className="emotion-card" key={name} onClick={()=>setModal(`${name} — discover journeys`)}><Video src={video} className="emotion-video" active={i===0} muted/><div className="emotion-overlay"/><span className="emotion-symbol">{symbol}</span><div className="emotion-copy"><h3>{name}</h3><p>{desc}</p></div><ArrowUpRight className="emotion-arrow"/></article>)}</div></section>
   <section id="features" className="features-section section-pad"><div className="section-kicker">THE SAARTHI EXPERIENCE <span>04 — 05</span></div><div className="feature-intro"><h2>More than a map.<br/><em>A travel companion.</em></h2><p>From the first spark of inspiration to the stories you bring home, everything belongs in one place.</p></div><div className="feature-grid">{features.map(([Icon,title,desc],i)=><article className="feature" key={title}><span className="feature-icon"><Icon size={21}/></span><span className="feature-no">0{i+1}</span><h3>{title}</h3><p>{desc}</p></article>)}</div></section>
   <section id="stories" className="stories-section"><div className="story-media"><Video src="tropical-escape.mp4" className="story-video" muted/></div><div className="story-copy"><div className="section-kicker">THE WORLD THROUGH YOUR EYES</div><h2>Real journeys.<br/><em>Personal stories.</em></h2><p>Discover travel through the people who live it, love it and take the road less travelled. Save a story, follow its trail, make it yours.</p><button className="dark-btn" onClick={()=>setModal('Travel stories & reels')}>Explore stories <ArrowUpRight size={17}/></button></div></section>
   <section className="planner section-pad"><div className="planner-inner"><div className="section-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Have a feeling.<br/><em>We'll find the way.</em></h2><p>Tell Saarthi what you want from your next trip. Let your journey take shape.</p><button className="light-btn" onClick={()=>user?setModal('Start planning'):auth('Login')}>Plan with Saarthi <ArrowUpRight size={17}/></button></div></section>
  </main>
  <footer><Link to="/" className="brand"><span className="brand-mark">S</span> SAARTHI</Link><p>Find your somewhere.</p><div className="footer-links"><button onClick={()=>scroll('explore')}>Explore</button><button onClick={()=>auth('Login')}>Log in</button><button onClick={()=>auth('Sign up')}>Join Saarthi</button></div><small>© 2026 SAARTHI. BUILT FOR THE JOURNEY.</small></footer>
  {transition&&<div className="transition-screen"/>}
  {modal&&<div className="modal-backdrop" onClick={()=>{setModal('');setNotice('')}}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setModal('')}><X/></button><span className="section-kicker">SAARTHI ACCOUNT & JOURNEYS</span><h2>{modal}</h2>
 {['Login','Sign up','Start planning','Create a travel post'].includes(modal)?<form className="modal-form" onSubmit={submitModal}>
 {modal==='Sign up'&&<input name="name" value={form.name} onChange={updateForm} placeholder="Your name" required/>}
 {['Login','Sign up'].includes(modal)&&<><input name="email" type="email" value={form.email} onChange={updateForm} placeholder="Email address" required/><input name="password" type="password" minLength="8" value={form.password} onChange={updateForm} placeholder="Password (at least 8 characters)" required/></>}
 {modal==='Start planning'&&<><input name="title" value={form.title} onChange={updateForm} placeholder="Journey title"/><input name="destination" value={form.destination} onChange={updateForm} placeholder="Destination (e.g. Rishikesh)" required/><input name="budget" type="number" min="0" value={form.budget} onChange={updateForm} placeholder="Estimated budget in INR"/></>}
 {modal==='Create a travel post'&&<textarea name="caption" value={form.caption} onChange={updateForm} placeholder="Share a travel moment..." required/>}
 <button className="dark-btn" disabled={busy}>{busy?'Please wait…':modal==='Login'?'Log in':modal==='Sign up'?'Create account':modal==='Start planning'?'Save journey':'Publish post'}</button></form>:<p>{modal.includes('coming soon')?'This destination is reserved for verified media and stories.':'Explore destination stories and experiences as the Saarthi platform grows.'}</p>}
 {notice&&<p className="notice">{notice}</p>}
 {['Login','Sign up'].includes(modal)&&<p className="switch-auth">{modal==='Login'?'New to Saarthi?':'Already have an account?'} <button onClick={()=>{setModal(modal==='Login'?'Sign up':'Login');setNotice('')}}>{modal==='Login'?'Create an account':'Log in'}</button></p>}
 <button className="text-button" onClick={()=>setModal('')}>Close</button></div></div>}
 </div>;
}
