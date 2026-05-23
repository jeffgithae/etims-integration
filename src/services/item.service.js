const apiService = require('./api.service');
const config = require('../config');
const logger = require('../utils/logger');
const { validate, schemas } = require('../utils/validation');

class ItemService {
  async selectItemList(data) {
    try {
      logger.info('Getting item list');
      const validatedData = validate(data, schemas.itemSearch);
      const response = await apiService.post(config.endpoints.itemManagement.selectItemList, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Get item list error: ${error.message}`);
      throw error;
    }
  }

  async saveItem(data) {
    try {
      logger.info('Saving item information');
      const validatedData = validate(data, schemas.item);
      const response = await apiService.post(config.endpoints.itemManagement.saveItem, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Save item error: ${error.message}`);
      throw error;
    }
  }

  async saveItemComposition(data) {
    try {
      logger.info('Saving item composition information');
      const validatedData = validate(data, schemas.itemComposition);
      const response = await apiService.post(config.endpoints.itemManagement.saveItemComposition, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Save item composition error: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new ItemService();
