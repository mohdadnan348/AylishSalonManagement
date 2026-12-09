import { useEffect, useState } from "react";
import "./Gallery.css";
import { getGalleryImages } from "../../../services/gallery.service";
import { CATEGORY_MAP, CATEGORIES, categoryLabel } from "../../../services/gallery.categories";

export default function Gallery() {
  const [gallery, setGallery] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true, sequence = 0;
    const refresh = async () => {
      const request = ++sequence;
      try {
        const res = await getGalleryImages();
        if (alive && request === sequence) { setGallery(res?.data?.data || []); setError(false); }
      } catch { if (alive && request === sequence) setError(true); }
      finally { if (alive && request === sequence) setLoading(false); }
    };
    refresh();
    window.addEventListener("focus", refresh);
    const timer = window.setInterval(refresh, 30000);
    return () => { alive = false; window.clearInterval(timer); window.removeEventListener("focus", refresh); };
  }, []);
  useEffect(() => {
    if (!preview) return;
    const close = e => { if (e.key === "Escape") setPreview(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [preview]);
  const filtered = gallery.filter(g => activeCategory === "All" || g.category === CATEGORY_MAP[activeCategory]);
  return <main className="public-gallery">
    <header className="pg-heading"><small>THE AYLISH PORTFOLIO</small><h2>Our Work</h2><p>Real transformations by our professional stylists</p></header>
    <div className="pg-filters" aria-label="Gallery categories">{CATEGORIES.map(cat => <button type="button" key={cat} aria-pressed={activeCategory === cat} className={activeCategory === cat ? "active" : ""} onClick={() => setActiveCategory(cat)}>{cat}</button>)}</div>
    {loading ? <p role="status">Loading gallery…</p> : error ? <p role="alert">Unable to refresh gallery. Please try again shortly.</p> : filtered.length === 0 ? <p className="pg-empty">No images in this category yet.</p> : null}
    <div className="pg-grid">{filtered.map(g => <button type="button" className="pg-item" key={g._id} onClick={() => setPreview(g)}><img loading="lazy" decoding="async" src={g.image?.url} alt={g.title || categoryLabel(g.category)} /><span className="pg-info"><small>{categoryLabel(g.category)}</small><strong>{g.title || "Salon Work"}</strong></span></button>)}</div>
    {preview && <div className="pg-modal" role="dialog" aria-modal="true" aria-label={preview.title || "Gallery preview"} onClick={() => setPreview(null)}><button type="button" aria-label="Close preview" onClick={() => setPreview(null)}>×</button><img src={preview.image?.url} alt={preview.title || "Salon Work"}/></div>}
  </main>;
}
