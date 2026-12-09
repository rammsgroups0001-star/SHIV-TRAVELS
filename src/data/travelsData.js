export const COMPANY_INFO = {
  name: 'SHIV TRAVELS JSR',
  tagline: 'Passenger Cab & Outstation Tours',
  siteUrl: 'https://shivtravelsjsr.in',

  // Calling aur WhatsApp Numbers
  callingDisplay: '+91 93047 07987',
  callingRaw: '9304707987',
  whatsappDisplay: '+91 84096 90960',
  whatsappRaw: '918409690960',

  // Social & Base City (No street address / no map)
  instagramUrl: 'https://www.instagram.com/shivtravels96?avpt=cGQweWgyNThlM3d4',
  instagramHandle: '@shivtravels96',
  baseCity: 'Jamshedpur (Tatanagar), Jharkhand',
  dispatchNote: '24/7 Doorstep Pickup & Direct Dispatch',

  // MSME Details (Baad mein registration number aane par yahan update karein)
  msmeStatus: 'MSME (Udyam) Registered Travel Enterprise',
  msmeNumber: 'UDYAM-JH-XX-XXXXXXX (Applied)',

  // Images (Dono .png files public folder mein hain)
  logoUrl: '/logo.png',
  logoFallback: '/logo.png',
  founderPhotoUrl: '/founder.png',
  founderPhotoFallback: '/founder.png',

  // Leadership
  founder: {
    name: 'Sourav Kumar',
    role: 'Founder & CEO',
  },
    coFounder: {
    name: 'Kishan Singh',
    role: 'Co-Founder',
    photoUrl: '/cofounder.png',
  },

  googleSheetScriptUrl: 'https://script.google.com/macros/s/AKfycbxcNE9R9L_bO4_951dn6B1XhZC_x6EW2fDTIoNVzlNV1ylHWOsqOkIYrXlLGK2wY7hOrw/exec',

};

export const CITIES = [
  'Tata (Jamshedpur)',
  'Ranchi',
  'Dhanbad',
  'Kolkata',
  'Bokaro',
  'Patna',
  'Deoghar',
];

// Fixed One-Way Packages from Tata (Jamshedpur)
export const FIXED_PACKAGES = [
  {
    id: 'tata-ranchi',
    from: 'Tata (Jamshedpur)',
    to: 'Ranchi',
    tag: 'Most Booked',
    tagClass: 'bg-blue-50 text-blue-700',
    km: 130,
    desc: 'Doorstep pickup from Jamshedpur to Ranchi City / Airport',
    dzireFixed: 1800,
    ertigaFixed: 2200,
  },
  {
    id: 'tata-dhanbad',
    from: 'Tata (Jamshedpur)',
    to: 'Dhanbad',
    tag: 'Direct Express',
    tagClass: 'bg-emerald-50 text-emerald-700',
    km: 155,
    desc: 'Comfortable direct highway cab transfer to Dhanbad',
    dzireFixed: 2700,
    ertigaFixed: 3200,
  },
  {
    id: 'tata-kolkata',
    from: 'Tata (Jamshedpur)',
    to: 'Kolkata',
    tag: 'Airport & City Drop',
    tagClass: 'bg-amber-50 text-amber-700',
    km: 280,
    desc: 'Direct NH-16 drop to Kolkata Airport / Howrah / City',
    dzireFixed: 5000,
    ertigaFixed: 5800,
  },
];

// Distance Matrix for Custom Routes
export const DISTANCE_MAP = {
  'Tata (Jamshedpur)-Ranchi': 130,
  'Ranchi-Tata (Jamshedpur)': 130,
  'Tata (Jamshedpur)-Dhanbad': 155,
  'Dhanbad-Tata (Jamshedpur)': 155,
  'Tata (Jamshedpur)-Kolkata': 280,
  'Kolkata-Tata (Jamshedpur)': 280,
  'Tata (Jamshedpur)-Bokaro': 135,
  'Bokaro-Tata (Jamshedpur)': 135,
  'Tata (Jamshedpur)-Patna': 460,
  'Patna-Tata (Jamshedpur)': 460,
  'Tata (Jamshedpur)-Deoghar': 260,
  'Deoghar-Tata (Jamshedpur)': 260,
  'Ranchi-Dhanbad': 150,
  'Dhanbad-Ranchi': 150,
  'Ranchi-Kolkata': 400,
  'Kolkata-Ranchi': 400,
  'Ranchi-Patna': 330,
  'Patna-Ranchi': 330,
};

// Fleet & Tariff (Base Charge + Per KM Rate)
export const FLEET_DATA = [
  {
    id: 'dzire',
    value: 'Swift Dzire (4+1 AC)',
    title: 'Maruti Swift Dzire',
    badge: 'Best Value Sedan',
    badgeClass: 'bg-blue-50 text-blue-700',
    seats: '4+1 Seats',
    desc: 'Chilled AC • Clean Sedan • 2 Large Bags',
    baseCharge: 1000,
    perKmRate: 12,
    tariffLabel: '₹1,000 + ₹12 / km',
    idealFor: 'Family Trips, Airport Drops & Solo/Couple Travel',
    iconColor: 'text-blue-600',
  },
  {
    id: 'ertiga',
    value: 'Maruti Ertiga (6+1 AC)',
    title: 'Maruti Ertiga',
    badge: 'Family 7-Seater',
    badgeClass: 'bg-emerald-50 text-emerald-700',
    seats: '6+1 Seats',
    desc: 'Dual Roof AC • Spacious Legroom • Luggage Carrier',
    baseCharge: 1200,
    perKmRate: 14,
    tariffLabel: '₹1,200 + ₹14 / km',
    idealFor: 'Group Tours, Long Outstation & Extra Luggage',
    iconColor: 'text-emerald-600',
  },
];
