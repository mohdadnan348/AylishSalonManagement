import "./PackageCard.css";
import { Link } from "react-router-dom";

const PackageCard = ({ id, title, description, price, tag, image, services = [] }) => {
  return (
    <div className="package-card">
      {image && <img className="package-photo" src={image} alt={title} loading="lazy" decoding="async" onError={e=>{e.currentTarget.style.display="none";}}/>}
      {/* Tag */}
      {tag && <div className="package-tag">{tag}</div>}

      <h3>{title}</h3>
      <p>{description}</p>
      {services.length > 0 && <ul className="package-includes">{services.map((service, i) => <li key={i}>{service}</li>)}</ul>}

      <div className="package-footer">
        <span className="package-price">{price}</span>
        <Link className="package-btn" to={`/appointment?package=${encodeURIComponent(id || "")}`}>Book Now</Link>
      </div>
    </div>
  );
};

export default PackageCard;
