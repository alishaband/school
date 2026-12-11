import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is required`);
  return value;
}

export const config = {
  port: Number(process.env.PORT || 5000),
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/schoolscout",
  jwtSecret: process.env.JWT_SECRET || "development-only-change-this-secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  mlUrl: process.env.ML_SERVICE_URL || "http://localhost:8000",
  razorpayKeyId: process.env.RAZORPAY_KEY_ID,
  razorpayKeySecret: process.env.RAZORPAY_KEY_SECRET,
  requirePaymentCredentials: () => {
    if (!config.razorpayKeyId || !config.razorpayKeySecret) {
      throw new Error("RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are required");
    }
    return { keyId: config.razorpayKeyId, keySecret: config.razorpayKeySecret };
  },
  requireJwtSecret: () => process.env.JWT_SECRET ? required("JWT_SECRET") : config.jwtSecret
};
