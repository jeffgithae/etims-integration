/**
 * Tests for KRA eTims SDK API Service
 */
const apiService = require('../src/services/api.service');
const salesService = require('../src/services/sales.service');
const stockService = require('../src/services/stock.service');
const purchaseService = require('../src/services/purchase.service');
const importsService = require('../src/services/imports.service');
const { handleApiResponse } = require('../src/utils/errors');
const tis = require('../src/utils/tis');
const { AuthenticationError } = require('../src/utils/errors');

// Mock axios
jest.mock('axios', () => ({
  create: jest.fn(() => ({
    request: jest.fn(),
    post: jest.fn(),
    get: jest.fn(),
    interceptors: {
      request: {
        use: jest.fn()
      }
    }
  }))
}));

describe('API Service', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('isTokenValid should return false when token is not set', () => {
    apiService.token = null;
    apiService.tokenExpiry = null;
    expect(apiService.isTokenValid()).toBe(false);
  });

  test('isTokenValid should return false when token is expired', () => {
    apiService.token = 'test-token';
    apiService.tokenExpiry = new Date(Date.now() - 1000); // Expired
    expect(apiService.isTokenValid()).toBe(false);
  });

  test('isTokenValid should return true when token is valid', () => {
    apiService.token = 'test-token';
    apiService.tokenExpiry = new Date(Date.now() + 3600 * 1000); // Valid for 1 hour
    expect(apiService.isTokenValid()).toBe(true);
  });

  test('authenticate should set token and expiry on success', async () => {
    // Mock successful authentication response
    apiService.client.post = jest.fn().mockResolvedValue({
      data: {
        access_token: 'test-token',
        expires_in: 3600
      }
    });

    await apiService.authenticate();

    expect(apiService.token).toBe('test-token');
    expect(apiService.tokenExpiry).toBeDefined();
  });

  test('authenticate should throw AuthenticationError on failure', async () => {
    // Mock failed authentication response
    apiService.client.post = jest.fn().mockRejectedValue(new Error('Auth failed'));

    await expect(apiService.authenticate()).rejects.toThrow(AuthenticationError);
  });

  test('request should call client.request with correct parameters', async () => {
    // Mock successful request response
    const mockResponse = {
      data: {
        resultCd: '0000',
        resultMsg: 'Success'
      }
    };
    apiService.client.request = jest.fn().mockResolvedValue(mockResponse);

    const result = await apiService.request('POST', '/test-endpoint', { test: 'data' }, { test: 'header' });

    expect(apiService.client.request).toHaveBeenCalledWith({
      method: 'POST',
      url: '/test-endpoint',
      data: { test: 'data' },
      headers: { test: 'header' }
    });
    expect(result).toEqual(mockResponse.data);
  });

  test('handleApiResponse should accept official OSCU success code', () => {
    const response = {
      data: {
        resultCd: '000',
        resultMsg: 'It is succeeded'
      }
    };

    expect(handleApiResponse(response)).toEqual(response.data);
  });

  test('saveTrnsSalesOsdc should preserve full sales payload and use official endpoint', async () => {
    apiService.client.request = jest.fn().mockResolvedValue({
      data: { resultCd: '000', resultMsg: 'It is succeeded' }
    });

    const payload = {
      tin: 'P000000045R',
      bhfId: '00',
      cmcKey: 'communication-key',
      trdInvcNo: 'INV001',
      invcNo: 1,
      orgInvcNo: 0,
      salesTyCd: 'N',
      rcptTyCd: 'S',
      pmtTyCd: '01',
      salesSttsCd: '02',
      cfmDt: '20260101010101',
      salesDt: '20260101',
      totItemCnt: 1,
      totTaxblAmt: 100,
      totTaxAmt: 16,
      totAmt: 116,
      regrId: 'system',
      regrNm: 'System',
      modrId: 'system',
      modrNm: 'System',
      receipt: { custMblNo: '0700000000' },
      itemList: [
        {
          itemSeq: 1,
          itemCd: 'ITEM001',
          itemNm: 'Test Item',
          qty: 1,
          prc: 100,
          splyAmt: 100,
          taxTyCd: 'B',
          taxAmt: 16,
          totAmt: 116
        }
      ]
    };

    await salesService.saveTrnsSalesOsdc(payload);

    expect(apiService.client.request).toHaveBeenCalledWith({
      method: 'POST',
      url: '/saveTrnsSalesOsdc',
      data: payload,
      headers: {}
    });
  });

  test('stock, purchase and import services should use missing official endpoint families', async () => {
    apiService.client.request = jest.fn().mockResolvedValue({
      data: { resultCd: '000', resultMsg: 'It is succeeded' }
    });

    await stockService.selectStockMoveList({ tin: 'P000000045R', bhfId: '00', lastReqDt: '20260101000000' });
    await purchaseService.selectTrnsPurchaseSalesList({ tin: 'P000000045R', bhfId: '00', lastReqDt: '20260101000000' });
    await importsService.selectImportItemList({ tin: 'P000000045R', bhfId: '00', lastReqDt: '20260101000000' });

    expect(apiService.client.request).toHaveBeenNthCalledWith(1, expect.objectContaining({ url: '/selectStockMoveList' }));
    expect(apiService.client.request).toHaveBeenNthCalledWith(2, expect.objectContaining({ url: '/selectTrnsPurchaseSalesList' }));
    expect(apiService.client.request).toHaveBeenNthCalledWith(3, expect.objectContaining({ url: '/selectImportItemList' }));
  });

  test('TIS helpers should build receipt labels and QR payloads', () => {
    expect(tis.getReceiptLabel('normal', 'sale')).toBe('NS');
    expect(tis.formatGrouped('EAHSAV6ECUUXSY6P')).toBe('EAHS-AV6E-CUUX-SY6P');
    expect(tis.buildQrCodePayload({
      invoiceDate: '01012026',
      invoiceTime: '101010',
      controlUnitNumber: 'KRACU0400000001',
      controlUnitReceiptNumber: '1',
      internalData: 'ABCD',
      receiptSignature: 'EFGH'
    })).toBe('01012026#101010#KRACU0400000001#1#ABCD#EFGH');
  });
});
