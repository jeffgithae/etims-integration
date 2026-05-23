const apiService = require('./api.service');
const config = require('../config');
const logger = require('../utils/logger');
const { validate, schemas } = require('../utils/validation');

class ImportsService {
  async selectImportItemList(data) {
    try {
      logger.info('Getting import item list');
      const validatedData = validate(data, schemas.importItemSearch);
      const response = await apiService.post(config.endpoints.importsManagement.selectImportItemList, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Get import item list error: ${error.message}`);
      throw error;
    }
  }

  async updateImportItem(data) {
    try {
      logger.info('Updating import item information');
      const validatedData = validate(data, schemas.importItemUpdate);
      const response = await apiService.post(config.endpoints.importsManagement.updateImportItem, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Update import item error: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new ImportsService();
