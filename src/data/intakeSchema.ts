export interface OptionItem {
  value: string;
  label: string;
}

export const US_STATES = [
  'Alabama',
  'Alaska',
  'Arizona',
  'Arkansas',
  'California',
  'Colorado',
  'Connecticut',
  'Delaware',
  'District of Columbia',
  'Florida',
  'Georgia',
  'Hawaii',
  'Idaho',
  'Illinois',
  'Indiana',
  'Iowa',
  'Kansas',
  'Kentucky',
  'Louisiana',
  'Maine',
  'Maryland',
  'Massachusetts',
  'Michigan',
  'Minnesota',
  'Mississippi',
  'Missouri',
  'Montana',
  'Nebraska',
  'Nevada',
  'New Hampshire',
  'New Jersey',
  'New Mexico',
  'New York',
  'North Carolina',
  'North Dakota',
  'Ohio',
  'Oklahoma',
  'Oregon',
  'Pennsylvania',
  'Rhode Island',
  'South Carolina',
  'South Dakota',
  'Tennessee',
  'Texas',
  'Utah',
  'Vermont',
  'Virginia',
  'Washington',
  'West Virginia',
  'Wisconsin',
  'Wyoming',
] as const;

export const ROLE_OPTIONS: OptionItem[] = [
  { value: 'driver', label: 'Driver' },
  { value: 'passenger', label: 'Passenger' },
  { value: 'pedestrian', label: 'Pedestrian' },
];

export const WHEN_OPTIONS: OptionItem[] = [
  { value: 'week', label: 'This past week' },
  { value: 'month', label: 'Within the last month' },
  { value: 'year', label: 'Within the last year' },
  { value: 'older', label: 'Over a year ago' },
];

export const FAULT_OPTIONS: OptionItem[] = [
  { value: 'other', label: 'The other driver' },
  { value: 'partial', label: 'I may have been partly responsible' },
  { value: 'disputed', label: 'Fault is being disputed' },
  { value: 'multiple', label: 'Several vehicles were involved' },
  { value: 'unsure', label: 'I’m not sure yet' },
];

export const CARE_QUICK_OPTIONS: OptionItem[] = [
  { value: 'er', label: 'Emergency room or urgent care' },
  { value: 'pt', label: 'Physical therapy or chiropractic' },
  { value: 'mri', label: 'MRI' },
  { value: 'injections', label: 'Injections' },
  { value: 'surgeryRec', label: 'Surgery was recommended' },
  { value: 'surgeryDone', label: 'Surgery was performed' },
  { value: 'none', label: 'No treatment yet' },
];

export const REP3_OPTIONS: OptionItem[] = [
  { value: 'no', label: 'No' },
  { value: 'yes', label: 'Yes' },
  { value: 'previous', label: 'I did, but not anymore' },
];

export const FLAGS_OPTIONS: OptionItem[] = [
  { value: 'police', label: 'A police report was made' },
  { value: 'multi', label: 'Three or more vehicles' },
  { value: 'rideshare', label: 'Uber, Lyft or rideshare' },
  { value: 'commercial', label: 'A truck or work vehicle' },
  { value: 'uninsured', label: 'The other driver had no insurance' },
];

export const YN_OPTIONS: OptionItem[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

export const YNK_OPTIONS: OptionItem[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'unknown', label: "I don't know" },
];

export const YNS_OPTIONS: OptionItem[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'unsure', label: 'Not sure' },
];

export const INJURY_OPTIONS: OptionItem[] = [
  { value: 'neck', label: 'Neck' },
  { value: 'lowback', label: 'Lower back' },
  { value: 'midback', label: 'Mid-back' },
  { value: 'shoulder', label: 'Shoulder' },
  { value: 'hip', label: 'Hip' },
  { value: 'knee', label: 'Knee' },
  { value: 'foot', label: 'Foot or ankle' },
  { value: 'head', label: 'Head or concussion' },
  { value: 'fracture', label: 'A broken bone' },
  { value: 'other', label: 'Somewhere else' },
];

export const MRI_REPORT_OPTIONS: OptionItem[] = [
  { value: 'report', label: 'Yes, and I have the report' },
  { value: 'images', label: 'Yes, and I have the images' },
  { value: 'both', label: 'Yes, I have both' },
  { value: 'obtain', label: 'Yes, but I need to get them' },
];

export const CONCERN_OPTIONS: OptionItem[] = [
  { value: 'communication', label: 'Communication' },
  { value: 'progress', label: 'How the case is progressing' },
  { value: 'liability', label: 'Fault and liability' },
  { value: 'coverage', label: 'Insurance coverage' },
  { value: 'medical', label: 'My medical treatment' },
  { value: 'settlement', label: 'Settlement discussions' },
  { value: 'litigation', label: 'Filing a lawsuit' },
  { value: 'changing', label: "I'm considering changing attorneys" },
  { value: 'perspective', label: 'I simply want another perspective' },
  { value: 'other', label: 'Something else' },
];

export const DOC_TYPES: OptionItem[] = [
  { value: 'police', label: 'Police report' },
  { value: 'photos', label: 'Accident photos or video' },
  { value: 'insurance', label: 'Insurance cards or claim letters' },
  { value: 'decpage', label: 'Declaration page' },
  { value: 'mri', label: 'MRI report' },
  { value: 'medical', label: 'Relevant medical records' },
  { value: 'surgery', label: 'Surgical recommendation' },
  { value: 'procedures', label: 'Injection or procedure records' },
  { value: 'offers', label: 'Settlement offers in writing' },
  { value: 'attorney', label: 'Current attorney information' },
];

export const WHAT_HAPPENS_NEXT = [
  {
    title: 'A real person reads it',
    body: 'We may call or email to confirm your details.',
  },
  {
    title: 'Connected by case type and location',
    body: 'With your permission, your information goes to an independent attorney who handles cases like yours in your area.',
  },
  {
    title: 'They may contact you',
    body: 'Any attorney who contacts you will identify themselves first.',
  },
  {
    title: 'You decide',
    body: 'There’s no obligation to hire anyone.',
  },
] as const;

export const INTAKE_COMPLIANCE = {
  free: 'There is no cost to submit a case for review.',
  noRelationship:
    'Submitting information does not create an attorney-client relationship with us or with any attorney.',
  acknowledgmentPrefix:
    'I understand Evaluate My Injury is not a law firm and that submitting this information does not create an attorney-client relationship. I agree that my information may be shared with a participating attorney, who may call or email me about my matter, and I agree to the ',
} as const;

export interface MainIntakeDraft {
  role: string;
  when: string;
  state: string;
  fault: string;
  care: string[];
  represented: string;
  name: string;
  phone: string;
  email: string;
  spanish: boolean;
  ack: boolean;
}

export interface DetailsIntakeDraft {
  flags: string[];
  zip: string;
  knowsInsurer: string;
  insurer: string;
  umuim: string;
  offer: string;
  injuries: string[];
  mri: string;
  concerns: string[];
}

export function formatPhoneInput(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^1/, '').slice(0, 10);
  if (digits.length > 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  if (digits.length > 3) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  }
  return digits;
}

export function getOptionLabel(options: OptionItem[], value: string): string {
  return options.find((o) => o.value === value)?.label || value || '—';
}

export function mapConcernLabelToValue(text: string): string | null {
  const lower = text.toLowerCase();
  if (lower.includes('update') || lower.includes('communicat')) return 'communication';
  if (lower.includes('progress')) return 'progress';
  if (lower.includes('liability') || lower.includes('fault')) return 'liability';
  if (lower.includes('coverage') || lower.includes('insurance')) return 'coverage';
  if (lower.includes('medical') || lower.includes('treatment') || lower.includes('surgery') || lower.includes('injection')) return 'medical';
  if (lower.includes('settlement')) return 'settlement';
  if (lower.includes('another perspective') || lower.includes('changing')) return 'changing';
  if (lower.includes('options') || lower.includes('perspective')) return 'perspective';
  return null;
}

export function mapFaultLabelToValue(text: string): string {
  const found = FAULT_OPTIONS.find((o) => o.label.toLowerCase() === text.toLowerCase());
  if (found) return found.value;
  const lower = text.toLowerCase();
  if (lower.includes('other')) return 'other';
  if (lower.includes('partly') || lower.includes('partially')) return 'partial';
  if (lower.includes('disput')) return 'disputed';
  if (lower.includes('several') || lower.includes('multiple')) return 'multiple';
  return 'unsure';
}
