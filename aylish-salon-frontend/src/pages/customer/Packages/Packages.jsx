import HairOffer from "../../../components/common/HairOffer/HairOffer";
import { useEffect, useState } from "react";
import "./Packages.css";

// Components
import PackageCard from "../../../components/cards/PackageCard/PackageCard";
import Loader from "../../../components/common/Loader/Loader";

// API
import { getAllPackages } from "../../../services/package.service";

const Packages = () => {
  const [packages, setPackages] = useState([]);
  const [query,setQuery] = useState("");
  const [sort,setSort] = useState("default");
  const [status,setStatus] = useState("all");
  const visible = packages.filter(p => [p.name,p.description,...(p.services||[])].join(" ").toLowerCase().includes(query.toLowerCase()) && (status === "all" || Boolean(p.isActive) === (status === "active"))).sort((a,b)=> sort === "default" ? 0 : a.price == null ? (b.price == null ? 0 : 1) : b.price == null ? -1 : sort === "low" ? a.price-b.price : b.price-a.price);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const res = await getAllPackages();

        // ✅ FIX: correct data access
        const activePackages = (res.data || []).filter(
          (pkg) => pkg.isActive === true
        );

        setPackages(activePackages);
      } catch (error) {
        console.error("Failed to load packages", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

  return (
    <div className="packages-page">
      {/* ================= HERO ================= */}
      <div className="packages-hero">
        <h1>Special Packages</h1>
        <p>
          Curated beauty packages for weddings, parties & special occasions
        </p>
      </div>

      <HairOffer />
      <div className="filter-bar"><input aria-label="Search packages" placeholder="Search packages" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Sort prices" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Default order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><button onClick={()=>{setQuery("");setSort("default");setStatus("all");}}>Reset</button><span>{visible.length} packages</span></div>
      <div className="packages-container">
        {loading ? (
          <Loader text="Loading packages..." />
        ) : visible.length === 0 ? (
          <p className="empty-text">No packages available</p>
        ) : (
          <div className="packages-grid">
            {visible.map((pkg) => (
              <PackageCard
                key={pkg._id}
                id={pkg._id}
                title={pkg.name}
                image={pkg.image?.url}
                description={pkg.description}
                services={pkg.services}
                price={
                  pkg.price === null || pkg.price === undefined
                    ? "Price on Request"
                    : `₹${Number(pkg.price).toLocaleString("en-IN")}`
                }
                tag=""
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Packages;
