const mongoose = require("mongoose");

const OTPSchema = mongoose.Schema({
  mobile: { type: String, required: false, default: undefined },
  expiresIn: { type: Number, required: false, default: 0 },
});

const userSchema = mongoose.Schema(
  {
    fullName: { type: String, required: false },
    mobile: { type: String, unique: true, required: true },
    otp: { type: OTPSchema },
    verifiedMobile: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);
const userModel = mongoose.model("user", userSchema);

module.exports = {
  userModel,
};
