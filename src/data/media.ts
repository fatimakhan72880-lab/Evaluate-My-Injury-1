export interface EditorialImageAsset {
  src: string;
  srcSet: string;
  alt: string;
  width: number;
  height: number;
  aspectClass: string;
}

export const EDITORIAL_MEDIA: Record<
  | 'heroLegal'
  | 'medicalIllustration'
  | 'consultation'
  | 'nyNjArchitecture'
  | 'highwayDocumentary'
  | 'attorneyLibrary'
  | 'hospitalCorridor'
  | 'rideshareCommute'
  | 'legalDesk'
  | 'passengerPortrait',
  EditorialImageAsset
> = {
  heroLegal: {
    src: '/src/assets/images/legal-editorial.webp',
    srcSet:
      '/src/assets/images/legal-editorial-sm.webp 400w, /src/assets/images/legal-editorial.webp 600w',
    alt: 'Sunlit modern law office consultation table with linen-bound case files and brass fountain pen beside architectural windows',
    width: 600,
    height: 804,
    aspectClass: 'aspect-[3/4]',
  },
  medicalIllustration: {
    src: '/src/assets/images/medical-imaging.webp',
    srcSet:
      '/src/assets/images/medical-imaging-sm.webp 440w, /src/assets/images/medical-imaging.webp 760w',
    alt: 'Illustration of hospital radiology light-box displaying spinal MRI cross-section studies and clinical diagnostic notes',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  consultation: {
    src: '/src/assets/images/consultation-review.webp',
    srcSet:
      '/src/assets/images/consultation-review-sm.webp 440w, /src/assets/images/consultation-review.webp 760w',
    alt: 'Quiet private legal consultation across a warm oak table reviewing printed insurance policy documents',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  nyNjArchitecture: {
    src: '/src/assets/images/courthouse-plaza.webp',
    srcSet:
      '/src/assets/images/courthouse-plaza-sm.webp 520w, /src/assets/images/courthouse-plaza.webp 960w',
    alt: 'Limestone courthouse columns and sunlit plaza overlooking the Hudson River and New York City skyline',
    width: 960,
    height: 536,
    aspectClass: 'aspect-[16/9]',
  },
  highwayDocumentary: {
    src: '/src/assets/images/highway-corridor.webp',
    srcSet:
      '/src/assets/images/highway-corridor-sm.webp 440w, /src/assets/images/highway-corridor.webp 760w',
    alt: 'Metropolitan commuter bridge and multi-lane highway corridor connecting New Jersey and New York at dawn',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  attorneyLibrary: {
    src: '/src/assets/images/attorney-library.webp',
    srcSet:
      '/src/assets/images/attorney-library-sm.webp 440w, /src/assets/images/attorney-library.webp 760w',
    alt: 'Experienced trial attorney seated in a sunlit wood-paneled law library reviewing bound medical records and case briefs',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  hospitalCorridor: {
    src: '/src/assets/images/hospital-corridor.webp',
    srcSet:
      '/src/assets/images/hospital-corridor-sm.webp 440w, /src/assets/images/hospital-corridor.webp 760w',
    alt: 'Sunlit limestone hospital atrium and gallery corridor with physicians walking through the clinical wing',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  rideshareCommute: {
    src: '/src/assets/images/city-intersection.webp',
    srcSet:
      '/src/assets/images/city-intersection-sm.webp 440w, /src/assets/images/city-intersection.webp 760w',
    alt: 'New Jersey and New York metropolitan avenue intersection with commuter sedans, delivery van, and pedestrians',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  legalDesk: {
    src: '/src/assets/images/law-office-desk.webp',
    srcSet:
      '/src/assets/images/law-office-desk-sm.webp 440w, /src/assets/images/law-office-desk.webp 760w',
    alt: 'Sunlit oak reception desk in a New Jersey law office with linen case binders and brass desk lamp',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
  passengerPortrait: {
    src: '/src/assets/images/passenger-portrait.webp',
    srcSet:
      '/src/assets/images/passenger-portrait-sm.webp 440w, /src/assets/images/passenger-portrait.webp 760w',
    alt: 'Thoughtful commuter passenger looking calmly through a window in soft afternoon daylight',
    width: 760,
    height: 568,
    aspectClass: 'aspect-[4/3]',
  },
};
