const GoogleOAuth = require('../models/GoogleOAuth');
const AppError = require('../exceptions/AppError');

class GoogleOAuthService {
  async buildAuthorizationUrl() {
    // TODO: Migrate buildAuthorizationUrl logic from Spring Boot
    throw new AppError('Phương thức buildAuthorizationUrl chưa được định nghĩa', 501);
  }

  async handleCallback() {
    // TODO: Migrate handleCallback logic from Spring Boot
    throw new AppError('Phương thức handleCallback chưa được định nghĩa', 501);
  }

}

module.exports = new GoogleOAuthService();
