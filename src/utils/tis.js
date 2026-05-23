const receiptLabels = {
  NORMAL: {
    SALE: 'NS',
    SALES: 'NS',
    CREDIT_NOTE: 'NC',
    CREDIT: 'NC'
  },
  COPY: {
    SALE: 'CS',
    SALES: 'CS',
    CREDIT_NOTE: 'CC',
    CREDIT: 'CC'
  },
  TRAINING: {
    SALE: 'TS',
    SALES: 'TS',
    CREDIT_NOTE: 'TC',
    CREDIT: 'TC'
  },
  PROFORMA: {
    SALE: 'PS',
    SALES: 'PS'
  }
};

const normalize = (value) => String(value || '').trim().toUpperCase().replace(/\s+/g, '_');

const getReceiptLabel = (receiptType, transactionType) => {
  const label = receiptLabels[normalize(receiptType)]?.[normalize(transactionType)];
  if (!label) {
    throw new Error(`Unsupported receipt combination: ${receiptType}/${transactionType}`);
  }
  return label;
};

const formatGrouped = (value) => String(value || '').replace(/(.{4})/g, '$1-').replace(/-$/, '');

const buildQrCodePayload = ({
  invoiceDate,
  invoiceTime,
  controlUnitNumber,
  controlUnitReceiptNumber,
  internalData,
  receiptSignature
}) => [
  invoiceDate,
  invoiceTime,
  controlUnitNumber,
  controlUnitReceiptNumber,
  internalData,
  receiptSignature
].join('#');

module.exports = {
  receiptLabels,
  getReceiptLabel,
  formatGrouped,
  buildQrCodePayload
};
