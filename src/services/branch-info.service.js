const apiService = require('./api.service');
const config = require('../config');
const logger = require('../utils/logger');
const { validate, schemas } = require('../utils/validation');

class BranchInfoService {
  async saveBhfCustomer(data) {
    try {
      logger.info('Saving branch customer information');
      const validatedData = validate(data, schemas.branchCustomer);
      const response = await apiService.post(config.endpoints.branchInfo.saveBhfCustomer, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Save branch customer error: ${error.message}`);
      throw error;
    }
  }

  async saveBhfUser(data) {
    try {
      logger.info('Saving branch user information');
      const validatedData = validate(data, schemas.branchUser);
      const response = await apiService.post(config.endpoints.branchInfo.saveBhfUser, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Save branch user error: ${error.message}`);
      throw error;
    }
  }

  async saveBhfInsurance(data) {
    try {
      logger.info('Saving branch insurance information');
      const validatedData = validate(data, schemas.branchInsurance);
      const response = await apiService.post(config.endpoints.branchInfo.saveBhfInsurance, validatedData);
      return { success: true, data: response };
    } catch (error) {
      logger.error(`Save branch insurance error: ${error.message}`);
      throw error;
    }
  }
}

module.exports = new BranchInfoService();
