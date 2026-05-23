/**
 * Configuration module for KRA eTims SDK
 * Loads and validates environment variables
 */
require('dotenv').config();

// Determine which API base URL to use based on environment
const getApiBaseUrl = () => {
  const nodeEnv = process.env.NODE_ENV || 'development';
  if (nodeEnv === 'production') {
    return process.env.PROD_API_BASE_URL || 'https://etims-api.kra.go.ke/etims-api';
  }
  return process.env.DEV_API_BASE_URL || 'https://etims-api-sbx.kra.go.ke/etims-api';
};

const config = {
  apiBaseUrl: getApiBaseUrl(),
  apiUsername: process.env.API_USERNAME,
  apiPassword: process.env.API_PASSWORD,
  nodeEnv: process.env.NODE_ENV || 'development',
  port: process.env.PORT || 5000,
  endpointPrefix: process.env.ETIMS_ENDPOINT_PREFIX || '',
  
  // CORS configuration
  cors: {
    // Default allowed origins (can be overridden by environment variable)
    // Format: comma-separated list of domains, e.g., "https://example.com,https://app.example.com"
    // Use '*' to allow all origins (not recommended for production)
    allowedOrigins: process.env.CORS_ALLOWED_ORIGINS ? 
      process.env.CORS_ALLOWED_ORIGINS.split(',') : 
      ['http://localhost:3000', 'http://localhost:5000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    exposedHeaders: ['Content-Range', 'X-Content-Range'],
    credentials: true,
    maxAge: 86400 // 24 hours
  },
  
  // API endpoints
  endpoints: {
    // Authentication
    auth: {
      generateToken: '/oauth2/v1/generate'
    },
    
    // OSCU Initialization
    initialization: {
      selectInitOsdcInfo: '/selectInitOsdcInfo',
      selectInitInfo: '/selectInitInfo'
    },
    
    // Basic Data Management
    basicData: {
      selectCodeList: '/selectCodeList',
      selectItemClsList: '/selectItemClsList',
      selectBhfList: '/selectBhfList',
      selectNoticeList: '/selectNoticeList',
      selectTaxpayerInfo: '/selectCustomer',
      selectCustomer: '/selectCustomer',
      selectCustomerList: '/selectCustomer'
    },
    
    // Branch Information Management
    branchInfo: {
      saveBhfCustomer: '/saveBhfCustomer',
      saveBhfUser: '/saveBhfUser',
      saveBhfInsurance: '/saveBhfInsurance'
    },
    
    // Item Management
    itemManagement: {
      selectItemList: '/selectItemList',
      saveItem: '/saveItem',
      saveItemComposition: '/saveItemComposition'
    },
    
    // Sales Management
    salesManagement: {
      saveTrnsSalesOsdc: '/saveTrnsSalesOsdc',
      sendSalesTrns: '/saveTrnsSalesOsdc'
    },
    
    // Stock Information Management
    stockManagement: {
      selectStockMoveList: '/selectStockMoveList',
      selectMoveList: '/selectStockMoveList',
      insertStockIO: '/insertStockIO',
      saveStockMaster: '/saveStockMaster'
    },
    
    // Purchase Management
    purchaseManagement: {
      selectTrnsPurchaseSalesList: '/selectTrnsPurchaseSalesList',
      selectPurchaseTrns: '/selectTrnsPurchaseSalesList',
      insertTrnsPurchase: '/insertTrnsPurchase'
    },
    
    // Imports Item Management
    importsManagement: {
      selectImportItemList: '/selectImportItemList',
      updateImportItem: '/updateImportItem'
    }
  }
};

Object.keys(config.endpoints).forEach((group) => {
  Object.keys(config.endpoints[group]).forEach((key) => {
    config.endpoints[group][key] = `${config.endpointPrefix}${config.endpoints[group][key]}`;
  });
});

module.exports = config;
