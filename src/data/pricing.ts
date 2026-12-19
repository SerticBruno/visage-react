export interface PricingItem {
  id: string;
  title: string;
  description: string;
  price: string;
  /** Regular price that applied on the anchor reference date (sidrena cijena). */
  anchorPrice: string;
  /** ISO date `YYYY-MM-DD`; defaults to 2026-09-10 when omitted. */
  anchorDate?: string;
  category: string;
  duration?: string;
  features?: string[];
  isPopular?: boolean;
  isLimited?: boolean;
  isPackage?: boolean;
  isRecommended?: boolean; // New field for recommended tag
  isNew?: boolean; // New field for "Novo" tag
  /** Price is a posebni oblik prodaje (akcija/sniženje) – shown as DA in the digitalni cjenik. */
  isOnSale?: boolean;
  packageDetails?: string;
}

export const DERMAPEN_4_CATEGORY = "Mezoterapija Dermapenom 4";

export const pricingCategories = [
  "Konzultacije",
  "Beauty Tretmani",
  "Botox",
  "Dermalni Fileri",
  "Hijaluronidaza",
  "Kemijski Piling",
  "Kombinirani Paketi",
  "LED Fototerapija",
  DERMAPEN_4_CATEGORY,
  "Mezoterapija Mesoject Gunom",
  "Plasmage",
  "PRP",
  "Skin Boosteri"
];

export const pricingData: PricingItem[] = [
  // Konzultacije
  {
    id: "consultation",
    title: "Konzultacije",
    description: "Ako tretman radite kod nas cijena konzultacija se oduzima od cijene tretmana",
    price: "40 EUR",
    anchorPrice: "40 EUR",
    category: "Konzultacije"
  },

  // Beauty Tretmani
  {
    id: "dermaplaning",
    title: "Dermaplaning",
    description: "Čišćenje lica, dermaplaning, umirujuća maska",
    price: "70 EUR",
    anchorPrice: "70 EUR",
    category: "Beauty Tretmani"
  },
  {
    id: "facial-massage",
    title: "Masaža Lica",
    description: "Trajanje 20min",
    price: "20 EUR",
    anchorPrice: "20 EUR",
    category: "Beauty Tretmani",
    duration: "20 min"
  },
  {
    id: "peptidna-maska",
    title: "Peptidna maska",
    description: "Čišćenje lica, maska, serum, krema, spf",
    price: "70 EUR",
    anchorPrice: "70 EUR",
    category: "Beauty Tretmani"
  },
  {
    id: "marshmallow-hydrating-maska",
    title: "Marshmallow Hydrating maska",
    description: "Čišćenje lica, maska, serum, krema, spf",
    price: "60 EUR",
    anchorPrice: "60 EUR",
    category: "Beauty Tretmani"
  },
  {
    id: "charcoal-clarifying-maska",
    title: "Charcoal Clarifying maska",
    description: "Čišćenje lica, maska, serum, krema, spf",
    price: "60 EUR",
    anchorPrice: "60 EUR",
    category: "Beauty Tretmani"
  },
  {
    id: "signature-dermaplaning",
    title: "Signature Dermaplaning Facial",
    description: "Čišćenje lica, dermaplaning, enzimski piling, Marshmallow Whip Hydrating maska, serum, krema, spf",
    price: "110 EUR",
    anchorPrice: "110 EUR",
    category: "Beauty Tretmani",
    isRecommended: true
  },
  {
    id: "firming-peptide-maska",
    title: "Firming Peptide Facial",
    description: "Čišćenje lica, dermaplaning, enzimski piling, Firming Peptide maska, serum, krema, spf",
    price: "120 EUR",
    anchorPrice: "120 EUR",
    category: "Beauty Tretmani",
    isPopular: true
  },
  {
    id: "beyond-botox-facial",
    title: "Beyond Botox Facial",
    description: "Čišćenje lica, dermaplaning, kemijski piling, 1 LED fototerapija, Firming peptide maska, okoloočna njega, serum, krema, spf",
    price: "200 EUR",
    anchorPrice: "200 EUR",
    category: "Beauty Tretmani",
    isPopular: true
  },


  // LED Fototerapija
  {
    id: "led-fototerapija-single",
    title: "LED Fototerapija - Pojedinačni Tretman",
    description: "1 tretman LED fototerapije u trajanju od 30 min",
    price: "25 EUR",
    anchorPrice: "25 EUR",
    category: "LED Fototerapija",
    isNew: true,
    duration: "30 min"
  },
  {
    id: "led-fototerapija-standard",
    title: "LED Fototerapija - Standard Paket",
    description: "Paket od 6 tretmana LED fototerapije",
    price: "135 EUR",
    anchorPrice: "135 EUR",
    category: "LED Fototerapija",
    isPackage: true,
    isNew: true,
    packageDetails: "6 tretmana"
  },
  {
    id: "led-fototerapija-premium",
    title: "LED Fototerapija - Premium Paket",
    description: "Paket od 10 tretmana LED fototerapije",
    price: "220 EUR",
    anchorPrice: "220 EUR",
    category: "LED Fototerapija",
    isPopular: true,
    isPackage: true,
    isNew: true,
    packageDetails: "10 tretmana"
  },
  {
    id: "led-fototerapija-addon",
    title: "LED Fototerapija - Dodatak",
    description: "Kao dodatak drugom tretmanu u trajanju od 15min",
    price: "15 EUR",
    anchorPrice: "15 EUR",
    isNew: true,
    category: "LED Fototerapija",
    duration: "15 min"
  },
  // Botox
  {
    id: "botox-25",
    title: "Botox 25",
    description: "25 jedinica botoxa",
    price: "120 EUR",
    anchorPrice: "120 EUR",
    category: "Botox"
  },
  {
    id: "botox-50",
    title: "Botox 50",
    description: "50 jedinica botoxa",
    price: "240 EUR",
    anchorPrice: "240 EUR",
    category: "Botox",
    isPopular: true,
    isRecommended: true,
  },
  {
    id: "botox-100",
    title: "Botox 100",
    description: "100 jedinica botoxa",
    price: "480 EUR",
    anchorPrice: "480 EUR",
    category: "Botox"
  },

  // Dermalni Fileri
  {
    id: "aliaxin",
    title: "Aliaxin",
    description: "1 ml",
    price: "315 EUR",
    anchorPrice: "315 EUR",
    category: "Dermalni Fileri",
    isPopular: true,
  },
  {
    id: "model-h",
    title: "Model H",
    description: "1 ml",
    price: "315 EUR",
    anchorPrice: "315 EUR",
    category: "Dermalni Fileri",
    isNew: true,
  },
  // Hijaluronidaza
  {
    id: "hyaluronidase",
    title: "Hijaluronidaza",
    description: "Enzim za razgradnju hijaluronske kiseline",
    price: "53 EUR",
    anchorPrice: "53 EUR",
    category: "Hijaluronidaza"
  },

  // Kemijski Piling
  {
    id: "chemical-peel-standard",
    title: "Standard",
    description: "1 tretman kemijskog pilinga lica",
    price: "55 EUR",
    anchorPrice: "55 EUR",
    category: "Kemijski Piling"
  },
  {
    id: "chemical-peel-standard-package",
    title: "Standard Paket",
    description: "4 tretmana kemijskog pilinga lica",
    price: "195 EUR",
    anchorPrice: "195 EUR",
    category: "Kemijski Piling",
    isPackage: true,
    isRecommended: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "chemical-peel-premium",
    title: "Premium",
    description: "1 tretman kemijskog pilinga lica, vrata i dekoltea",
    price: "75 EUR",
    anchorPrice: "75 EUR",
    category: "Kemijski Piling"
  },
  {
    id: "chemical-peel-premium-package",
    title: "Premium Paket",
    description: "4 tretmana kemijskog pilinga lica, vrata i dekoltea",
    price: "270 EUR",
    anchorPrice: "270 EUR",
    category: "Kemijski Piling",
    isPackage: true,
    packageDetails: "4 tretmana"
  },

  // New Combo Packages
  {
    id: "neck-refine-combo",
    title: "Neck Refine",
    description: "Uključuje botox 50 jedinica, Y zona 5 mezoterapija otapanja i zatezanja podbratka i vrata",
    price: "635 EUR",
    anchorPrice: "635 EUR",
    category: "Kombinirani Paketi",
    isPopular: true,
    isNew: true,
    isLimited: true
  },
  {
    id: "hair-boost-combo",
    title: "Hair Boost",
    description: "Uključuje 5 tretmana mezoterapije vlasišta velike zone i 2 PRP tretmana",
    price: "784 EUR",
    anchorPrice: "784 EUR",
    category: "Kombinirani Paketi",
    isRecommended: true,
    isLimited: true
  },
  {
    id: "fresh-up-combo",
    title: "Fresh Up",
    description: "Uključuje botox 50 jedinica, dermalni filer 1ml",
    price: "445 EUR",
    anchorPrice: "445 EUR",
    category: "Kombinirani Paketi",
    isLimited: true
  },
  {
    id: "skin-revive-combo",
    title: "Skin Revive",
    description: "Uključuje skin booster TKN HA3 2 tretmana, 2 PRP tretmana, 2 LED fototerapija",
    price: "830 EUR",
    anchorPrice: "830 EUR",
    category: "Kombinirani Paketi",
    isLimited: true
  },
  {
    id: "glow-define-combo",
    title: "Glow & Define",
    description: "Uključuje mezoterapija dermapenom 4 4 tretmana, Y zona 5 tretmana, fototerapija 5 tretmana",
    price: "920 EUR",
    anchorPrice: "920 EUR",
    category: "Kombinirani Paketi",
    isNew: true,
    isLimited: true
  },
  {
    id: "eye-refresh-combo",
    title: "Eye Refresh",
    description: "Uključuje plasmage donjeg ili gornjeg kapka, botox 50 jedinica",
    price: "780 EUR",
    anchorPrice: "780 EUR",
    category: "Kombinirani Paketi",
    isPopular: true,
    isLimited: true
  },
  {
    id: "eye-lift-combo",
    title: "Eye Lift",
    description: "Uključuje plasmage okoloočnih bora, botox 50 jedinica",
    price: "420 EUR",
    anchorPrice: "420 EUR",
    category: "Kombinirani Paketi",
    isPopular: true,
    isLimited: true
  },
  {
    id: "lumifusion-combo",
    title: "LumiFusion",
    description: "Uključuje PRP tretman, dermaplaning i LED fototerapiju",
    price: "300 EUR",
    anchorPrice: "300 EUR",
    category: "Kombinirani Paketi",
    isNew: true,
    isLimited: true
  },



  // Mezoterapija Dermapenom 4
  {
    id: "microneedling-face",
    title: "Microneedling Face",
    description: "1 tretman lica Dermapenom 4",
    price: "120 EUR",
    anchorPrice: "120 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "microneedling-face-standard",
    title: "Microneedling Face Standard Paket",
    description: "paket od 4 tretmana lica Dermapenom 4",
    price: "435 EUR",
    anchorPrice: "435 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    isRecommended: true,
    isPopular: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "microneedling-face-premium",
    title: "Microneedling Face Premium Paket",
    description: "paket od 6 tretmana lica Dermapenom 4",
    price: "615 EUR",
    anchorPrice: "615 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "6 tretmana"
  },
  {
    id: "microneedling-beauty",
    title: "Microneedling Beauty",
    description: "1 tretman lica, vrata i dekoltea Dermapenom 4",
    price: "155 EUR",
    anchorPrice: "155 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "microneedling-beauty-standard",
    title: "Microneedling Beauty Standard Paket",
    description: "paket od 4 tretmana lica, vrata i dekoltea Dermapenom 4",
    price: "560 EUR",
    anchorPrice: "560 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "microneedling-beauty-premium",
    title: "Microneedling Beauty Premium Paket",
    description: "6 tretmana lica, vrata i dekoltea Dermapenom 4",
    price: "835 EUR",
    anchorPrice: "835 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "6 tretmana"
  },
  {
    id: "exo-face",
    title: "Exo Face",
    description: "1 tretman lica egzosomima",
    price: "175 EUR",
    anchorPrice: "175 EUR",
    isNew: true,
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "exo-face-classic-dermapen",
    title: "Exo Face Classic",
    description: "Paket od 4 tretmana lica egzosomima",
    price: "630 EUR",
    anchorPrice: "630 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    isNew: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "exo-hair-dermapen",
    title: "Exo Hair",
    description: "1 tretman vlasišta egzosomima",
    price: "175 EUR",
    anchorPrice: "175 EUR",
    isNew: true,
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "exo-hair-classic-dermapen",
    title: "Exo Hair Classic",
    description: "Paket od 4 tretmana vlasišta egzosomima",
    price: "630 EUR",
    anchorPrice: "630 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    isNew: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "y-zone-dermapen",
    title: "Y Zona",
    description: "5 tretmana topljenja i zatezanja podbratka i vrata",
    price: "540 EUR",
    anchorPrice: "540 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    isPopular: true,
    isNew: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "hair-s-dermapen",
    title: "Hair S",
    description: "1 mezoterapija male zone vlasišta",
    price: "60 EUR",
    anchorPrice: "60 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "hair-s-standard-dermapen",
    title: "Hair S - Standard Paket",
    description: "5 mezoterapija male zone vlasišta",
    price: "270 EUR",
    anchorPrice: "270 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "hair-s-premium-dermapen",
    title: "Hair S - Premium Paket",
    description: "10 mezoterapija male zone vlasišta",
    price: "500 EUR",
    anchorPrice: "500 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "10 tretmana"
  },
  {
    id: "hair-l-dermapen",
    title: "Hair L",
    description: "1 mezoterapija velike zone vlasišta",
    price: "90 EUR",
    anchorPrice: "90 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "hair-l-standard-dermapen",
    title: "Hair L - Standard Paket",
    description: "5 mezoterapija velike zone vlasišta",
    price: "405 EUR",
    anchorPrice: "405 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    isPopular: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "hair-l-premium-dermapen",
    title: "Hair L - Premium Paket",
    description: "10 mezoterapija velike zone vlasišta",
    price: "770 EUR",
    anchorPrice: "770 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "10 tretmana"
  },
  {
    id: "brows-dermapen",
    title: "Brows",
    description: "Nadoplata na tretman mezoterapije vlasišta",
    price: "10 EUR",
    anchorPrice: "10 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  {
    id: "brows-package-dermapen",
    title: "Brows Paket",
    description: "5 mezoterapija obrva",
    price: "185 EUR",
    anchorPrice: "185 EUR",
    category: "Mezoterapija Dermapenom 4",
    isPackage: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "beard-dermapen",
    title: "Beard",
    description: "Nadoplata na tretman mezoterapije vlasišta",
    price: "20 EUR",
    anchorPrice: "20 EUR",
    category: "Mezoterapija Dermapenom 4"
  },
  // Mezoterapija Mesoject Gunom
  {
    id: "mesoject-standard",
    title: "Standard",
    description: "1 mezoterapija lica",
    price: "95 EUR",
    anchorPrice: "95 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "mesoject-standard-package",
    title: "Standard Paket",
    description: "4 mezoterapije lica i Hydraboost usana",
    price: "340 EUR",
    anchorPrice: "340 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "mesoject-premium",
    title: "Premium",
    description: "1 mezoterapija lica, vrata i dekoltea",
    price: "130 EUR",
    anchorPrice: "130 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "premium-package",
    title: "Premium Paket",
    description: "4 mezoterapije lica i vrata",
    price: "470 EUR",
    anchorPrice: "470 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "mesoject-duosomal-standard",
    title: "Duosomal Standard",
    description: "1 kemijski piling Duosomal, mezoterapiju lica i skin architect masku",
    price: "130 EUR",
    anchorPrice: "130 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "mesoject-duosomal-standard-package",
    title: "Duosomal Standard Paket",
    description: "5 kemijski piling Duosomal, mezoterapiju lica i skin architect masku",
    price: "520 EUR",
    anchorPrice: "520 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "mesoject-hair-s",
    title: "Hair S",
    description: "1 mezoterapija male zone vlasišta",
    price: "45 EUR",
    anchorPrice: "45 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "mesoject-hair-s-standard",
    title: "Hair S - Standard Paket",
    description: "5 mezoterapija male zone vlasišta",
    price: "200 EUR",
    anchorPrice: "200 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    isPopular: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "mesoject-hair-s-premium",
    title: "Hair S - Premium Paket",
    description: "10 mezoterapija male zone vlasišta",
    price: "360 EUR",
    anchorPrice: "360 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    packageDetails: "10 tretmana"
  },
  {
    id: "mesoject-hair-l",
    title: "Hair L",
    description: "1 mezoterapija velike zone vlasišta",
    price: "75 EUR",
    anchorPrice: "75 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "mesoject-hair-l-standard",
    title: "Hair L - Standard Paket",
    description: "5 mezoterapija velike zone vlasišta",
    price: "335 EUR",
    anchorPrice: "335 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    isRecommended: true,
    packageDetails: "5 tretmana"
  },
  {
    id: "mesoject-hair-l-premium",
    title: "Hair L - Premium Paket",
    description: "10 mezoterapija velike zone vlasišta",
    price: "630 EUR",
    anchorPrice: "630 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    packageDetails: "10 tretmana"
  },
  {
    id: "exo-face-mesoject",
    title: "Exo Face",
    description: "Jedan tretman lica egzosomima",
    price: "150 EUR",
    anchorPrice: "150 EUR",
    isNew: true,
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "exo-face-classic",
    title: "Exo Face Classic",
    description: "Paket od 4 tretmana lica egzosomima",
    price: "540 EUR",
    anchorPrice: "540 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    isRecommended: true,
    isNew: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "exo-hair",
    title: "Exo Hair",
    description: "Jedan tretman vlasišta egzosomima",
    price: "150 EUR",
    anchorPrice: "150 EUR",
    isNew: true,
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "exo-hair-classic",
    title: "Exo Hair Classic",
    description: "Paket od 4 tretmana vlasišta egzosomima",
    price: "540 EUR",
    anchorPrice: "540 EUR",
    category: "Mezoterapija Mesoject Gunom",
    isPackage: true,
    isNew: true,
    packageDetails: "4 tretmana"
  },
  {
    id: "brows-mesoject",
    title: "Brows",
    description: "Nadoplata na tretman mezoterapije vlasišta",
    price: "10 EUR",
    anchorPrice: "10 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },
  {
    id: "beard-mesoject",
    title: "Beard",
    description: "Nadoplata na tretman mezoterapije vlasišta",
    price: "15 EUR",
    anchorPrice: "15 EUR",
    category: "Mezoterapija Mesoject Gunom"
  },

  // Plasmage
  {
    id: "plasmage-eyes-standard",
    title: "Eyes Standard",
    description: "Nekirurško podizanje gornjeg ili donjeg kapka",
    price: "600 EUR",
    anchorPrice: "600 EUR",
    isPopular: true,
    category: "Plasmage"
  },
  {
    id: "plasmage-eyes-premium",
    title: "Eyes Premium",
    description: "Nekirurško podizanje gornjeg i donjeg kapka",
    price: "850 EUR",
    anchorPrice: "850 EUR",
    category: "Plasmage"
  },
  {
    id: "plasmage-benign-removal",
    title: "Uklanjanje Dobroćudnih Promjena",
    description: "Uklanjanje 1 promjene",
    price: "20 EUR",
    anchorPrice: "20 EUR",
    category: "Plasmage"
  },
  {
    id: "plasmage-anti-age",
    title: "Anti-Age Tretman",
    description: "Tretman uklanjanja bora plasmageom",
    price: "300 EUR",
    anchorPrice: "300 EUR",
    isRecommended: true,
    category: "Plasmage"
  },
  {
    id: "plasmage-scar-s",
    title: "Scar S",
    description: "Terapija malog ožiljka plasmageom",
    price: "50 EUR",
    anchorPrice: "50 EUR",
    category: "Plasmage"
  },
  {
    id: "plasmage-scar-l",
    title: "Scar L",
    description: "Terapija velikog ožiljka plasmageom",
    price: "90 EUR",
    anchorPrice: "90 EUR",
    category: "Plasmage"
  },

  // PRP
  {
    id: "prp-single",
    title: "PRP",
    description: "1 PRP tretman (4 ml)",
    price: "265 EUR",
    anchorPrice: "265 EUR",
    category: "PRP"
  },
  {
    id: "prp-ideal",
    title: "PRP Ideal",
    description: "2 PRP tretmana",
    price: "475 EUR",
    anchorPrice: "475 EUR",
    category: "PRP",
    isPackage: true,
    isPopular: true,
    isRecommended: true,
    packageDetails: "2 tretmana"
  },
  {
    id: "prp-superior",
    title: "PRP Superior",
    description: "3 PRP tretmana",
    price: "675 EUR",
    anchorPrice: "675 EUR",
    category: "PRP",
    isPackage: true,
    isPopular: true,
    packageDetails: "3 tretmana"
  },
  {
    id: "prp-classic",
    title: "PRP Classic",
    description: "4 PRP tretmana",
    price: "845 EUR",
    anchorPrice: "845 EUR",
    category: "PRP",
    isPackage: true,
    packageDetails: "4 tretmana"
  },

  

  // Skin Boosteri
  {
    id: "skin-booster-tkn-ha3",
    title: "TKN HA3",
    description: "1 tretman TKN HA3",
    price: "265 EUR",
    anchorPrice: "265 EUR",
    category: "Skin Boosteri"
  },
  {
    id: "skin-booster-tkn-ha3-standard",
    title: "TKN HA3 - Standard Paket",
    description: "2 tretmana TKN HA3",
    price: "475 EUR",
    anchorPrice: "475 EUR",
    category: "Skin Boosteri",
    isPackage: true,
    isRecommended: true,
    packageDetails: "2 tretmana"
  },
  {
    id: "skin-booster-tkn-ha3-premium",
    title: "TKN HA3 - Premium Paket",
    description: "Premium paket - 3 tretmana TKN HA3",
    price: "640 EUR",
    anchorPrice: "640 EUR",
    category: "Skin Boosteri",
    isPackage: true,
    packageDetails: "3 tretmana"
  },
  {
    id: "skin-booster-profhilo",
    title: "Profhilo",
    description: "1 tretman Profhilo",
    price: "340 EUR",
    anchorPrice: "340 EUR",
    category: "Skin Boosteri"
  },
  {
    id: "skin-booster-profhilo-package",
    title: "Profhilo Paket",
    description: "2 tretmana Profhilo",
    price: "635 EUR",
    anchorPrice: "635 EUR",
    category: "Skin Boosteri",
    isPackage: true,
    isPopular: true,
    packageDetails: "2 tretmana"
  },
]; 