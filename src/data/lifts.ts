export type LiftCategoryId = 'vacuum' | 'capsule' | 'square' | 'hydraulic';

export interface LiftCategoryMeta {
  id: LiftCategoryId;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  highlights: string[];
  gradient: string;
  gradientSoft: string;
  accentHex: string;
  accentSecondary: string;
  badgeClass: string;
  ringClass: string;
  textAccent: string;
  priceRange: string;
  podiumShadow: string;
}

export interface LiftModel {
  id: string;
  category: LiftCategoryId;
  name: string;
  shortLabel: string;
  colorFinish: string;
  image: string;
  capacity: string;
  floors: string;
  priceHint: string;
  description: string;
  promptDetail: string;
  isFeatured?: boolean;
}

export const WHATSAPP_SALES_URL =
  'https://wa.me/919848448811?text=Hi%20Celcius%20Systems%2C%20I%20want%20details%20and%20a%20quote%20for%20a%20Home%20Lift.';
export const WHATSAPP_SUPPORT_URL =
  'https://wa.me/919848127154?text=Hi%20Celcius%20Systems%2C%20I%20would%20like%20to%20request%20a%20site%20visit.';

export const COMPANY_INFO = {
  name: 'Celcius Systems',
  since: '2005',
  tagline: 'Elevating Beautiful Homes',
  proprietor: 'Ashok Kumar Kanuri',
  territory: 'Telangana & Andhra Pradesh',
  address:
    'Flat No. 101 / 102, Mahalaxmi Enclave, Plot No. 78/79, Syndicate Bank Colony, West Marredpally, Secunderabad, Telangana 500026, India',
  phones: [
    { label: 'Sales & Quotes', value: '+91 98484 48811', href: 'tel:+919848448811' },
    { label: 'Support & Site Visit', value: '+91 98481 27154', href: 'tel:+919848127154' },
    { label: 'Mobile Office', value: '+91 98489 29560', href: 'tel:+919848929560' },
    { label: 'Landline', value: '040-40131475', href: 'tel:04040131475' },
  ],
  emails: ['celciushot@yahoo.com', 'celciussytems@gmail.com'],
  websites: [
    'www.celciussystems.com',
    'www.celciussystems.in',
    'www.vacuumelevator.co.in',
    'www.hydrauliclift.in',
  ],
  stats: [
    { value: '20+', label: 'Years of Experience', color: 'from-[#FF6B00] to-[#FF9E2C]' },
    { value: '1,800+', label: 'Installations', color: 'from-[#0052FF] to-[#00C2FF]' },
    { value: '93%', label: 'Positive Feedbacks', color: 'from-[#E91E63] to-[#FF5C8D]' },
  ],
  statutory: [
    { label: 'Established', value: '2005' },
    { label: 'GST Number', value: '36AERPK6675E1Z0' },
    { label: 'Import Export Code', value: '0908005687' },
    { label: 'UDYAM Reg.', value: 'UDYAM-TS-02-0151847' },
  ],
};

export const LIFT_CATEGORIES: LiftCategoryMeta[] = [
  {
    id: 'vacuum',
    name: 'PVE Vacuum Elevators',
    shortName: 'Vacuum Elevator',
    tagline: 'Air pressure moves the cabin.',
    description:
      'Eco-friendly, self-supporting pneumatic elevators engineered in the USA with 360° panoramic visibility — zero pit, zero headroom, zero civil shaft.',
    highlights: ['Eco-Friendly Air Drive', 'Self-Supporting Structure', '360° Panoramic View'],
    gradient: 'linear-gradient(135deg, #FF6B00 0%, #FF9E2C 100%)',
    gradientSoft: 'linear-gradient(135deg, rgba(255,107,0,0.12) 0%, rgba(255,158,44,0.18) 100%)',
    accentHex: '#FF6B00',
    accentSecondary: '#FF9E2C',
    badgeClass: 'bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white',
    ringClass: 'ring-[#FF6B00] border-[#FF6B00]',
    textAccent: 'text-[#EA580C]',
    priceRange: '₹11.5L – ₹12.0L*',
    podiumShadow: 'rgba(255, 107, 0, 0.35)',
  },
  {
    id: 'capsule',
    name: 'Capsule Lifts',
    shortName: 'Capsule Lift',
    tagline: 'Curved glass offers panoramic views.',
    description:
      'Architectural curved-glass capsules with designer metallic frames, LED illuminated floors, and plush red-carpeted interiors tailored for statement villas.',
    highlights: ['Curved Panoramic Glass', 'LED Ambient Lighting', 'Sleek Dark & Silver Frames'],
    gradient: 'linear-gradient(135deg, #0052FF 0%, #00C2FF 100%)',
    gradientSoft: 'linear-gradient(135deg, rgba(0,82,255,0.12) 0%, rgba(0,194,255,0.18) 100%)',
    accentHex: '#0052FF',
    accentSecondary: '#00C2FF',
    badgeClass: 'bg-gradient-to-r from-[#0052FF] to-[#00C2FF] text-white',
    ringClass: 'ring-[#0052FF] border-[#0052FF]',
    textAccent: 'text-[#0052FF]',
    priceRange: '₹10.5L – ₹11.5L*',
    podiumShadow: 'rgba(0, 82, 255, 0.35)',
  },
  {
    id: 'square',
    name: 'Square Home Lifts',
    shortName: 'Square Home Lift',
    tagline: 'Slim frames let the light in.',
    description:
      'Clean architectural glass shafts and ultra-slim steel frames designed seamlessly for multi-level modern homes, penthouses, and contemporary duplex villas.',
    highlights: ['Slim Glass Shaft Frame', 'Multi-Level Home Ready', 'Light-Filled Interiors'],
    gradient: 'linear-gradient(135deg, #E91E63 0%, #FF5C8D 100%)',
    gradientSoft: 'linear-gradient(135deg, rgba(233,30,99,0.11) 0%, rgba(255,92,141,0.17) 100%)',
    accentHex: '#E91E63',
    accentSecondary: '#FF5C8D',
    badgeClass: 'bg-gradient-to-r from-[#E91E63] to-[#FF5C8D] text-white',
    ringClass: 'ring-[#E91E63] border-[#E91E63]',
    textAccent: 'text-[#E91E63]',
    priceRange: '₹10.5L – ₹11.0L*',
    podiumShadow: 'rgba(233, 30, 99, 0.35)',
  },
  {
    id: 'hydraulic',
    name: 'Hydraulic Lifts',
    shortName: 'Hydraulic Lift',
    tagline: 'Fluid pressure pushes the piston up.',
    description:
      'Whisper-quiet, energy-saving hydraulic piston home elevators engineered for effortless 4-person capacity and a light-weight environmental footprint.',
    highlights: ['Energy-Saving Operation', 'Smooth 4-Person Capacity', 'Reliable Piston Drive'],
    gradient: 'linear-gradient(135deg, #F59E0B 0%, #FFD54F 100%)',
    gradientSoft: 'linear-gradient(135deg, rgba(245,158,11,0.14) 0%, rgba(255,213,79,0.22) 100%)',
    accentHex: '#D97706',
    accentSecondary: '#F59E0B',
    badgeClass: 'bg-gradient-to-r from-[#F59E0B] to-[#FFD54F] text-slate-900',
    ringClass: 'ring-[#F59E0B] border-[#F59E0B]',
    textAccent: 'text-[#B45309]',
    priceRange: '₹13.5L – ₹14.0L*',
    podiumShadow: 'rgba(245, 158, 11, 0.38)',
  },
];

export const CATEGORY_MAP: Record<LiftCategoryId, LiftCategoryMeta> = LIFT_CATEGORIES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<LiftCategoryId, LiftCategoryMeta>
);

export const LIFT_MODELS: LiftModel[] = [
  // 1. PVE VACUUM ELEVATORS (6 models from LIFTS_Enhanced.pdf)
  {
    id: 'pve-classic-white-gold',
    category: 'vacuum',
    name: 'Classic White / Gold',
    shortLabel: 'PVE Classic White/Gold',
    colorFinish: 'White frame • Gold-tinted glass • Red carpet',
    image: '/assets/lifts/pve-classic-white-gold.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹11,50,000',
    description: 'Signature PVE pneumatic vacuum elevator with crisp white structural ribs, warm gold polycarbonate panels, and red plush floor.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator in Classic White frame with warm gold-tinted curved panoramic glass cylinder, overhead black ring turbine cap, interior LED ceiling lights, and red circular carpet floor',
    isFeatured: true,
  },
  {
    id: 'pve-vibrant-yellow',
    category: 'vacuum',
    name: 'Vibrant Yellow',
    shortLabel: 'PVE Vibrant Yellow',
    colorFinish: 'Statement yellow • Amber glass • Red carpet',
    image: '/assets/lifts/pve-vibrant-yellow.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹12,00,000',
    description: 'A bold interior centerpiece finished in sunny canary yellow aluminum with golden panoramic glass and optional fold-down seat.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator in bold Vibrant Yellow powder-coated frame with clear amber-tinted curved panoramic polycarbonate panels, black turbine band near top, red carpet floor, and optional compact dark fold-down seat',
    isFeatured: true,
  },
  {
    id: 'pve-elegant-silver',
    category: 'vacuum',
    name: 'Elegant Silver',
    shortLabel: 'PVE Elegant Silver',
    colorFinish: 'Brushed silver head • Pearl frame • Red carpet',
    image: '/assets/lifts/pve-elegant-silver.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹11,50,000',
    description: 'Refined metallic silver head unit paired with pearl-white columns and transparent panels for timeless contemporary luxury.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator in Elegant Brushed Metallic Silver top shroud and pearl-white vertical frame, transparent curved glass cylinder with subtle perforated lower gradient, and red carpet floor',
  },
  {
    id: 'pve-smoked-black',
    category: 'vacuum',
    name: 'Smoked Black',
    shortLabel: 'PVE Smoked Black',
    colorFinish: 'Obsidian black • Smoked amber glass',
    image: '/assets/lifts/pve-smoked-black.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹12,00,000',
    description: 'Dramatic obsidian-black pneumatic cylinder with deep smoked glass tint for ultra-modern luxury living rooms.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator in glossy Obsidian Smoked Black cylindrical frame with dark amber smoked translucent glass panels, sleek top turbine cylinder, and deep crimson carpet floor',
  },
  {
    id: 'pve-burnt-orange',
    category: 'vacuum',
    name: 'Burnt Orange',
    shortLabel: 'PVE Burnt Orange',
    colorFinish: 'Terracotta orange • Tinted glass • Perforated base',
    image: '/assets/lifts/pve-burnt-orange.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹12,00,000',
    description: 'Warm burnt-orange architectural frame with perforated privacy base and curved smoke-grey glass panels.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator in warm Burnt Orange terracotta metallic frame, curved smoked clear glass panels with dotted perforated lower skirt, horizontal handrail, and dark burgundy carpet floor',
  },
  {
    id: 'pve-cream-black',
    category: 'vacuum',
    name: 'Cream / Black',
    shortLabel: 'PVE Cream/Black',
    colorFinish: 'Ivory cream frame • Gloss black turbine cap',
    image: '/assets/lifts/pve-cream-black.jpg',
    capacity: '1–2 Persons',
    floors: 'Up to G+2',
    priceHint: '~₹11,50,000',
    description: 'Dual-tone ivory cream frame contrasted with a striking glossy black upper crown and crystal-clear panoramic cylinder.',
    promptDetail: 'PVE Pneumatic Vacuum Elevator with warm Cream ivory structural columns contrasted by a glossy Black top turbine cylinder housing, crystal-clear curved glass panels, interior telephone handset, and deep red carpet',
  },

  // 2. CAPSULE LIFTS (4 models from LIFTS_Enhanced.pdf)
  {
    id: 'capsule-black-led-floor',
    category: 'capsule',
    name: 'Contemporary Black Glass (LED Floor)',
    shortLabel: 'Black Glass LED Floor',
    colorFinish: 'Gloss black • Glowing circular LED floor',
    image: '/assets/lifts/capsule-black-led-floor.jpg',
    capacity: '2 Persons',
    floors: 'G+1 to G+3',
    priceHint: '~₹10,50,000',
    description: 'Showstopping dark panoramic capsule featuring a luminous glowing circular LED base floor and crisp chrome accents.',
    promptDetail: 'Contemporary Cylindrical Black Glass Capsule Home Lift with glossy black structural rings, cool blue-tinted curved glass, bright white overhead LED spot lighting, and a glowing circular red-and-white illuminated LED floor',
    isFeatured: true,
  },
  {
    id: 'capsule-grey-red-carpet',
    category: 'capsule',
    name: 'Modern Grey / Red Carpet Capsule',
    shortLabel: 'Grey/Red Carpet Capsule',
    colorFinish: 'Gunmetal grey • Triple ceiling LEDs • Red carpet',
    image: '/assets/lifts/capsule-grey-red-carpet.jpg',
    capacity: '2 Persons',
    floors: 'G+1 to G+2',
    priceHint: '~₹11,00,000',
    description: 'Brushed steel lower skirt, gunmetal vertical rails, illuminated floor call buttons, and vibrant red cabin carpet.',
    promptDetail: 'Modern Cylindrical Capsule Home Lift in matte charcoal grey frame with brushed silver metallic bottom ring, clear curved glass walls, glowing white recessed circular ceiling LEDs, illuminated blue push buttons with handset, and plush red carpet floor',
    isFeatured: true,
  },
  {
    id: 'capsule-black-frame',
    category: 'capsule',
    name: 'Obsidian Clear Glass Capsule',
    shortLabel: 'Obsidian Black Capsule',
    colorFinish: 'Jet black frame • Full clear glass • Red carpet',
    image: '/assets/lifts/capsule-black-frame.jpg',
    capacity: '2 Persons',
    floors: 'G+1 to G+3',
    priceHint: '~₹11,50,000',
    description: 'Minimalist jet-black cylindrical glass capsule with wide curved sightlines and warm wood-accented interior handrail.',
    promptDetail: 'Cylindrical Obsidian Black Frame Capsule Home Lift with glossy black exterior frame and turbine head, crystal-clear 360-degree glass panels, curved dark wood handrail, classic black handset, and crimson red carpet floor',
  },
  {
    id: 'capsule-champagne-silver',
    category: 'capsule',
    name: 'Champagne Silver Tall Capsule',
    shortLabel: 'Champagne Silver Capsule',
    colorFinish: 'Champagne pearl frame • Brushed silver base',
    image: '/assets/lifts/capsule-champagne-silver.jpg',
    capacity: '2 Persons',
    floors: 'Up to G+3',
    priceHint: '~₹11,50,000',
    description: 'Ultra-sleek double-height capsule lift in warm champagne silver with textured metallic base and luminous dome ceiling.',
    promptDetail: 'Tall Sleek Champagne Silver Cylindrical Capsule Home Lift with slim ivory-silver central column, soft smoked glass upper shaft, luminous circular ceiling dome, textured metallic base skirt, and red interior carpet',
  },

  // 3. SQUARE HOME LIFTS (3 models from LIFTS_Enhanced.pdf)
  {
    id: 'square-black-grid',
    category: 'square',
    name: 'Black Grid Glass Shaft',
    shortLabel: 'Black Grid Square Shaft',
    colorFinish: 'Architectural matte black • Multi-level grid',
    image: '/assets/lifts/square-black-grid.jpg',
    capacity: '2–4 Persons',
    floors: 'G+1 to G+4',
    priceHint: '~₹11,00,000',
    description: 'Striking multi-level black steel grid shaft inspired by industrial loft architecture, bringing daylight deep into every floor.',
    promptDetail: 'Tall Square Home Lift with matte black architectural grid steel-and-glass shaft enclosure, clear rectangular glass panes stacked vertically across multiple floors, slim central silver guide rail visible inside, and sleek black header box',
    isFeatured: true,
  },
  {
    id: 'square-cream-white',
    category: 'square',
    name: 'Minimal Cream / White Square',
    shortLabel: 'Minimal Cream/White',
    colorFinish: 'Ivory white frame • Full glass swing door',
    image: '/assets/lifts/square-cream-white.jpg',
    capacity: '2–3 Persons',
    floors: 'G+1 to G+3',
    priceHint: '~₹10,50,000',
    description: 'Airy cream-white minimalist frame with clear safety glass panels and a full-height swing door for serene modern homes.',
    promptDetail: 'Minimalist Square Home Lift in bright warm Cream-White powder-coated aluminum frame with wide rectangular clear glass panels, hinged swing glass door with silver push-latch handle, and dark matte interior floor',
    isFeatured: true,
  },
  {
    id: 'square-black-perforated',
    category: 'square',
    name: 'Black Perforated Panel Square',
    shortLabel: 'Black Perforated Square',
    colorFinish: 'Matte black frame • Perforated lower steel mesh',
    image: '/assets/lifts/square-black-perforated.jpg',
    capacity: '2–4 Persons',
    floors: 'G+1 to G+3',
    priceHint: '~₹11,00,000',
    description: 'Contemporary matte black square cabin distinguished by precision-cut perforated steel lower skirt panels and open glass upper views.',
    promptDetail: 'Contemporary Square Home Lift in matte black steel frame with precision-cut perforated metal mesh panels around the lower base, expansive clear glass upper panels, black flat top canopy, and clean side-hinged glass door',
  },

  // 4. HYDRAULIC LIFT (1 model matching video & studio cutout)
  {
    id: 'hydraulic-classic',
    category: 'hydraulic',
    name: 'Classic Hydraulic Piston Home Lift',
    shortLabel: 'Hydraulic Piston Lift',
    colorFinish: 'Brushed silver glass cabin • Royal blue piston',
    image: '/assets/lifts/hydraulic-classic.jpg',
    capacity: '4 Persons',
    floors: 'G+1 to G+4',
    priceHint: '~₹13,50,000',
    description: 'Smooth fluid-driven hydraulic elevator featuring a brushed-silver glass cabin, reliable royal-blue cylinder piston, and whisper-quiet travel.',
    promptDetail: 'Classic Hydraulic Piston Home Lift with brushed-silver aluminum and clear glass square elevator cabin (4-person capacity, warm LED downlights, glass sliding doors) mounted atop a prominent vertical royal-blue hydraulic cylinder piston with gleaming chrome ram rod and dual dark steel guide rails anchored to a flat base plate',
    isFeatured: true,
  },
];

export const KEY_FEATURES = [
  {
    number: '01',
    title: 'No Pit & Head Room',
    subtitle: 'Installs directly on finished flooring without civil excavation.',
    gradient: 'from-[#FF6B00] to-[#FF9E2C]',
    icon: 'Layers',
  },
  {
    number: '02',
    title: 'Single Phase Operation',
    subtitle: 'Runs smoothly on standard household single-phase power supply.',
    gradient: 'from-[#0052FF] to-[#00C2FF]',
    icon: 'Zap',
  },
  {
    number: '03',
    title: 'No Civil Shaft Required',
    subtitle: 'Self-supporting panoramic glass or aluminum frame structure.',
    gradient: 'from-[#E91E63] to-[#FF5C8D]',
    icon: 'Box',
  },
  {
    number: '04',
    title: 'Existing & New Bungalows',
    subtitle: 'Zero structural disruption — ideal for retrofits or new builds.',
    gradient: 'from-[#F59E0B] to-[#FFD54F]',
    icon: 'Home',
  },
  {
    number: '05',
    title: 'Duplex Apartments',
    subtitle: 'Compact footprint designed to complement open-plan duplex living.',
    gradient: 'from-[#7C3AED] to-[#EC4899]',
    icon: 'Building2',
  },
];

export const INDICATIVE_PRICING = [
  {
    name: 'Mini Capsule Lift for Home',
    spec: 'Compact footprint • Panoramic curved glass',
    price: '~₹10,50,000',
    unit: '/ piece',
    category: 'capsule' as LiftCategoryId,
  },
  {
    name: 'Residential House Lifts (2 Persons, Glass)',
    spec: 'Ideal up to G+2 • No headroom or pit required',
    price: '~₹10,50,000 – ₹11,00,000',
    unit: '/ piece',
    category: 'square' as LiftCategoryId,
  },
  {
    name: 'PVE 37 Vacuum / Capsule Glass Lift',
    spec: 'Self-supporting 360° glass cabin • USA technology',
    price: '~₹11,50,000',
    unit: '/ piece',
    category: 'vacuum' as LiftCategoryId,
    popular: true,
  },
  {
    name: 'Automatic Pneumatic Vacuum Elevator (2 Persons)',
    spec: 'Air-driven eco-friendly • Smooth push-button ride',
    price: '~₹12,00,000',
    unit: '/ piece',
    category: 'vacuum' as LiftCategoryId,
  },
  {
    name: 'Hydraulic Lift for Home (4 Persons)',
    spec: 'Whisper-quiet piston drive • Energy-saving',
    price: '~₹13,50,000',
    unit: '/ unit',
    category: 'hydraulic' as LiftCategoryId,
  },
  {
    name: 'Hydraulic / Bucket Elevator Khanaman',
    spec: 'Heavy-duty vertical transport • Precision build',
    price: '~₹13,99,999 – ₹14,00,000',
    unit: '/ piece',
    category: 'hydraulic' as LiftCategoryId,
  },
];

export const PARTNER_BRANDS = [
  {
    name: 'PVE',
    subtitle: 'Pneumatic Vacuum Elevators',
    origin: 'USA Technology',
    badge: 'Authorized Distributor',
    accent: 'from-[#FF6B00] to-[#FF9E2C]',
  },
  {
    name: 'DomusLift',
    subtitle: 'M/s. IGV Group',
    origin: 'Italy',
    badge: 'Luxury Home Lifts',
    accent: 'from-[#0052FF] to-[#00C2FF]',
  },
  {
    name: 'Star Lift',
    subtitle: 'Star Elevator',
    origin: 'Dubai',
    badge: 'Pneumatic Vacuum Lifts',
    accent: 'from-[#E91E63] to-[#FF5C8D]',
  },
  {
    name: 'Stiltz',
    subtitle: 'Stiltz Home Lifts',
    origin: 'United Kingdom',
    badge: 'Compact Through-Floor',
    accent: 'from-[#F59E0B] to-[#FFD54F]',
  },
  {
    name: 'Graand Prix',
    subtitle: 'Precision Lift Systems',
    origin: 'International Partner',
    badge: 'Premium Engineering',
    accent: 'from-[#0EA5E9] to-[#6366F1]',
  },
  {
    name: 'Lifting Italia',
    subtitle: 'Italian Vertical Mobility',
    origin: 'Italy',
    badge: 'Bespoke Design',
    accent: 'from-[#10B981] to-[#06B6D4]',
  },
];
