import { useEffect, useState } from "react";
import "./ManagePackages.css";

import Loader from "../../../components/common/Loader/Loader";

import {
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
  togglePackageStatus,
} from "../../../services/package.service";



const ManagePackages = () => {
  const [packages, setPackages] = useState([]);
  const [query,setQuery] = useState("");
  const [sort,setSort] = useState("default");
  const [status,setStatus] = useState("all");
  const visible = packages.filter(p => [p.name,p.description,...(p.services||[])].join(" ").toLowerCase().includes(query.toLowerCase()) && (status === "all" || Boolean(p.isActive) === (status === "active"))).sort((a,b)=> sort === "default" ? 0 : a.price == null ? (b.price == null ? 0 : 1) : b.price == null ? -1 : sort === "low" ? a.price-b.price : b.price-a.price);

  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imageFile,setImageFile] = useState(null);
  const [existingImage,setExistingImage] = useState("");
  const [preview,setPreview] = useState("");
  useEffect(()=>{if(!imageFile){setPreview("");return;} const url=URL.createObjectURL(imageFile);setPreview(url);return ()=>URL.revokeObjectURL(url);},[imageFile]);

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    services: "",
  });

  /* ================= FETCH ================= */
  const fetchPackages = async () => {
    const res = await getAllPackages();
    setPackages(res.data || []); // ✅ FIXED
  };

  useEffect(() => {
    const init = async () => {
      setLoading(true);
      try { await fetchPackages(); } catch (e) { alert("Could not load packages"); } finally { setLoading(false); }
    };
    init();
  }, []);

  /* ================= HELPERS ================= */
  const resetForm = () => {
    setForm({ name: "", description: "", price: "", services: "" });
    setEditingId(null);
    setImageFile(null);setExistingImage("");
  };

  /* ================= CRUD ================= */
  const handleSubmit = async () => {
    const services = form.services.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
    const price = form.price.trim().replace(/,/g, "");
    if (price && (!Number.isFinite(Number(price)) || Number(price) < 0)) { alert("Enter a valid price"); return; }
    if (!form.name.trim() || !form.description.trim() || !services.length) {
      alert("Please fill all required fields");
      return;
    }

    setActionLoading(true);

    let payload = {
      name: form.name,
      description: form.description,
      price: price ? Number(price) : null,
      services,
    };

    if(imageFile){const data=new FormData();data.append("name",payload.name);data.append("description",payload.description);data.append("price",price);services.forEach(service=>data.append("services[]",service));data.append("image",imageFile);payload=data;}
    try {
    if (editingId) {
      await updatePackage(editingId, payload);
    } else {
      await createPackage(payload);
    }

    setShowModal(false);
    resetForm();
    await fetchPackages();
    } catch(e) { alert(e.response?.data?.message || "Could not save package"); } finally { setActionLoading(false); }
  };

  const handleEdit = (pkg) => {
    setEditingId(pkg._id);
    setImageFile(null);setExistingImage(pkg.image?.url || "");
    setForm({
      name: pkg.name,
      description: pkg.description,
      price: String(pkg.price ?? ""),
      services: (pkg.services || []).join("\n"),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this package?")) return;
    await deletePackage(id);
    fetchPackages();
  };

  const handleToggle = async (id) => {
    await togglePackageStatus(id);
    fetchPackages();
  };

  if (loading) return <Loader text="Loading packages..." />;

  return (
    <div className="manage-packages-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Packages</h1>
          <p>Manage wedding and party packages</p>
        </div>
        <button
          className="add-btn"
          onClick={() => {
            resetForm();
            setShowModal(true);
          }}
        >
          + Add Package
        </button>
      </div>

      <div className="filter-bar"><input aria-label="Search packages" placeholder="Search packages" value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Sort prices" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Default order</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><select aria-label="Package status" value={status} onChange={e=>setStatus(e.target.value)}><option value="all">All statuses</option><option value="active">Active</option><option value="inactive">Inactive</option></select><button onClick={()=>{setQuery("");setSort("default");setStatus("all");}}>Reset</button><span>{visible.length} packages</span></div>
      {/* LIST */}
      <div className="packages-grid">
        {visible.length === 0 && <p className="empty-text">No matching packages</p>}
        {visible.map((pkg) => (
          <div key={pkg._id} className="admin-package-card">
            {pkg.image?.url && <img className="admin-package-preview" src={pkg.image.url} alt={pkg.name} loading="lazy"/>}
            <div className="top">
              <h3>{pkg.name}</h3>
              <div className="icons">
                <span onClick={() => handleEdit(pkg)}>✏️</span>
                <span onClick={() => handleDelete(pkg._id)}>🗑</span>
              </div>
            </div>

            <p>{pkg.description}</p>

            {pkg.price && <h2>₹{pkg.price}</h2>}

            <div className="service-tags">
              {pkg.services.slice(0, 4).map((s, i) => (
                <span key={i}>{s}</span>
              ))}
              {pkg.services.length > 4 && (
                <span>+{pkg.services.length - 4} more</span>
              )}
            </div>

            <button
              className={`status ${pkg.isActive ? "active" : "inactive"}`}
              onClick={() => handleToggle(pkg._id)}
            >
              {pkg.isActive ? "Active" : "Inactive"}
            </button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay package-modal-overlay">
          <div className="modal package-modal" role="dialog" aria-modal="true" aria-labelledby="package-modal-title">
            <div className="modal-header">
              <h2 id="package-modal-title">{editingId ? "Edit Package" : "Add Package"}</h2>
              <button type="button" className="package-close" aria-label="Close dialog" onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div className="package-modal-body">
            <label htmlFor="package-name">Package name</label>
            <input id="package-name"
              placeholder="Package Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <label htmlFor="package-description">Description</label>
            <textarea id="package-description" rows={4}
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

            <label htmlFor="package-price">Price (optional)</label>
            <input id="package-price" inputMode="decimal"
              placeholder="Price (optional)"
              value={form.price}
              onChange={(e) =>
                setForm({ ...form, price: e.target.value })
              }
            />

            <label className="package-includes-label" htmlFor="package-includes">Package includes</label>
            <textarea id="package-includes" className="package-includes-input" rows={9}
              placeholder={"One service per line\nHair Spa\nHair Botox - ₹2,999"}
              value={form.services} onChange={e => setForm({...form, services: e.target.value})} />
            <small>Type or paste one service per line. {form.services.split(/\r?\n/).filter(s => s.trim()).length} services</small>

            <label htmlFor="package-image">Package photo (optional)</label>
            <input id="package-image" type="file" accept="image/jpeg,image/png,image/webp" disabled={actionLoading} onChange={e=>{const file=e.target.files?.[0];if(file && (!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>5*1024*1024)){alert('Choose a JPG, PNG or WebP image up to 5 MB');e.target.value='';setImageFile(null);return;}setImageFile(file||null);}}/>
            {(preview||existingImage) && <img className="admin-package-preview" src={preview||existingImage} alt="Package photo preview"/>}
            <small>Choose a photo to upload or replace the existing photo. Leave blank to keep the current photo.</small>
            </div>
            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button
                className="primary"
                onClick={handleSubmit}
                disabled={actionLoading}
              >
                {editingId ? "Update Package" : "Create Package"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePackages;
