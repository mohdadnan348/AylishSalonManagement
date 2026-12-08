import "./PackageCard.css";
import { Link } from "react-router-dom";

const PackageCard = ({ id, title, description, price, tag }) => {
  return (
    <div className="package-card">
      {/* Tag */}
      {tag && <div className="package-tag">{tag}</div>}

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="package-footer">
        <span className="package-price">{price}</span>
        <Link className="package-btn" to={`/appointment?package=${encodeURIComponent(id || "")}`}>Book Now</Link>
      </div>
    </div>
  );
};

export default PackageCard;
