import { photoFor, recoverPhoto } from "../../../assets/photos";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Clock,
  Scissors,
} from "lucide-react";
import HairOffer from "../../../components/common/HairOffer/HairOffer";
import { getAllPackages } from "../../../services/package.service";
import { getGalleryImages } from "../../../services/gallery.service";
import nails from "../../../assets/images/hero1.jpg";
import hair from "../../../assets/images/hero2.jpg";
import makeup from "../../../assets/images/hero3.jpg";
import grooming from "../../../assets/images/hero4.jpg";
import "./Home.css";
const treatments = [
  {
    name: "Hair artistry",
    detail: "Cuts, colour & restorative treatments",
    image: hair,
  },
  { name: "Makeup & bridal", detail: "Occasion-ready beauty", image: makeup },
  {
    name: "Nails & care",
    detail: "Manicure, pedicure & finishing touches",
    image: nails,
  },
  {
    name: "Men’s grooming",
    detail: "Personal style & grooming",
    image: grooming,
  },
];
export default function Home() {
  const [packages, setPackages] = useState([]),
    [gallery, setGallery] = useState([]);
  useEffect(() => {
    let live = true;
    getAllPackages()
      .then((r) => {
        if (live) setPackages((r.data || []).filter((p) => p.isActive));
      })
      .catch(console.error);
    getGalleryImages()
      .then((r) => {
        if (live) setGallery(r.data?.data || []);
      })
      .catch(console.error);
    return () => {
      live = false;
    };
  }, []);
  return (
    <div className="editorial-home">
      <section className="ed-hero">
        <div className="ed-copy">
          <span className="ed-kicker">AYLISH SALON / KANPUR</span>
          <h1>
            Beauty in
            <br />
            every <em>detail.</em>
          </h1>
          <p>
            From a fresh haircut to your most memorable occasions, discover
            beauty and grooming tailored to you.
          </p>
          <div className="ed-actions">
            <Link className="ed-button" to="/appointment">
              Reserve your visit <ArrowUpRight size={18} />
            </Link>
            <Link className="ed-text-link" to="/services">
              Explore treatments <ArrowRight size={16} />
            </Link>
          </div>
          <div className="ed-caption">
            <span>UNISEX SALON</span>
            <span>HAIR · BEAUTY · BRIDAL</span>
          </div>
        </div>
        <div className="ed-hero-photo">
          <img
            src="https://i.pinimg.com/1200x/42/99/c8/4299c8972de605d80f1cbb3087e572c3.jpg"
            onError={(e) => recoverPhoto(e, hair)}
            alt="Salon hair styling inspiration"
            fetchPriority="high"
          />
          <div className="ed-photo-label">
            THE ART OF BEAUTY <span>01 / AYLISH</span>
          </div>
        </div>
      </section>
      <div className="ed-strip">
        <span>
          <MapPin size={18} /> Chaman Ganj, Kanpur
        </span>
        <span>
          <Clock size={18} /> 10 AM – 11 PM · Tuesday closed
        </span>
        <span>
          <Scissors size={18} /> Hair, makeup & grooming
        </span>
      </div>
      <section className="ed-section">
        <div className="ed-heading">
          <div>
            <span className="ed-kicker">THE TREATMENT EDIT</span>
            <h2>Find your next look.</h2>
          </div>
          <Link className="ed-text-link" to="/services">
            All services <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="ed-treatment-grid">
          {treatments.map((t, i) => (
            <Link className="ed-treatment" to="/services" key={t.name}>
              <div className="ed-image">
                <img
                  src={photoFor(t.name).src}
                  onError={(e) => recoverPhoto(e, t.image)}
                  alt={t.name + " inspiration"}
                  loading="lazy"
                />
                <span>0{i + 1}</span>
              </div>
              <div className="ed-treatment-info">
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.detail}</p>
                </div>
                <ArrowUpRight size={22} />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <HairOffer />
      <section className="ed-feature">
        <img
          src={photoFor("bridal").src}
          onError={(e) => recoverPhoto(e, makeup)}
          alt="Bridal beauty inspiration"
          loading="lazy"
        />
        <div>
          <span className="ed-kicker">A LITTLE TIME FOR YOU</span>
          <h2>
            Make every occasion
            <br />
            <em>your own.</em>
          </h2>
          <p>
            Explore curated salon packages for weddings, celebrations and
            everyday self-care.
          </p>
          <Link className="ed-button" to="/packages">
            Discover packages <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      {packages.length > 0 && (
        <section className="ed-section">
          <div className="ed-heading">
            <div>
              <span className="ed-kicker">CURATED FOR YOU</span>
              <h2>Signature packages.</h2>
            </div>
            <Link className="ed-text-link" to="/packages">
              View all <ArrowUpRight size={17} />
            </Link>
          </div>
          <div className="ed-package-grid">
            {packages.slice(0, 3).map((p) => (
              <article key={p._id}>
                {p.image?.url && (
                  <img
                    className="ed-package-photo"
                    src={p.image.url}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <span className="ed-kicker">AYLISH / PACKAGE</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <ul>
                  {(p.services || []).slice(0, 4).map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
                {(p.services || []).length > 4 && (
                  <Link to="/packages">See all inclusions</Link>
                )}
                <div className="ed-package-bottom">
                  <strong>
                    {p.price == null
                      ? "Price on request"
                      : `₹${Number(p.price).toLocaleString("en-IN")}`}
                  </strong>
                  <Link
                    className="ed-text-link"
                    to={"/appointment?package=" + encodeURIComponent(p._id)}
                  >
                    Book <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="ed-feature ed-feature-light">
        <img
          src="/hair-system.svg"
          alt="Illustration of a hair replacement system and wig fitting"
          loading="lazy"
          decoding="async"
        />
        <div>
          <span className="ed-kicker">PERSONAL CONSULTATION</span>
          <h2>Hair patch & wig solutions.</h2>
          <p>
            Explore non-surgical hair replacement options and discuss a fit,
            texture and colour that suits your look.
          </p>
          <Link className="ed-button" to="/appointment">
            Book a consultation <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <section className="ed-section">
        <div className="ed-heading">
          <div>
            <span className="ed-kicker">THE PORTFOLIO</span>
            <h2>Our salon work.</h2>
          </div>
          <Link className="ed-text-link" to="/gallery">
            Open gallery <ArrowUpRight size={17} />
          </Link>
        </div>
        {gallery.length ? (
          <div className="ed-gallery">
            {gallery.slice(0, 6).map((g) => (
              <Link to="/gallery" key={g._id}>
                <img
                  src={g.image?.url}
                  alt={g.title || "Salon work"}
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            ))}
          </div>
        ) : (
          <p>Explore our gallery for the latest uploaded salon work.</p>
        )}
      </section>
    </div>
  );
}
