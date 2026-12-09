import hair from "../../../assets/images/hero2.jpg";
import makeup from "../../../assets/images/hero3.jpg";
import nails from "../../../assets/images/hero1.jpg";
import grooming from "../../../assets/images/hero4.jpg";
const photoFor=c=>/makeup|bridal/i.test(c)?makeup:/beard|groom/i.test(c)?grooming:/nail/i.test(c)?nails:/hair/i.test(c)?hair:null;
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Scissors, Sparkles, Flower2, Hand, UserRound, Search, ArrowUpRight } from "lucide-react";
import HairOffer from "../../../components/common/HairOffer/HairOffer";
import "../SalonPages.css";
import { getAllServices } from "../../../services/service.service";
const icons = [Scissors, Sparkles, Flower2, Hand, UserRound];
export default function Services(){
 const [groups,setGroups]=useState([]), [query,setQuery]=useState(""), [category,setCategory]=useState("All"), [status,setStatus]=useState("loading"), [attempt,setAttempt]=useState(0);
 useEffect(()=>{let active=true; setStatus("loading"); getAllServices().then(r=>{if(active){setGroups(r.data.data || []);setStatus("ready");}}).catch(()=>{if(active)setStatus("error");});return()=>{active=false};},[attempt]);
 const visible=groups.filter(g=>category==="All"||g.category===category).map(g=>({...g,items:g.items.filter(s=>(s+" "+g.category).toLowerCase().includes(query.trim().toLowerCase()))})).filter(g=>g.items.length);
 return <main className="salon-page"><section className="salon-hero"><span className="salon-kicker">THE AYLISH EXPERIENCE</span><h1>Beauty, tailored to you.</h1><p>Explore our hair, skin, makeup and grooming treatments. Find your perfect service and request an appointment.</p><Link className="salon-primary" to="/appointment">Book an appointment <ArrowUpRight size={17}/></Link></section><section className="salon-wrap"><div className="salon-section-heading"><span className="salon-kicker">OUR TREATMENT MENU</span><h2>Discover your next look</h2></div><div className="salon-search"><Search size={20}/><input aria-label="Search services" placeholder="Search hair, facial, makeup…" value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="salon-tabs">{["All",...groups.map(g=>g.category)].map(c=><button type="button" key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>{status==="loading"?<p role="status">Loading treatments…</p>:status==="error"?<div role="alert">Unable to load treatments. <button className="salon-secondary" onClick={()=>setAttempt(a=>a+1)}>Try again</button></div>:<><p className="salon-muted">{visible.reduce((n,g)=>n+g.items.length,0)} treatments found</p><div className="salon-service-grid">{visible.map(g=>{const Icon=icons[groups.findIndex(x=>x.category===g.category)%icons.length];return <article className="salon-panel" key={g.category}>{photoFor(g.category)&&<img className="salon-service-photo" src={photoFor(g.category)} alt={g.category+" inspiration"} loading="lazy"/>}<div className="salon-card-heading"><span className="salon-icon"><Icon size={24}/></span><div><h2>{g.category}</h2><small>{g.items.length} treatments</small></div></div><div>{g.items.map(s=><Link className="salon-service-row" key={s} to={"/appointment?service="+encodeURIComponent(s)}><span>{s}</span><ArrowUpRight size={16}/></Link>)}</div></article>})}</div>{!visible.length&&<p>No matching treatments. Try another search.</p>}</>}<HairOffer/></section></main>
}
