/**
 * Validation utilities for KRA eTims SDK
 * Provides schemas and validation functions for API requests
 */
const Joi = require('joi');
const { ValidationError } = require('./errors');

const payloadWithRequired = (fields) => Joi.object(
  fields.reduce((shape, field) => {
    shape[field] = Joi.any().required();
    return shape;
  }, {})
).unknown(true);

// Common validation schemas
const schemas = {
  // Common fields
  tin: Joi.string().required().description('Taxpayer Identification Number'),
  bhfId: Joi.string().required().description('Branch ID'),
  lastReqDt: Joi.string().required().description('Last Request Date in format YYYYMMDDHHMMSS'),
  dvcSrlNo: Joi.string().required().description('Device Serial Number'),
  
  // Authentication
  auth: Joi.object({
    username: Joi.string().required(),
    password: Joi.string().required()
  }),
  
  // Initialization
  initialization: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    dvcSrlNo: Joi.string().required()
  }).unknown(true),
  
  // Basic Data
  codeList: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    lastReqDt: Joi.string().required()
  }).unknown(true),
  
  itemClsList: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    lastReqDt: Joi.string().required()
  }).unknown(true),
  
  bhfList: Joi.object({
    tin: Joi.string(),
    bhfId: Joi.string(),
    lastReqDt: Joi.string().required()
  }).unknown(true),
  
  noticeList: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    lastReqDt: Joi.string().required()
  }).unknown(true),
  
  taxpayerInfo: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    custmTin: Joi.string(),
    lastReqDt: Joi.string()
  }).or('custmTin', 'lastReqDt').unknown(true),
  
  customerList: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    custmTin: Joi.string(),
    lastReqDt: Joi.string()
  }).or('custmTin', 'lastReqDt').unknown(true),
  
  // Sales Management
  salesTrns: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    trdInvcNo: Joi.alternatives().try(Joi.string(), Joi.number()),
    invcNo: Joi.alternatives().try(Joi.string(), Joi.number()).required().description('Invoice Number'),
    orgInvcNo: Joi.alternatives().try(Joi.string(), Joi.number()),
    salesTyCd: Joi.string(),
    rcptTyCd: Joi.string(),
    pmtTyCd: Joi.string(),
    salesSttsCd: Joi.string(),
    cfmDt: Joi.string(),
    salesDt: Joi.string(),
    totItemCnt: Joi.number(),
    totTaxblAmt: Joi.number(),
    totTaxAmt: Joi.number(),
    totAmt: Joi.number(),
    regrId: Joi.string(),
    regrNm: Joi.string(),
    modrId: Joi.string(),
    modrNm: Joi.string(),
    receipt: Joi.object().unknown(true),
    itemList: Joi.array().items(
      Joi.object({
        itemSeq: Joi.number(),
        itemCd: Joi.string().required().description('Item Code'),
        itemNm: Joi.string().required().description('Item Name'),
        qty: Joi.number().required().description('Quantity'),
        prc: Joi.number().required().description('Price'),
        splyAmt: Joi.number().required().description('Supply Amount'),
        dcRt: Joi.number().description('Discount Rate'),
        dcAmt: Joi.number().description('Discount Amount'),
        taxTyCd: Joi.string().required().description('Tax Type Code'),
        taxAmt: Joi.number(),
        totTaxAmt: Joi.number(),
        totAmt: Joi.number()
      }).unknown(true)
    ),
    salesTrnsItems: Joi.array().items(Joi.object().unknown(true))
  }).or('itemList', 'salesTrnsItems').unknown(true),
  
  selectSalesTrns: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    lastReqDt: Joi.string().required(),
    invcNo: Joi.string().description('Invoice Number')
  }).unknown(true),
  
  branchCustomer: payloadWithRequired(['tin', 'bhfId', 'custNo', 'custTin', 'custNm', 'regrId', 'regrNm', 'modrId', 'modrNm']),
  branchUser: payloadWithRequired(['tin', 'bhfId', 'userId', 'userNm', 'adrs', 'useYn', 'regrId', 'regrNm', 'modrId', 'modrNm']),
  branchInsurance: payloadWithRequired(['tin', 'bhfId', 'isrccCd', 'isrccNm', 'isrccTin', 'regrId', 'regrNm', 'modrId', 'modrNm']),
  
  itemSearch: payloadWithRequired(['tin', 'bhfId', 'lastReqDt']),
  item: payloadWithRequired(['tin', 'bhfId', 'itemCd', 'itemClsCd', 'itemTyCd', 'itemNm', 'orgnNatCd', 'pkgUnitCd', 'qtyUnitCd', 'taxTyCd', 'dftPrc', 'useYn', 'regrId', 'regrNm', 'modrId', 'modrNm']),
  itemComposition: payloadWithRequired(['tin', 'bhfId', 'itemCd', 'cpstItemCd', 'cpstQty', 'regrId', 'regrNm', 'modrId', 'modrNm']),
  
  importItemSearch: payloadWithRequired(['tin', 'bhfId', 'lastReqDt']),
  importItemUpdate: payloadWithRequired(['tin', 'bhfId', 'taskCd', 'dclDe', 'itemSeq', 'imptItemsttsCd', 'modrId', 'modrNm']),
  
  purchaseSearch: payloadWithRequired(['tin', 'bhfId', 'lastReqDt']),
  purchase: payloadWithRequired(['tin', 'bhfId', 'invcNo', 'orgInvcNo', 'pchsTyCd', 'rcptTyCd', 'pmtTyCd', 'pchsSttsCd', 'cfmDt', 'pchsDt', 'totItemCnt', 'totTaxblAmt', 'totTaxAmt', 'totAmt', 'regrId', 'regrNm', 'modrId', 'modrNm', 'itemList']),
  
  // Stock Management
  moveList: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    lastReqDt: Joi.string().required()
  }).unknown(true),
  
  stockIo: payloadWithRequired(['tin', 'bhfId', 'sarNo', 'orgSarNo', 'regTyCd', 'sarTyCd', 'ocrnDt', 'totItemCnt', 'totTaxblAmt', 'totTaxAmt', 'totAmt', 'regrId', 'regrNm', 'modrId', 'modrNm', 'itemList']),
  
  stockMaster: Joi.object({
    tin: Joi.string().required(),
    bhfId: Joi.string().required(),
    itemCd: Joi.string().required(),
    rsdQty: Joi.number().required(),
    regrId: Joi.string().required(),
    regrNm: Joi.string().required(),
    modrId: Joi.string().required(),
    modrNm: Joi.string().required()
  }).unknown(true)
};

/**
 * Validate data against schema
 * @param {Object} data - Data to validate
 * @param {Object} schema - Joi schema to validate against
 * @returns {Object} - Validated data
 * @throws {ValidationError} - If validation fails
 */
const validate = (data, schema) => {
  const { error, value } = schema.validate(data, { 
    abortEarly: false,
    stripUnknown: false
  });
  
  if (error) {
    const errors = error.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }));
    
    throw new ValidationError('Validation failed', errors);
  }
  
  return value;
};

module.exports = {
  schemas,
  validate
};
