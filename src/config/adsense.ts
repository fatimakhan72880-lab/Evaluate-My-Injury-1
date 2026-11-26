export type AdPlacementKey = 'header' | 'sidebar' | 'inContent' | 'footer';

export interface AdPlacementSpec {
  slotId: string;
  format: 'auto' | 'horizontal' | 'rectangle';
  minHeightClass: string;
  label: string;
}

const VALID_PUBLISHER_ID_RE = /^ca-pub-\d{16}$/;
const VALID_SLOT_ID_RE = /^\d{6,16}$/;

function cleanEnvString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

const rawClientId = cleanEnvString(import.meta.env.VITE_ADSENSE_CLIENT_ID);
const rawEnabled = cleanEnvString(import.meta.env.VITE_ADSENSE_ENABLED).toLowerCase() === 'true';

const publisherId = VALID_PUBLISHER_ID_RE.test(rawClientId) ? rawClientId : '';

function validSlot(value: unknown): string {
  const s = cleanEnvString(value);
  return VALID_SLOT_ID_RE.test(s) ? s : '';
}

export const ADSENSE_CONFIG = {
  publisherId,
  enabled: rawEnabled && Boolean(publisherId),
  isConfigured: Boolean(publisherId),
  placements: {
    header: {
      slotId: validSlot(import.meta.env.VITE_ADSENSE_SLOT_HEADER),
      format: 'horizontal',
      minHeightClass: 'min-h-[90px]',
      label: 'Advertisement',
    },
    sidebar: {
      slotId: validSlot(import.meta.env.VITE_ADSENSE_SLOT_SIDEBAR),
      format: 'rectangle',
      minHeightClass: 'min-h-[250px]',
      label: 'Advertisement',
    },
    inContent: {
      slotId: validSlot(import.meta.env.VITE_ADSENSE_SLOT_IN_CONTENT),
      format: 'auto',
      minHeightClass: 'min-h-[250px]',
      label: 'Advertisement',
    },
    footer: {
      slotId: validSlot(import.meta.env.VITE_ADSENSE_SLOT_FOOTER),
      format: 'horizontal',
      minHeightClass: 'min-h-[90px]',
      label: 'Advertisement',
    },
  } satisfies Record<AdPlacementKey, AdPlacementSpec>,
} as const;
