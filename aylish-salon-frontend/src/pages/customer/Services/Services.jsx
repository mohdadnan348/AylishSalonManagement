import { useEffect, useState } from "react";
import "./Services.css";

import Loader from "../../../components/common/Loader/Loader";
import { getAllServices } from "../../../services/service.service";

const Services = () => {
  const [serviceGroups, setServiceGroups] = useState([]);
  const [query,setQuery] = useState("");
  const [category,setCategory] = useState("All");
  const visible = serviceGroups.filter(g=>category === "All" || g.category === category).map(g=>({...g,items:g.items.filter(item=>item.toLowerCase().includes(query.toLowerCase()) || g.category.toLowerCase().includes(query.toLowerCase()))})).filter(g=>g.items.length);
  const [loading, setLoading] = useState(true);
  const [openCategory, setOpenCategory] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getAllServices();
        const data = res.data.data || [];
        setServiceGroups(data);

        // open first category by default
        if (data.length > 0) {
          setOpenCategory(data[0].category);
        }
      } catch (err) {
        console.error("Failed to load services", err);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const toggleCategory = (category) => {
    setOpenCategory((prev) =>
      prev === category ? null : category
    );
  };

  if (loading) {
    return <Loader text="Loading services..." />;
  }

  return (
    <div className="services-page">
      {/* ================= HEADER ================= */}
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>
          Premium beauty & grooming services crafted by professionals
        </p>
      </div>

      {/* ================= ACCORDION ================= */}
      <div className="filter-bar"><input aria-label="Search services" placeholder="Search treatments" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Service category" value={category} onChange={e=>setCategory(e.target.value)}><option>All</option>{serviceGroups.map(g=><option key={g.category}>{g.category}</option>)}</select><button onClick={()=>{setQuery("");setCategory("All");}}>Reset</button></div>
      <div className="services-accordion">
        {visible.length === 0 && <p className="empty-text">No matching services</p>}
        {visible.map((group) => {
          const isOpen = Boolean(query) || category !== "All" || openCategory === group.category;

          return (
            <div
              key={group.category}
              className={`service-group ${isOpen ? "open" : ""}`}
            >
              {/* HEADER */}
              <div
                className="service-group-header"
                onClick={() => toggleCategory(group.category)}
              >
                <h2>{group.category}</h2>
                <div className="meta">
                  <span>{group.items.length} services</span>
                  <span className="arrow">
                    {isOpen ? "▲" : "▼"}
                  </span>
                </div>
              </div>

              {/* BODY */}
              {isOpen && (
                <div className="service-group-body">
                  {group.items.map((service, index) => (
                    <div
                      key={index}
                      className="service-row"
                    >
                      <span className="service-name">
                        {service}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Services;
