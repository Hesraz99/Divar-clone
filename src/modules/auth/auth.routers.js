const { Router } = require("express");
const authController = require("./auth.controller");

const router = Router();
router.post("/send-opt", authController.sendOTP);
router.post("/check-opt", authController.checkOTP);
module.export = {
  authRouter: router,
};
