const createHttpError = require("http-errors");
const { userModel } = require("../user/user.model");
const { authMessage } = require("./auth.messages");

class AuthService {
  #model;
  constructor() {
    autoBind(this);
    this.#model = userModel;
  }
  async sendOTP(mobile) {}

  async checkOTP(mobile, code) {}

  async logOut() {}
  async checkExistsByMobile(mobile) {
    const user = await this.#model.findOne({ mobile });
    if (!user) {
      throw new createHttpError.NotFound(authMessage.userNotFound);
    }
  }
}

module.exports = new AuthService();
  