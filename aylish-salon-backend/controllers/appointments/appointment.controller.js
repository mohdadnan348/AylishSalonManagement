import { randomUUID } from "node:crypto";
import Package from "../../models/Package.model.js";
import Appointment from "../../models/Appointment.model.js";
import { sendWhatsAppMessage } from "../../utils/sendWhatsApp.js";

/**
 * =================================================
 * CREATE APPOINTMENT (CUSTOMER)
 * =================================================
 * services = STRING ARRAY (ENUM based)
 */
export const createAppointment = async (req, res) => {
  try {
    const {
      name,
      mobile,
      gender,
      services,
      packageId,
      preferredDate,
      preferredTime,
      notes,
    } = req.body;

    // 🔴 Basic validation
    if (
      !name ||
      !mobile ||
      !gender ||
      (!services && !packageId) ||
      !preferredDate ||
      !preferredTime
    ) {
      return res.status(400).json({
        success: false,
        message: "Required fields missing",
      });
    }

    // 🔁 services ensure array
    const selectedServices = Array.isArray(services) ? services : services ? [services] : [];
    if (typeof name !== "string" || !name.trim() || name.length > 120 || typeof mobile !== "string" || !/^[6-9]\d{9}$/.test(mobile) || !["Male","Female","Other"].includes(gender) || typeof preferredDate !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || typeof preferredTime !== "string" || !/^([01]\d|2[0-3]):[0-5]\d$/.test(preferredTime) || !Number.isFinite(Date.parse(preferredDate)) || new Date(preferredDate).toISOString().slice(0,10)!==preferredDate || Date.parse(preferredDate+"T"+preferredTime+":00+05:30") <= Date.now() || selectedServices.length > 30 || selectedServices.some(v=>typeof v!=="string" || !v.trim() || v.length>200) || (notes != null && (typeof notes!=="string" || notes.length>2000))) return res.status(400).json({success:false,message:"Invalid booking details or past date/time"});
    if(packageId){if(typeof packageId!=="string" || !/^[a-f0-9]{24}$/i.test(packageId)) return res.status(400).json({success:false,message:"Invalid package"}); const pkg=await Package.findOne({_id:packageId,isActive:true}); if(!pkg)return res.status(400).json({success:false,message:"Package unavailable"}); selectedServices.push("Package: "+pkg.name);}


    if (selectedServices.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one service is required",
      });
    }

    // 🖼️ Reference images
    const referenceImages = req.files
      ? req.files.map((file) => ({
          url: file.path,
          publicId: file.filename,
        }))
      : [];

    const bookingId = "AY-" + randomUUID();

    await Appointment.create({
      bookingId,
      customer: {
        name,
        mobile,
        gender,
      },
      services: selectedServices,
      package: packageId || null,
      preferredDate,
      preferredTime,
      notes,
      referenceImages,
      status: "Pending",
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
    });
  } catch (error) {
    if(error.code===11000) return res.status(409).json({success:false,message:"This time slot is already booked"});
    console.error("Create Appointment Error:", error.name);
    res.status(500).json({
      success: false,
      message: "Booking failed",
    });
  }
};

/**
 * =================================================
 * GET ALL APPOINTMENTS (ADMIN)
 * =================================================
 */
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate("package") // ✅ only package is DB-based
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: appointments,
    });
  } catch (error) {
    console.error("Get Appointments Error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch appointments",
    });
  }
};

/**
 * =================================================
 * CONFIRM APPOINTMENT
 * =================================================
 */
export const confirmAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (!await Appointment.findOneAndUpdate({_id:appointment._id,status:"Pending"},{status:"Confirmed"})) return res.status(409).json({success:false,message:"Only pending bookings can be confirmed"});

    const notificationSent = await sendWhatsAppMessage(
      appointment.customer.mobile,
      `✅ Your appointment (${appointment.bookingId}) is CONFIRMED`
    );

    res.json({
      success: true,
      message: "Appointment confirmed",
      notificationSent,
    });
  } catch (error) {
    console.error("Confirm Appointment Error:", error);
    res.status(500).json({
      success: false,
      message: "Confirm failed",
    });
  }
};

/**
 * =================================================
 * COMPLETE APPOINTMENT
 * =================================================
 */
export const completeAppointment = async (req, res) => {
  try {
    if (!await Appointment.findOneAndUpdate({_id:req.params.id,status:"Confirmed"},{status:"Completed"})) return res.status(409).json({success:false,message:"Only confirmed bookings can be completed"});

    res.json({
      success: true,
      message: "Appointment completed",
    });
  } catch (error) {
    console.error("Complete Appointment Error:", error);
    res.status(500).json({
      success: false,
      message: "Complete failed",
    });
  }
};

/**
 * =================================================
 * CANCEL APPOINTMENT
 * =================================================
 */
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found",
      });
    }

    if (!await Appointment.findOneAndUpdate({_id:appointment._id,status:{$in:["Pending","Confirmed"]}},{status:"Cancelled"})) return res.status(409).json({success:false,message:"Booking cannot be cancelled"});

    const notificationSent = await sendWhatsAppMessage(
      appointment.customer.mobile,
      `❌ Your appointment (${appointment.bookingId}) is CANCELLED`
    );

    res.json({
      success: true,
      message: "Appointment cancelled",
      notificationSent,
    });
  } catch (error) {
    console.error("Cancel Appointment Error:", error);
    res.status(500).json({
      success: false,
      message: "Cancel failed",
    });
  }
};
