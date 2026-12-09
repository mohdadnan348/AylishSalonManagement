import "./HairOffer.css";
const offers = [["Hair Botox",2999],["Kerabonding",2899],["Global Hair Colour",1800],["Highlights",1500,true],["Balayage Hair Colour",2500]];
export default function HairOffer() {
 return <section className="ay-hair-offer" aria-label="Hair makeover offers">
 <div className="ay-offer-intro"><span className="ay-offer-badge">WOW • 50% OFFER</span><h2>Hair Makeover Specials</h2><p>Discover our exclusive hair treatment and colour offers.</p></div>
 <div className="ay-offer-grid">{offers.map(([name,price,starting])=><article key={name} className="ay-offer-item"><h3>{name}</h3><p>{starting ? "Starting from " : ""}<strong>₹{price.toLocaleString("en-IN")}</strong></p><a href={"https://wa.me/916306795485?text="+encodeURIComponent(`Hello Aylish Salon, I would like to book the ${name} offer (${starting ? "starting from " : ""}₹${price}). Please share availability.`)} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp ↗</a></article>)}</div>
 <p className="ay-offer-note">Individual service prices. Contact the salon to confirm availability and final pricing.</p><a className="ay-offer-call" href="tel:+919935562426">Call to book: +91 99355 62426</a>
 </section>;
}
