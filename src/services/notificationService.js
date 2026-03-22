const Notification = require('../models/Notification');
const AppError = require('../exceptions/AppError');

class NotificationService {
  async sendNotification() {
    // TODO: Migrate sendNotification logic from Spring Boot
    throw new AppError('Phương thức sendNotification chưa được định nghĩa', 501);
  }

  async getNotifications() {
    // TODO: Migrate getNotifications logic from Spring Boot
    throw new AppError('Phương thức getNotifications chưa được định nghĩa', 501);
  }

  async getUnreadCount() {
    // TODO: Migrate getUnreadCount logic from Spring Boot
    throw new AppError('Phương thức getUnreadCount chưa được định nghĩa', 501);
  }

  async markAsRead() {
    // TODO: Migrate markAsRead logic from Spring Boot
    throw new AppError('Phương thức markAsRead chưa được định nghĩa', 501);
  }

  async markAllAsRead() {
    // TODO: Migrate markAllAsRead logic from Spring Boot
    throw new AppError('Phương thức markAllAsRead chưa được định nghĩa', 501);
  }

}

module.exports = new NotificationService();
