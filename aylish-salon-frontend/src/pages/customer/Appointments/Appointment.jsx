import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "../SalonPages.css";
import "./Appointment.css";
import { CalendarDays, CheckCircle2, Phone } from "lucide-react";

// Components
import Loader from "../../../components/common/Loader/Loader";

// API
import { getAllServices } from "../../../services/service.service";
import { getAllPackages } from "../../../services/package.service";
import { createAppointment } from "../../../services/appointment.service";

const HAIR_WIG_SERVICE = "Hair Wig / Hair Patch Consultation";

const timeLabel = (time) => {
  if (!time) return "Time not selected";
  const [h, m] = time.split(":").map(Number);
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const isTuesday = date => !!date && new Date(date + "T12:00:00+05:30").getUTCDay() === 2;
const slots = Array.from({length: 26}, (_, i) => `${String(10 + Math.floor(i / 2)).padStart(2, "0")}:${i % 2 ? "30" : "00"}`);
const groups = [["Morning", slots.slice(0,4)], ["Afternoon", slots.slice(4,14)], ["Evening", slots.slice(14)]];
const isPast = (date, time) => Date.parse(`${date}T${time}:00+05:30`) <= Date.now();
const Appointment = () => {
  const [params] = useSearchParams();
  const [services, setServices] = useState([]);
  const [serviceQuery,setServiceQuery] = useState("");
  const [loadError,setLoadError]=useState(false);
  const [attempt,setAttempt]=useState(0);
  const [packages, setPackages] = useState([]);
  const [pageLoading, setPageLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    gender: "",
    mobile: "",
    services: [],
    package: "",
    date: "",
    time: "",
    notes: "",
    hairWigConsultation: false,
  });

  /* ================= FETCH ================= */
  useEffect(() => {
    const fetchData = async () => {
      try {
        setPageLoading(true); setLoadError(false);
        const [serviceRes,pkgRes] = await Promise.all([getAllServices(),getAllPackages()]);

        const flatServices = [];
        serviceRes.data.data.forEach((group) => {
          group.items.forEach((s) => flatServices.push(s));
        });

        const activePackages = (pkgRes.data || []).filter(
          (p) => p.isActive
        );

        setServices([...new Set(flatServices)]);
        const service = params.get("service");
        if(flatServices.includes(service)) setForm(prev=>({...prev,services:[...new Set([...prev.services,service])]}));
        setPackages(activePackages);
        const selected = params.get("package");
        if (activePackages.some(p=>p._id === selected)) setForm(prev=>({...prev,package:selected}));
      } catch (err) {
        setLoadError(true);
      } finally {
        setPageLoading(false);
      }
    };

    fetchData();
  }, [attempt,params]);

  /* ================= HANDLERS ================= */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    // 📞 MOBILE VALIDATION
    if (name === "mobile") {
      if (!/^\d*$/.test(value)) return;
      if (value.length > 10) return;
    }

    setForm({
      ...form,
      ...(name === "date" ? {time: ""} : {}),
      [name]: type === "checkbox" ? checked : value,
    });
    setError("");
  };

  const toggleService = (service) => {
    setForm((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      setError("Enter a valid 10-digit Indian mobile number");
      return;
    }

    if (
      !form.name.trim() ||
      !form.date ||
      !form.time ||
      (form.services.length === 0 &&
        !form.package &&
        !form.hairWigConsultation)
    ) {
      setError("Please select at least one service or consultation");
      return;
    }

    if (isTuesday(form.date)) {setError("The salon is closed on Tuesday. Choose another date.");return;}
    if (!slots.includes(form.time)) {setError("Please select a preferred time slot.");return;}
    if(Date.parse(form.date+"T"+form.time+":00+05:30")<=Date.now()){setError("Choose a future date and time.");return;}
    try {
      setLoading(true);

      let finalServices = [...form.services];

      if (form.package) {
        // Package is validated by the API.
      }

      if (form.hairWigConsultation) {
        finalServices.push(HAIR_WIG_SERVICE);
      }

      await createAppointment({
        name: form.name,
        mobile: form.mobile,
        services: finalServices,
        packageId: form.package || undefined,
        preferredDate: form.date,
        preferredTime: form.time,
        notes: form.notes,
        gender: form.gender,
      });

      setSuccess(true);
      setForm({
        name: "",
        gender: "",
        mobile: "",
        services: [],
        package: "",
        date: "",
        time: "",
        notes: "",
        hairWigConsultation: false,
      });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to book appointment");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return <Loader text="Loading booking form..." />;
  }

  const parts = new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
  const today = ["year","month","day"].map(type => parts.find(p => p.type === type).value).join("-");
  const selectedPackage=packages.find(p=>p._id===form.package);
  return <main className="salon-page"><section className="salon-hero"><span className="salon-kicker">YOUR TIME TO SHINE</span><h1>Reserve your beauty moment.</h1><p>Choose your treatments and preferred time. Our salon team will confirm your appointment.</p></section><section className="salon-wrap salon-book-grid"><div className="salon-panel">{success?<div className="salon-success"><CheckCircle2 size={48}/><h2>Appointment requested!</h2><p>Your booking is pending salon confirmation.</p><button className="salon-primary" onClick={()=>setSuccess(false)}>Book another appointment</button></div>:loadError?<div role="alert"><h2>Unable to load booking options</h2><p>Please try again before booking.</p><button className="salon-primary" onClick={()=>setAttempt(a=>a+1)}>Retry</button></div>:<form className="salon-fields" onSubmit={handleSubmit}><div className="salon-step"><span>01</span><h2>Your details</h2></div><div className="salon-field-grid"><label>Full name *<input name="name" autoComplete="name" required maxLength={120} value={form.name} onChange={handleChange} placeholder="Your name"/></label><label>Mobile number *<input name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[6-9][0-9]{9}" value={form.mobile} onChange={handleChange} placeholder="10-digit number"/></label><label>Gender *<select name="gender" required value={form.gender} onChange={handleChange}><option value="">Select gender</option><option>Male</option><option>Female</option><option>Other</option></select></label></div><div className="salon-step"><span>02</span><h2>Choose treatments</h2></div><label>Package (optional)<select name="package" value={form.package} onChange={handleChange}><option value="">No package</option>{packages.map(p=><option key={p._id} value={p._id}>{p.name}</option>)}</select></label><label>Find services<input value={serviceQuery} onChange={e=>setServiceQuery(e.target.value)} placeholder="Search treatments…"/></label><div className="salon-choice-grid">{services.filter(s=>s.toLowerCase().includes(serviceQuery.toLowerCase())).map(s=><label className={`salon-choice ${form.services.includes(s) ? "booking-selected" : ""}`} key={s}><input type="checkbox" checked={form.services.includes(s)} onChange={()=>toggleService(s)}/><span>{s}</span></label>)}{!services.some(s=>s.toLowerCase().includes(serviceQuery.toLowerCase()))&&<p>No matching services.</p>}</div><label className="salon-choice"><input type="checkbox" name="hairWigConsultation" checked={form.hairWigConsultation} onChange={handleChange}/> Hair Wig / Hair Patch Consultation</label><div className="salon-step"><span>03</span><h2>Preferred date & time</h2></div><div className="salon-field-grid"><label>Date *<input type="date" name="date" min={today} required value={form.date} onChange={handleChange}/></label></div><fieldset className="booking-time"><legend>Preferred time (IST) *</legend><p className="booking-hint">Choose a 30-minute time slot. Your visit is subject to salon confirmation.</p>{!form.date ? <p className="booking-hint">Select a date first.</p> : isTuesday(form.date) ? <p role="alert" className="salon-error">Closed on Tuesday. Please choose another date.</p> : <>{groups.map(([label, times]) => <div className="booking-period" key={label}><h3>{label}</h3><div className="booking-slots">{times.map(time => <label key={time} className={`booking-slot ${form.time === time ? "selected" : ""}`}><input type="radio" name="time" value={time} checked={form.time === time} disabled={isPast(form.date,time)} required onChange={handleChange}/><span>{timeLabel(time)}</span></label>)}</div></div>)}{slots.every(time => isPast(form.date,time)) && <p role="alert">No future slots today. Choose another date.</p>}</>}</fieldset><label>Notes (optional)<textarea name="notes" maxLength={2000} rows={3} value={form.notes} onChange={handleChange} placeholder="Any special requests?"/></label>{error&&<p className="salon-error" role="alert">{error}</p>}<button className="salon-primary" disabled={loading || isTuesday(form.date)} type="submit">{loading?"Submitting…":"Request appointment"}</button></form>}</div><aside className="salon-panel salon-summary"><span className="salon-icon"><CalendarDays size={24}/></span><h2>Your visit</h2><p className="salon-muted">Booking summary</p>{selectedPackage&&<p><strong>{selectedPackage.name}</strong></p>}{form.services.map(s=><p key={s}>✓ {s}</p>)}{form.hairWigConsultation&&<p>✓ Hair Wig / Hair Patch Consultation</p>}{!selectedPackage&&!form.services.length&&!form.hairWigConsultation&&<p>No treatments selected yet.</p>}<hr/><p>{form.date||"Date not selected"} · {timeLabel(form.time)}</p><p className="salon-muted">10 AM – 11 PM · Closed Tuesday. Requests are subject to salon confirmation.</p><a className="salon-secondary" href="tel:+919935562426"><Phone size={16}/> Need help? Call us</a></aside></section></main>;
};
export default Appointment;
