const Presence = require('../models/Presence');
const AppError = require('../exceptions/AppError');

class PresenceService {
  async onUserConnected() {
    // TODO: Migrate onUserConnected logic from Spring Boot
    throw new AppError('Phương thức onUserConnected chưa được định nghĩa', 501);
  }

  async onUserDisconnected() {
    // TODO: Migrate onUserDisconnected logic from Spring Boot
    throw new AppError('Phương thức onUserDisconnected chưa được định nghĩa', 501);
  }

  async getPresence() {
    // TODO: Migrate getPresence logic from Spring Boot
    throw new AppError('Phương thức getPresence chưa được định nghĩa', 501);
  }

}

module.exports = new PresenceService();
