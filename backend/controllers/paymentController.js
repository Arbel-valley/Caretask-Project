import axios from "axios";
import crypto from "crypto";

export const createTripayTransaction = async (req, res) => {
  const { method, orderId, amount, name, email, phone } = req.body;

  console.log("📥 Request diterima:", { method, orderId, amount, name, email, phone });

  const apiKey = process.env.TRIPAY_API_KEY;
  const privateKey = process.env.TRIPAY_PRIVATE_KEY;
  const merchantCode = process.env.TRIPAY_MERCHANT_CODE;

  const signature = crypto
    .createHmac("sha256", privateKey)
    .update(merchantCode + orderId + amount)
    .digest("hex");

  const payload = {
    method,
    merchant_ref: orderId,
    amount,
    customer_name: name,
    customer_email: email,
    customer_phone: phone,
    order_items: [
      {
        sku: "SKU001",
        name: "Contoh Produk",
        price: amount,
        quantity: 1,
      },
    ],
    callback_url: "http://localhost:4000/api/tripay/callback",
    return_url: "http://localhost:5173/thanks",
    expired_time: Math.floor(Date.now() / 1000) + 24 * 60 * 60,
    signature,
  };

    console.log("📦 Payload ke Tripay:", payload);

  try {
    const response = await axios.post(
      "https://tripay.co.id/api-sandbox/transaction/create",
      payload,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
        },
      }
    );

    console.log("✅ RESPONSE DARI TRIPAY:", response.data);

    res.json({
      success: true,
      data: response.data.data
    });
  } catch (error) {
    console.error("❌ Tripay Error:", error.response?.data || error.message);
    res.status(500).json({
      success: false,
      error: error.response?.data || error.message,
    });
  }
};



