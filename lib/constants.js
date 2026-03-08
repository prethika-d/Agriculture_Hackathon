export const scorecardSteps = [
  'Connecting to Bhulekh land registry...',
  'Fetching 7/12 records from Bhulekh...',
  'Querying NDAP crop datasets...',
  'Retrieving ISRO Bhuvan NDVI imagery...',
  'Analysing AgMarkNet mandi prices...',
  'Loading IMD rainfall patterns...',
  'Processing 5-season crop history...',
  'Checking PMFBY insurance status...',
  'Computing AI credit scorecard...',
  'Generating risk tier classification...',
];

export const docSteps = [
  'Extracting text via OCR engine...',
  'Parsing Aadhaar XML schema...',
  'Cross-referencing UIDAI database...',
  'Verifying PAN via NSDL API...',
  'Fetching land records from Bhulekh...',
  'Scanning bank statement patterns...',
  'Running anomaly detection model...',
  'Checking DigiLocker document vault...',
  'Generating verification summary...',
  'Compiling missing document list...',
];

export const DOC_TYPES = {
  aadhaar:   { label: 'Aadhaar Card',    icon: '🪪' },
  pan:       { label: 'PAN Card',         icon: '💳' },
  land:      { label: 'Land Records',     icon: '📋' },
  bank:      { label: 'Bank Statement',   icon: '🏦' },
  insurance: { label: 'Crop Insurance',   icon: '🛡️' },
  income:    { label: 'Income Proof',     icon: '📈' },
};

export const DOC_DETAILS = {
  aadhaar: {
    fields: [
      { field: 'Full Name (Aadhaar)', value: 'PRETHIKA D' },
      { field: 'Aadhaar Number', value: 'XXXX XXXX 5067' },
      { field: 'DOB', value: '23/12/2005' },
      { field: 'Address', value: 'No. 662, Pillaiyar Kovil Street, Valaiyathur, Vellore, Tamil Nadu, 632504' },
    ],
    missingNote: 'Primary identity proof required · Download from mAadhaar app or UIDAI portal',
  },
  pan: {
    fields: [
      { field: 'PAN Number', value: 'ABCPK1234F' },
      { field: 'PAN Name Match', value: 'PRETHIKA D' },
    ],
    missingNote: 'Required for income verification · Apply via NSDL or UTIITSL portal',
  },
  land: {
    fields: [
      { field: 'Land Holding (7/12)', value: '3.2 Acres — Vellore' },
      { field: 'Survey No.', value: 'No. 88/A' },
      { field: 'Taluka', value: 'Valaiyathur, Dist. Vellore' },
    ],
    missingNote: 'Land ownership proof required · Fetch from Bhulekh / Revenue Dept portal',
  },
  bank: {
    fields: [
      { field: 'Account Holder', value: 'PRETHIKA D' },
      { field: 'Bank', value: 'State Bank of India' },
      { field: 'Account No.', value: 'XXXXXX3847' },
      { field: 'Avg. Monthly Balance', value: '₹24,500' },
    ],
    missingNote: 'Last 6 months bank statement needed · Download from net banking or visit branch',
  },
  insurance: {
    fields: [
      { field: 'Policy No.', value: 'PMFBY/2024/MH/08821' },
      { field: 'Crop Covered', value: 'Kharif — Soybean, Onion' },
      { field: 'Sum Insured', value: '₹1,80,000' },
    ],
    missingNote: 'Required for risk assessment · Fetch via DigiLocker or PMFBY portal',
  },
  income: {
    fields: [
      { field: 'Annual Income', value: '₹3,20,000' },
      { field: 'Source', value: 'Agriculture + Dairy' },
      { field: 'KCC Limit', value: '₹1,50,000' },
    ],
    missingNote: 'Needed to verify repayment capacity · ITR or KCC passbook',
  },
};

export const CROP_RATIOS = {
  'Onion':        { score: 672, risk: 'MEDIUM', ratio: 0.80, riskClass: 'risk-medium', rate: '12.5%', tenure: '24 Mo' },
  'Wheat':        { score: 748, risk: 'LOW',    ratio: 1.00, riskClass: 'risk-low',    rate: '9.8%',  tenure: '36 Mo' },
  'Rice (Paddy)': { score: 720, risk: 'LOW',    ratio: 0.95, riskClass: 'risk-low',    rate: '10.2%', tenure: '30 Mo' },
  'Cotton':       { score: 610, risk: 'HIGH',   ratio: 0.60, riskClass: 'risk-high',   rate: '15.0%', tenure: '18 Mo' },
  'Sugarcane':    { score: 780, risk: 'LOW',    ratio: 1.00, riskClass: 'risk-low',    rate: '9.5%',  tenure: '36 Mo' },
  'Soybean':      { score: 655, risk: 'MEDIUM', ratio: 0.75, riskClass: 'risk-medium', rate: '13.0%', tenure: '24 Mo' },
  'Grapes':       { score: 760, risk: 'LOW',    ratio: 1.00, riskClass: 'risk-low',    rate: '10.0%', tenure: '36 Mo' },
  'Tomato':       { score: 590, risk: 'HIGH',   ratio: 0.50, riskClass: 'risk-high',   rate: '16.0%', tenure: '12 Mo' },
};

export const DOC_SLOT_CONFIG = {
  aadhaar:   { color: 'slot-color-blue',   icon: '🪪', name: 'Aadhaar Card',    sub: 'KYC Identity · UIDAI' },
  pan:       { color: 'slot-color-amber',  icon: '💳', name: 'PAN Card',         sub: 'Tax Identity · Income Tax Dept.' },
  land:      { color: 'slot-color-green',  icon: '📋', name: 'Land Records',     sub: '7/12 Utara · Bhulekh' },
  bank:      { color: 'slot-color-teal',   icon: '🏦', name: 'Bank Statement',   sub: 'Last 6 months · Passbook' },
  insurance: { color: 'slot-color-purple', icon: '🛡️', name: 'Crop Insurance',   sub: 'PMFBY Certificate · Fasal Bima' },
  income:    { color: 'slot-color-orange', icon: '📈', name: 'Income Proof',     sub: 'ITR · Kisan Credit Card' },
};

export const ENTITY_TYPES = [
  'Individual Farmer',
  'Farmer Producer Organisation (FPO)',
  'Self Help Group (SHG)',
  'Agricultural Cooperative',
];

export const STATES = [
  'Maharashtra',
  'Punjab',
  'Andhra Pradesh',
  'Madhya Pradesh',
  'Karnataka',
  'Uttar Pradesh',
  'Tamil Nadu',
];

export const CROPS = [
  'Onion',
  'Wheat',
  'Rice (Paddy)',
  'Cotton',
  'Sugarcane',
  'Soybean',
  'Grapes',
  'Tomato',
];

export function formatIndian(num) {
  const s = num.toString();
  if (s.length <= 3) return s;
  const last3 = s.slice(-3);
  const rest = s.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
}
