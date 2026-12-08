import axios from "axios";

/**
 * ======================================
 * SEND WHATSAPP MESSAGE (CLOUD API)
 * ======================================
 * @param {string} mobile - 10 digit Indian mobile number (without +91)
 * @param {string} message - Text message to send
 */
export const sendWhatsAppMessage = async (mobile, message) => {
  try {
    if (!mobile || !message || !process.env.WHATSAPP_TOKEN || !process.env.WHATSAPP_PHONE_NUMBER_ID || !process.env.WHATSAPP_API_VERSION) return false;

    // ✅ Ensure India country code
    const phoneNumber = mobile.length === 12 && mobile.startsWith("91")
      ? mobile
      : `91${mobile}`;

    const url = `https://graph.facebook.com/${process.env.WHATSAPP_API_VERSION}/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;

    await axios.post(
      url,
      {
        messaging_product: "whatsapp",
        to: phoneNumber,
        type: "text",
        text: {
          body: message,
        },
      },
      {
        timeout: 10000,
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_TOKEN}`,
          "Content-Type": "application/json",
        },
      }
    );

    return true;
  } catch (error) {
    console.error(
      "❌ WhatsApp Send Error:",
      error.response?.status || error.name
    );
    return false;
  }
};
