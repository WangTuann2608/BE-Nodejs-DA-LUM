const Chat = require('../models/Chat');
const AppError = require('../exceptions/AppError');

class ChatService {
  async createOrGetConversation() {
    // TODO: Migrate createOrGetConversation logic from Spring Boot
    throw new AppError('Phương thức createOrGetConversation chưa được định nghĩa', 501);
  }

  async getUserConversations() {
    // TODO: Migrate getUserConversations logic from Spring Boot
    throw new AppError('Phương thức getUserConversations chưa được định nghĩa', 501);
  }

  async getMessages() {
    // TODO: Migrate getMessages logic from Spring Boot
    throw new AppError('Phương thức getMessages chưa được định nghĩa', 501);
  }

  async sendMessage() {
    // TODO: Migrate sendMessage logic from Spring Boot
    throw new AppError('Phương thức sendMessage chưa được định nghĩa', 501);
  }

  async markConversationAsRead() {
    // TODO: Migrate markConversationAsRead logic from Spring Boot
    throw new AppError('Phương thức markConversationAsRead chưa được định nghĩa', 501);
  }

  async getUnreadCount() {
    // TODO: Migrate getUnreadCount logic from Spring Boot
    throw new AppError('Phương thức getUnreadCount chưa được định nghĩa', 501);
  }

}

module.exports = new ChatService();
