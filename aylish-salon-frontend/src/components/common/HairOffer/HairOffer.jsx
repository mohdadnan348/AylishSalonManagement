import {photoFor,recoverPhoto} from "../../../assets/photos";
import "./HairOffer.css";
import {useEffect,useState} from "react";
import api from "../../../services/api";
export default function HairOffer() {
 const [offers,setOffers]=useState([]);
 useEffect(()=>{let live=true;api.get("/offers").then(r=>{if(live)setOffers(r.data)}).catch(console.error);return()=>{live=false};},[]);
 if(!offers.length)return null;
 return <section className="ay-hair-offer" aria-label="Hair makeover offers">
 <div className="ay-offer-intro"><span className="ay-offer-badge">SPECIAL OFFERS</span><h2>Salon Specials</h2><p>Discover our exclusive beauty and hair offers.</p></div>
 <div className="ay-offer-grid">{offers.map(({name,price,starting,badge,_id})=><article key={_id} className="ay-offer-item"><img className="ay-offer-photo" src={photoFor(name).src} onError={e=>recoverPhoto(e,photoFor(name).fallback)} alt={name+" inspiration"} loading="lazy"/>{badge && <span className="ay-offer-badge">{badge}</span>}<h3>{name}</h3><p>{starting ? "Starting from " : ""}<strong>₹{price.toLocaleString("en-IN")}</strong></p><a href={"https://wa.me/916306795485?text="+encodeURIComponent(`Hello Aylish Salon, I would like to book the ${name} offer (${starting ? "starting from " : ""}₹${price}). Please share availability.`)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ↗</a></article>)}</div>
 <p className="ay-offer-note">Individual service prices. Contact the salon to confirm availability and final pricing.</p><a className="ay-offer-call" href="tel:+919935562426">Call to book: +91 99355 62426</a>
 </section>;
}
