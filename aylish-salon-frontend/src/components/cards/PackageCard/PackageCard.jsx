import {photoFor,recoverPhoto} from "../../../assets/photos";
import "./PackageCard.css";
import { Link } from "react-router-dom";

const PackageCard = ({ id, title, description, price, tag, image, services = [] }) => {
  return (
    <div className="package-card">
      <img className="package-photo" src={image||photoFor(title).src} onError={e=>recoverPhoto(e,photoFor(title).fallback)} alt={title+" inspiration"} loading="lazy"/>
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
