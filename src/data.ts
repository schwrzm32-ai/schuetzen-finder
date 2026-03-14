export interface Weapon {
  manufacturer: string;
  model: string;
  caliber: string;
  type: 'Kurzwaffe' | 'Langwaffe';
  category: 'Pistole' | 'Revolver' | 'Büchse' | 'Flinte';
  suitableDisciplines?: string[]; // IDs of disciplines
  legalInfo?: {
    wbk: 'Gelb' | 'Grün' | 'Beides';
    magLimit?: number;
    notes?: string;
  };
}

export const WEAPON_CATALOG: Weapon[] = [
  // Pistolen
  { 
    manufacturer: 'Glock', 
    model: 'Glock 17 Gen5', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole',
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Standard-Dienstpistole, vielseitig einsetzbar.' }
  },
  { 
    manufacturer: 'Glock', 
    model: 'Glock 19 Gen5', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Kompakte Variante der G17, sehr beliebt.' } 
  },
  { manufacturer: 'Glock', model: 'Glock 19X', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 26 Gen5', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'Glock', 
    model: 'Glock 34 Gen5 MOS', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Lange Visierlinie, ideal für Präzision und Speed.' } 
  },
  { manufacturer: 'Glock', model: 'Glock 43X Rail', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 45', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 47 MOS', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 48 MOS', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 20 Gen5', caliber: '10mm Auto', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 21 Gen5', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 22 Gen5', caliber: '.40 S&W', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 44', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { 
    manufacturer: 'SIG Sauer', 
    model: 'P226 LDC II', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1', 'bdmp-kw-4'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Speziell für sportliche Disziplinen optimierte P226.' } 
  },
  { manufacturer: 'SIG Sauer', model: 'P226 Legion', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P226 MK25', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'SIG Sauer', 
    model: 'P320 X-Five Legion', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Schwere Sportpistole mit Wolfram-Griffmodul.' } 
  },
  { manufacturer: 'SIG Sauer', model: 'P320 AXG Legion', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P320 Spectre Comp', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P365 X-Macro', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P210 Super Target', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P210 Midnight', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: 'P229 Legion', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG Sauer', model: '1911 Max Michel', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { 
    manufacturer: 'Walther', 
    model: 'PDP Full Size 4.5"', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Moderne Dienstpistole mit hervorragendem Abzug.' } 
  },
  { manufacturer: 'Walther', model: 'PDP Compact 4"', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'PDP Steel Frame Match', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'Q5 Match SF Champion', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'Q4 Steel Frame', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'Walther', 
    model: 'GSP500', 
    caliber: '.22lr', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['dsb-kw-1', 'bds-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20 } 
  },
  { manufacturer: 'Walther', model: 'SSP', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'LP500 Expert', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { 
    manufacturer: 'CZ', 
    model: 'Shadow 2 Orange', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole',
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Optimiert für IPSC und dynamische Disziplinen.' }
  },
  { manufacturer: 'CZ', model: 'Shadow 2 Compact', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'CZ', 
    model: 'TS 2 Racing Green', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Hochleistungs-Sportpistole für die Standard Division.' } 
  },
  { manufacturer: 'CZ', model: 'TS 2 Deep Bronze', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: 'Czechmate', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: 'P-10 C OR', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: 'P-09 Nocturne', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: '75 B Omega', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: '75 Sport II', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Heckler & Koch', model: 'SFP9 Match OR', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'Heckler & Koch', 
    model: 'USP Expert', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Präzisionsvariante der USP mit langem Verschluss.' } 
  },
  { manufacturer: 'Heckler & Koch', model: 'USP Elite', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Heckler & Koch', model: 'P30 L SD', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Heckler & Koch', model: 'Mark 23', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Smith & Wesson', model: 'M&P9 M2.0 Metal', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { 
    manufacturer: 'Smith & Wesson', 
    model: 'M&P9 Competitor', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Performance Center Modell für den sportlichen Einsatz.' } 
  },
  { manufacturer: 'Smith & Wesson', model: 'SW1911 Performance Center', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Smith & Wesson', model: 'Model 41', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Smith & Wesson', model: 'Victory SW22', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { 
    manufacturer: 'Beretta', 
    model: '92X Performance Defensive', 
    caliber: '9mm Luger', 
    type: 'Kurzwaffe', 
    category: 'Pistole', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-2', 'bds-kw-3', 'bds-kw-4', 'bdmp-kw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 20, notes: 'Ganzstahl-Beretta mit exzellenter Ergonomie.' } 
  },
  { manufacturer: 'Beretta', model: 'M9A4 Centurion', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Beretta', model: 'APX A1 Full Size', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Beretta', model: '80X Cheetah', caliber: '.380 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Beretta', model: '92XI SAO', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Canik', model: 'TP9 SFx Rival-S', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Canik', model: 'TTI Combat', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Canik', model: 'METE SFT', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'STI / Staccato', model: 'Staccato XL', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'STI / Staccato', model: 'Staccato XC', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'STI / Staccato', model: 'Staccato C2', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Springfield Armory', model: 'Echelon', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Springfield Armory', model: 'Prodigy 1911 DS', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Springfield Armory', model: 'Hellcat Pro', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Kimber', model: 'Custom II Two-Tone', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Kimber', model: 'Rapide Scorpius', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Kimber', model: 'KDS9c', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Tanfoglio', model: 'Stock II Optic', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Tanfoglio', model: 'Stock III Xtreme', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Tanfoglio', model: 'Limited Custom', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Pardini', model: 'SP New', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Pardini', model: 'HP New', caliber: '.32 S&W Long', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Pardini', model: 'GT9-1', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Pardini', model: 'K12 ABS', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Steyr Arms', model: 'L9-A2 MF', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Steyr Sport', model: 'LP 10', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Steyr Sport', model: 'LP 50 RF', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Feinwerkbau', model: 'P 8X', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Feinwerkbau', model: 'AW93', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  // Revolver
  { 
    manufacturer: 'Smith & Wesson', 
    model: '686 Target Champion', 
    caliber: '.357 Mag', 
    type: 'Kurzwaffe', 
    category: 'Revolver',
    suitableDisciplines: ['bds-kw-1', 'bds-kw-3', 'bdmp-kw-3'],
    legalInfo: { wbk: 'Grün', notes: 'Klassischer Sportrevolver für Präzisionsdisziplinen.' }
  },
  { 
    manufacturer: 'Smith & Wesson', 
    model: '686 Plus 6"', 
    caliber: '.357 Mag', 
    type: 'Kurzwaffe', 
    category: 'Revolver', 
    suitableDisciplines: ['bds-kw-1', 'bds-kw-3', 'bdmp-kw-3'],
    legalInfo: { wbk: 'Grün', notes: '7-schüssige Variante des Klassikers.' } 
  },
  { manufacturer: 'Smith & Wesson', model: '627 Performance Center', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Smith & Wesson', model: '629 Stealth Hunter', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Smith & Wesson', model: 'Model 19 Classic', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Smith & Wesson', model: 'Model 29 Classic', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Smith & Wesson', model: 'Model 500', caliber: '.500 S&W', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Colt', model: 'Python 6"', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Colt', model: 'Anaconda 6"', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Colt', model: 'King Cobra Target', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Ruger', model: 'GP100 Match Champion', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Ruger', model: 'Super Redhawk', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Ruger', model: 'Wrangler', caliber: '.22lr', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Korth', model: 'NXR 6"', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Korth', model: 'Super Sport STX', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Korth', model: 'Mongoose', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Manurhin', model: 'MR73 Gendarmerie', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Manurhin', model: 'MR73 Sport', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Chiappa', model: 'Rhino 60DS', caliber: '.357 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Chiappa', model: 'Rhino 60DS Sport', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },

  // Langwaffen
  { 
    manufacturer: 'Heckler & Koch', 
    model: 'MR223 A3 16.5"', 
    caliber: '.223 Rem', 
    type: 'Langwaffe', 
    category: 'Büchse',
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2'],
    legalInfo: { wbk: 'Grün', magLimit: 10, notes: 'Zivile Variante des HK416, sehr präzise.' }
  },
  { 
    manufacturer: 'Heckler & Koch', 
    model: 'MR308 A3 20"', 
    caliber: '.308 Win', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2', 'dsb-lw-2'],
    legalInfo: { wbk: 'Grün', magLimit: 10, notes: 'Zivile Variante des HK417, ideal für weite Distanzen.' } 
  },
  { manufacturer: 'Heckler & Koch', model: 'CR223', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Heckler & Koch', model: 'G36 (Zivil)', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Oberland Arms', model: 'OA-15 PR M-LOK', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Oberland Arms', model: 'OA-10 SASS', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Oberland Arms', model: 'OA-15 Black Label', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { 
    manufacturer: 'Schmeisser', 
    model: 'AR15 Dynamic L', 
    caliber: '.223 Rem', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2'],
    legalInfo: { wbk: 'Grün', magLimit: 10, notes: 'Leichtgewichtige AR-15 für dynamische Disziplinen.' } 
  },
  { manufacturer: 'Schmeisser', model: 'AR15-9 M4F', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Schmeisser', model: 'Ultramatch STS 20"', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Schmeisser', model: 'AR15 DMR', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { 
    manufacturer: 'Remington', 
    model: '700 PCR', 
    caliber: '.308 Win', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2', 'dsb-lw-2'],
    legalInfo: { wbk: 'Gelb', notes: 'Modernes Chassis-Gewehr auf Basis der bewährten 700er Aktion.' } 
  },
  { manufacturer: 'Remington', model: '700 Magpul', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Remington', model: '700 Police', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Remington', model: '870 Express', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Remington', model: '870 Tactical', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { 
    manufacturer: 'Tikka', 
    model: 'T3x TAC A1', 
    caliber: '.308 Win', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2', 'dsb-lw-2'],
    legalInfo: { wbk: 'Gelb', notes: 'Präzisions-Repetierbüchse im Chassis-System.' } 
  },
  { manufacturer: 'Tikka', model: 'T3x Varmint', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Tikka', model: 'T3x CTR', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Tikka', model: 'T3x Lite', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { 
    manufacturer: 'Tikka', 
    model: 'T1x MTR', 
    caliber: '.22lr', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['dsb-lw-1', 'bds-lw-1'],
    legalInfo: { wbk: 'Gelb', notes: 'Präzises Kleinkalibergewehr für Training und Wettkampf.' } 
  },
  
  { manufacturer: 'Bergara', model: 'B14 HMR', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Bergara', model: 'B14 BMP', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Bergara', model: 'B14 Ridge', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Bergara', model: 'BA13 Take Down', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { 
    manufacturer: 'Ruger', 
    model: 'Precision Rifle Gen3', 
    caliber: '.308 Win', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2', 'dsb-lw-2'],
    legalInfo: { wbk: 'Gelb', notes: 'Beliebte Long-Range Büchse mit hoher Eigenpräzision.' } 
  },
  { 
    manufacturer: 'Ruger', 
    model: '10/22 Target Lite', 
    caliber: '.22lr', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1'],
    legalInfo: { wbk: 'Grün', magLimit: 10, notes: 'Leichte Variante der legendären 10/22.' } 
  },
  { manufacturer: 'Ruger', model: 'AR-556 MPR', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Ruger', model: 'American Rifle Predator', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Ruger', model: 'Mini-14 Ranch', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Savage Arms', model: '110 Precision', caliber: '.300 Win Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Savage Arms', model: 'MSR 15 Recon LRP', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Savage Arms', model: '110 Elite Precision', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Savage Arms', model: 'Mark II FV-SR', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Haenel', model: 'CR223 16.5"', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Haenel', model: 'CR308', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Haenel', model: 'RS9', caliber: '.338 Lapua Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Haenel', model: 'Jaeger 10 Varmint', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Browning', model: 'B725 Pro Trap High Rib', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Browning', model: 'Bar MK3 Composite', caliber: '.30-06', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Browning', model: 'X-Bolt SF Chassis', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Browning', model: 'Buck Mark Rifle', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Hera Arms', model: 'The 15th US Style', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Hera Arms', model: '7SIX2', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Sig Sauer', model: 'MCX Virtus Patrol', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Sig Sauer', model: 'SSG 3000 Patrol', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Sig Sauer', model: 'Cross', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Beretta', model: '1301 Tactical Mod.2', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Beretta', model: '694 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Beretta', model: 'A400 Xcel Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Beretta', model: 'BRX1', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Benelli', model: 'M4 Super 90 T-Rail', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Benelli', model: 'M2 Speed', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Benelli', model: 'Nova Speed', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Winchester', model: 'SXP Typhon Defender', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Winchester', model: 'M70 Extreme Weather', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Winchester', model: 'XPR Stealth', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { 
    manufacturer: 'Anschütz', 
    model: '1761 MPR', 
    caliber: '.22lr', 
    type: 'Langwaffe', 
    category: 'Büchse',
    suitableDisciplines: ['dsb-lw-1', 'bds-lw-1'],
    legalInfo: { wbk: 'Gelb', notes: 'Hervorragendes Kleinkalibergewehr für statische Disziplinen.' }
  },
  { 
    manufacturer: 'Anschütz', 
    model: '1903 Match', 
    caliber: '.22lr', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['dsb-lw-1', 'bds-lw-1'],
    legalInfo: { wbk: 'Gelb' } 
  },
  { manufacturer: 'Anschütz', model: '9015 One', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Feinwerkbau', model: '800 X', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Feinwerkbau', model: '2800 W', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Blaser', model: 'R8 Professional Success', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Blaser', model: 'R8 Ultimate', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Blaser', model: 'F16 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Sako', model: 'S20 Precision', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { 
    manufacturer: 'Sako', 
    model: 'TRG 22 A1', 
    caliber: '.308 Win', 
    type: 'Langwaffe', 
    category: 'Büchse', 
    suitableDisciplines: ['bds-lw-1', 'bdmp-lw-2', 'dsb-lw-2'],
    legalInfo: { wbk: 'Gelb', notes: 'High-End Scharfschützengewehr für höchste Präzision.' } 
  },
  { manufacturer: 'Sako', model: '85 Varmint', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Mauser', model: 'M18 Long Range Chassis', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Mauser', model: 'M12 Impact', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Sauer', model: 'S100 Pantera', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Sauer', model: 'S404 Synchro XT', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Steyr Arms', model: 'SSG 08-M1', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Steyr Arms', model: 'AUG Z', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Steyr Sport', model: 'Challenge HFT', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Windham Weaponry', model: 'WW-15 MPC', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Daniel Defense', model: 'DDM4 V7', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Daniel Defense', model: 'DELTA 5 Pro', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Mossberg', model: '590A1 Retrograde', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Mossberg', model: '940 JM Pro', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Mossberg', model: 'MVP Precision', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Taurus', model: 'G3 Tactical', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Taurus', model: 'GX4 Carry', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Taurus', model: 'TX22 Competition', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Taurus', model: 'Judge 3"', caliber: '.45 Colt / .410', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Taurus', model: 'Raging Hunter', caliber: '.44 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'IWI', model: 'Jericho II', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'IWI', model: 'Masada OR', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'IWI', model: 'Tavor SAR', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'IWI', model: 'Galil ACE Gen II', caliber: '7.62x39mm', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Wilson Combat', model: 'EDC X9', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Wilson Combat', model: 'CQB Elite', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Wilson Combat', model: 'SFX9', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Les Baer', model: 'Premier II', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Les Baer', model: 'Monolith', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Ed Brown', model: 'Special Forces', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Ed Brown', model: 'Executive Target', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Nighthawk Custom', model: 'GRP', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Nighthawk Custom', model: 'Sand Hawk', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Rock Island Armory', model: '1911 A1 FS', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Rock Island Armory', model: 'STK100', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Kel-Tec', model: 'P17', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Kel-Tec', model: 'CP33', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Kel-Tec', model: 'SUB2000 Gen3', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Kel-Tec', model: 'KSG', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Henry Repeating Arms', model: 'Big Boy Brass', caliber: '.357 Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Henry Repeating Arms', model: 'Golden Boy', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Henry Repeating Arms', model: 'Side Gate Lever Action', caliber: '.30-30 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Marlin', model: '1895 SBL', caliber: '.45-70 Govt', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Marlin', model: '336 Classic', caliber: '.30-30 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Marlin', model: '1894 Classic', caliber: '.44 Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Weatherby', model: 'Mark V Accumark', caliber: '.300 Wby Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Weatherby', model: 'Vanguard Synthetic', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Howa', model: '1500 APC Chassis', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Howa', model: '1500 Hogue', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Stoeger', model: 'M3K 3-Gun', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Stoeger', model: 'STR-9 Combat', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Franchi', model: 'Affinity 3 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Franchi', model: 'Horizon Elite Strata', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Uberti', model: '1873 Cattleman II', caliber: '.45 Colt', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Gelb', notes: 'Perkussionsrevolver oder Single Action Army Replika.' } },
  { manufacturer: 'Uberti', model: '1873 Trapper', caliber: '.357 Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Pietta', model: '1873 Single Action', caliber: '.45 Colt', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Bond Arms', model: 'Roughneck', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 2 } },
  { manufacturer: 'Bond Arms', model: 'Snake Slayer', caliber: '.45 Colt / .410', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 2 } },
  
  { manufacturer: 'North American Arms', model: 'Mini-Revolver', caliber: '.22lr', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'North American Arms', model: 'Pug', caliber: '.22 Mag', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  
  { manufacturer: 'Charter Arms', model: 'The Bulldog', caliber: '.44 Special', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },
  { manufacturer: 'Charter Arms', model: 'Undercover', caliber: '.38 Special', type: 'Kurzwaffe', category: 'Revolver', legalInfo: { wbk: 'Grün' } },

  { manufacturer: 'Walther', model: 'P99 AS', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'PPK/S', caliber: '.380 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Walther', model: 'PPQ M2', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Heckler & Koch', model: 'P7 M13', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Heckler & Koch', model: 'P30 SK', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Heckler & Koch', model: 'HK45 Tactical', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Glock', model: 'Glock 17L Gen5', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 24', caliber: '.40 S&W', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Glock', model: 'Glock 40 Gen5 MOS', caliber: '10mm Auto', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'CZ', model: '75 Tactical Sport Orange', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: 'P-07 OR', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'CZ', model: '457 MTR', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'CZ', model: '600 Range', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Anschütz', model: '1710 HB', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Anschütz', model: '1712 Silhouette', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Feinwerkbau', model: 'Model 800 Evolution', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Feinwerkbau', model: 'Model 2800 Alu', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Steyr Sport', model: 'Challenge E', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Steyr Sport', model: 'LP 2', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  
  { manufacturer: 'Pardini', model: 'SP Rapid Fire', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Pardini', model: 'GPR1 Top', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Morini', model: 'CM 162EI', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  { manufacturer: 'Morini', model: 'CM 200EI', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  { manufacturer: 'Morini', model: 'CM 84E', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  
  { manufacturer: 'Matchguns', model: 'MG2', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Matchguns', model: 'MGH1', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  
  { manufacturer: 'Tesro', model: 'TS22-3', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Tesro', model: 'PA10-2', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  
  { manufacturer: 'Benelli', model: 'Kite', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  { manufacturer: 'Benelli', model: 'MP 90 S World Cup', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  
  { manufacturer: 'Hämmerli', model: 'x-esse Sport', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Hämmerli', model: 'AP20', caliber: '4.5mm Diabolo', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 1 } },
  { manufacturer: 'Hämmerli', model: 'AR20', caliber: '4.5mm Diabolo', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Laugo Arms', model: 'Alien Performance', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Laugo Arms', model: 'Alien Creator', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'FK Brno', model: '7.5 FK Field Pistol', caliber: '7.5 FK', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'FK Brno', model: 'PSD', caliber: '7.5 FK / 10mm / 9mm', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Grand Power', model: 'X-Calibur Match', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Grand Power', model: 'K100 MK12', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Arex Defense', model: 'Rex Zero 1 Tactical', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Arex Defense', model: 'Rex Alpha', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Accuracy International', model: 'AXMC', caliber: '.338 Lapua Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Accuracy International', model: 'AT-X', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Accuracy International', model: 'AXSR', caliber: '.300 Norma Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Barrett', model: 'MRAD SMR', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Barrett', model: 'M82A1', caliber: '.50 BMG', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Cadex Defence', model: 'CDX-30 Guardian', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Cadex Defence', model: 'CDX-MC Kraken', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Desert Tech', model: 'SRS-A2', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Desert Tech', model: 'HTI', caliber: '.50 BMG', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Victrix Armaments', model: 'Scorpio TGT', caliber: '.338 Lapua Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Victrix Armaments', model: 'Venus V', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Unique Alpine', model: 'TPG-3 A4', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Unique Alpine', model: 'UPG-1', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Voere', model: 'X3', caliber: '.338 Lapua Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Voere', model: 'LBW-M2', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Merkel', model: 'Helix Speedster', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Merkel', model: 'K5 Extreme', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Strasser', model: 'RS 14 Evolution', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Heym', model: 'SR 30 Ranger', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Heym', model: 'SR 21 Precision', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Krieghoff', model: 'K-80 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Krieghoff', model: 'Semprio', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Perazzi', model: 'MX8 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Perazzi', model: 'High Tech', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Zoli', model: 'Z-Sport', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Caesar Guerini', model: 'Invictus I Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Caesar Guerini', model: 'Summit Ascent', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Fabarm', model: 'Elos N2 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Fabarm', model: 'STF/12 Compact', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Akkar', model: 'Churchill 812 Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Hatsan', model: 'Escort Dynamic', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'ATA Arms', model: 'SP Sporting', caliber: '12ga', type: 'Langwaffe', category: 'Flinte', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'ATA Arms', model: 'ALR Long Range', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
 
  { manufacturer: 'Smith & Wesson', model: 'Model 52-2', caliber: '.38 Special WC', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Colt', model: 'Gold Cup National Match', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'Colt', model: 'Special Combat Government', caliber: '.45 ACP', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'SIG', model: 'P210-6', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  { manufacturer: 'SIG', model: 'P210-5 Target', caliber: '9mm Luger', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 20 } },
  
  { manufacturer: 'Walther', model: 'GSP Expert', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Walther', model: 'OSP', caliber: '.22 short', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  
  { manufacturer: 'Hämmerli', model: '208s', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Hämmerli', model: '215', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Hämmerli', model: '280', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'Hämmerli', model: '150 Free Pistol', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Gelb', notes: 'Einzellader-Pistole.' } },
  { manufacturer: 'Hämmerli', model: '160 Special', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Gelb', notes: 'Einzellader-Pistole.' } },
  
  { manufacturer: 'FAS', model: '602', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  { manufacturer: 'FAS', model: '607', caliber: '.22lr', type: 'Kurzwaffe', category: 'Pistole', legalInfo: { wbk: 'Grün', magLimit: 5 } },
  
  { manufacturer: 'Sako', model: 'TRG 42 A1', caliber: '.338 Lapua Mag', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Sako', model: '90 Quest', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Sako', model: '90 Peak', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Blaser', model: 'R8 Professional', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Blaser', model: 'K95 Ultimate Carbon', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Mauser', model: 'M12 Max', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Mauser', model: 'M98 Magnum', caliber: '.375 H&H', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Sauer', model: 'S101 Highland XTC', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Sauer', model: 'S505', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Steyr Arms', model: 'Monobloc', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Steyr Arms', model: 'CL II', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Daniel Defense', model: 'DDM4 V7 Pro', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Daniel Defense', model: 'DDM4 V9', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'JP Enterprises', model: 'JP-15', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'JP Enterprises', model: 'LRP-07', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'JP Enterprises', model: 'GMR-15', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Wilson Combat', model: 'Protector Series', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Wilson Combat', model: 'Urban Super Sniper', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Christensen Arms', model: 'MPR', caliber: '6.5 Creedmoor', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Christensen Arms', model: 'Mesa', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Bergara', model: 'B14 Wilderness HMR', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  { manufacturer: 'Bergara', model: 'B14 Wilderness Terrain', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb' } },
  
  { manufacturer: 'Ruger', model: 'PC Carbine Chassis', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Ruger', model: 'SFAR', caliber: '.308 Win', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Ruger', model: 'LC Carbine', caliber: '5.7x28mm', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  
  { manufacturer: 'Smith & Wesson', model: 'M&P15 Sport II', caliber: '.223 Rem', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Smith & Wesson', model: 'M&P15-22 Sport', caliber: '.22lr', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Gelb', notes: 'Selbstladebüchse .22lr auf Gelb möglich.' } },
  { manufacturer: 'Smith & Wesson', model: 'Response', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
  { manufacturer: 'Smith & Wesson', model: 'FPC', caliber: '9mm Luger', type: 'Langwaffe', category: 'Büchse', legalInfo: { wbk: 'Grün', magLimit: 10 } },
];

export interface CaliberInfo {
  id: string;
  name: string;
  type: 'Kurzwaffe' | 'Langwaffe' | 'Beides';
  description: string;
  typicalUsage: string;
  bulletDiameter: string;
  velocityRange?: string;
}

export const CALIBER_DATA: CaliberInfo[] = [
  {
    id: 'cal-22lr',
    name: '.22 long rifle (.22 lr)',
    type: 'Beides',
    description: 'Das weltweit am häufigsten verwendete Randfeuerkaliber. Es zeichnet sich durch extrem geringen Rückstoß, niedrige Kosten und hohe Präzision auf kurze Distanzen aus (50m Gewehr, Pistole, Ordonnanz).',
    typicalUsage: 'Olympische Disziplinen, Nachwuchstraining, Fallscheibe, Biathlon.',
    bulletDiameter: '5,6 mm',
    velocityRange: '300 - 400 m/s'
  },
  {
    id: 'cal-9mm',
    name: '9 mm Luger (9×19 mm Parabellum)',
    type: 'Kurzwaffe',
    description: 'Das Standardkaliber für Behörden und Militär weltweit. Im Sportbereich ist es das dominierende Kaliber für Pistolen aufgrund der guten Verfügbarkeit und moderaten Rückstoßes.',
    typicalUsage: 'Dienstpistole, Mehrdistanz, IPSC, Speed.',
    bulletDiameter: '9,02 mm',
    velocityRange: '350 - 400 m/s'
  },
  {
    id: 'cal-45acp',
    name: '.45 ACP',
    type: 'Kurzwaffe',
    description: 'Ein klassisches amerikanisches Kaliber, bekannt für seine schwere, langsame Kugel. Es bietet einen schiebenden statt schlagenden Rückstoß.',
    typicalUsage: '1911er Disziplinen, Dienstpistole, Präzision.',
    bulletDiameter: '11,43 mm',
    velocityRange: '250 - 300 m/s'
  },
  {
    id: 'cal-357mag',
    name: '.357 Magnum',
    type: 'Kurzwaffe',
    description: 'Ein leistungsstarkes Revolverkaliber mit hoher Durchschlagskraft. Es kann auch aus Waffen im Kaliber .38 Special verschossen werden (aber nicht umgekehrt).',
    typicalUsage: 'Revolver-Disziplinen, Zentralfeuer, Jagdschutz.',
    bulletDiameter: '9,1 mm',
    velocityRange: '380 - 450 m/s'
  },
  {
    id: 'cal-38spec',
    name: '.38 Special',
    type: 'Kurzwaffe',
    description: 'Ein klassisches Revolverkaliber, das oft für Training und Präzisionsdisziplinen genutzt wird, da es deutlich rückstoßärmer als die .357 Magnum ist.',
    typicalUsage: 'Präzisionsrevolver, Training, Zentralfeuer.',
    bulletDiameter: '9,1 mm',
    velocityRange: '230 - 300 m/s'
  },
  {
    id: 'cal-308win',
    name: '.308 Winchester (7,62 × 51 mm NATO)',
    type: 'Langwaffe',
    description: 'Eines der vielseitigsten Gewehrkaliber überhaupt. Es ist der Standard für Präzisionsgewehre auf mittlere Distanzen und weltweit verbreitet.',
    typicalUsage: 'Long Range, Scharfschützengewehre, Jagd, 300m Präzision.',
    bulletDiameter: '7,82 mm',
    velocityRange: '750 - 850 m/s'
  },
  {
    id: 'cal-223rem',
    name: '5,56 × 45 mm NATO / .223 Remington',
    type: 'Langwaffe',
    description: 'Das Standardkaliber für moderne Sportgewehre (AR-15 Plattform). Es bietet eine sehr flache Flugbahn und hohe Präzision bis 300 Meter.',
    typicalUsage: 'Zielfernrohrgewehr, Präzision 100m/300m, Feldstutzer.',
    bulletDiameter: '5,7 mm',
    velocityRange: '850 - 950 m/s'
  },
  {
    id: 'cal-65cm',
    name: '6,5 Creedmoor',
    type: 'Langwaffe',
    description: 'Ein modernes Hochleistungskaliber für weite Distanzen. Es zeichnet sich durch eine extrem flache Flugbahn und hohe Windresistenz aus.',
    typicalUsage: 'Long Range, PRS (Precision Rifle Series), Jagd.',
    bulletDiameter: '6,7 mm',
    velocityRange: '800 - 900 m/s'
  },
  {
    id: 'cal-12ga',
    name: 'Kaliber 12 (Schrot / Flinte)',
    type: 'Langwaffe',
    description: 'Das gängigste Flintenkaliber weltweit. Es wird meist mit Schrot oder Flintenlaufgeschossen (Slugs) verwendet.',
    typicalUsage: 'Fallscheibe Flinte, Trap, Skeet, Wurfscheiben.',
    bulletDiameter: '18,5 mm',
    velocityRange: '350 - 450 m/s'
  },
  {
    id: 'cal-6mmbr',
    name: '6 mm BR / 6 mm Dasher / 6 mm GT',
    type: 'Langwaffe',
    description: 'Spezialisierte Hochpräzisionskaliber, die vor allem im Benchrest-Schießen und bei PRS-Wettkämpfen für maximale Genauigkeit eingesetzt werden.',
    typicalUsage: 'Benchrest, PRS, Long Range Präzision.',
    bulletDiameter: '6,17 mm',
    velocityRange: '850 - 950 m/s'
  },
  {
    id: 'cal-300winmag',
    name: '.300 Winchester Magnum',
    type: 'Langwaffe',
    description: 'Ein sehr leistungsstarkes Weitschusskaliber mit hoher Energieabgabe. Ideal für Distanzen deutlich über 300 Meter.',
    typicalUsage: 'Long Range, Jagd auf schweres Wild, Scharfschützengewehre.',
    bulletDiameter: '7,82 mm',
    velocityRange: '880 - 950 m/s'
  },
  {
    id: 'cal-3006',
    name: '.30-06 Springfield',
    type: 'Langwaffe',
    description: 'Ein legendäres amerikanisches Ordonnanzkaliber, das heute vor allem in der Jagd und in Traditionsdisziplinen verwendet wird.',
    typicalUsage: 'Ordonnanzgewehr, Jagd, 100m/300m Präzision.',
    bulletDiameter: '7,82 mm',
    velocityRange: '800 - 900 m/s'
  },
  {
    id: 'cal-8x57is',
    name: '8 × 57 IS',
    type: 'Langwaffe',
    description: 'Das klassische deutsche Ordonnanzkaliber (z.B. Mauser K98k). Es bietet eine hohe Durchschlagskraft und ist ein Standard in Traditionsdisziplinen.',
    typicalUsage: 'Ordonnanzgewehr, Jagd.',
    bulletDiameter: '8,2 mm',
    velocityRange: '750 - 850 m/s'
  },
  {
    id: 'cal-32sw',
    name: '.32 S&W Long / .32 ACP',
    type: 'Kurzwaffe',
    description: 'Präzisionskaliber für Sportpistolen, die vor allem in der Disziplin Zentralfeuerpistole eingesetzt werden. Sehr geringer Rückstoß bei hoher Eigenpräzision.',
    typicalUsage: 'Zentralfeuerpistole, Sportpistole.',
    bulletDiameter: '7,9 mm',
    velocityRange: '200 - 250 m/s'
  }
];

export interface SubDiscipline {
  name: string;
  description: string;
  distance: string;
  target: string;
}

export interface Discipline {
  id: string;
  name: string;
  type: 'Kurzwaffe' | 'Langwaffe';
  allowedModels: string[];
  calibers: string[];
  rules: string;
  association: 'DSB' | 'BDMP' | 'BDS';
  subDisciplines?: SubDiscipline[];
  longDescription?: string;
  equipmentDetails?: string;
}

export const SHOOTING_DATA: Discipline[] = [
  // DSB Kurzwaffe
  {
    id: 'dsb-kw-1',
    name: 'Sportpistole',
    type: 'Kurzwaffe',
    allowedModels: ['Walther', 'SIG', 'Pistole', 'Standard-Sportwaffen'],
    calibers: ['.22lr'],
    rules: 'Statisches Präzisionsschießen, max. Lauflänge 153mm, Abzug min. 1000g.',
    association: 'DSB',
    longDescription: 'Die Sportpistole ist eine klassische olympische Disziplin, die Präzision und Schnelligkeit kombiniert. Geschossen wird einhändig mit Kleinkaliberwaffen auf eine Distanz von 25 Metern. Der Wettkampf gliedert sich in einen Präzisions- und einen Duellteil, wobei beim Duell die Scheibe nur kurzzeitig sichtbar ist. Diese Disziplin erfordert hohe Konzentration und eine saubere Abzugstechnik.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Beliebig (meist mechanisch). Visierung: Offen (Kimme/Korn). Griff: Sportgriff mit Handkantenauflage erlaubt.',
    subDisciplines: [
      { name: 'Präzision', description: '30 Schuss in 6 Serien à 5 Schuss in je 5 Minuten.', distance: '25m', target: 'Präzisionsscheibe' },
      { name: 'Duell', description: '30 Schuss in 6 Serien à 5 Schuss. Scheibe dreht für 3 Sek. weg und für 7 Sek. zu.', distance: '25m', target: 'Duellscheibe' }
    ]
  },
  {
    id: 'dsb-kw-2',
    name: 'Zentralfeuerpistole',
    type: 'Kurzwaffe',
    allowedModels: ['Pistole', 'Revolver', 'Standard-Sportwaffen'],
    calibers: ['.30', '.32 S&W long', '.38 WC'],
    rules: 'Statisches Präzisionsschießen, Abzug min. 1000g.',
    association: 'DSB',
    longDescription: 'Die Zentralfeuerpistole ist das Großkaliber-Pendant zur Sportpistole. Der Ablauf ist identisch, jedoch werden hier Kaliber zwischen 7,62mm und 9,65mm verwendet. Die Disziplin fordert den Schützen durch den stärkeren Rückstoß zusätzlich heraus. Sie ist besonders bei Schützen beliebt, die den Übergang vom Kleinkaliber zum Großkaliber suchen.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Mechanisch. Visierung: Offen. Keine Kompensatoren oder Mündungsbremsen erlaubt.',
    subDisciplines: [
      { name: 'Präzision', description: '30 Schuss Präzision, analog Sportpistole.', distance: '25m', target: 'Präzisionsscheibe' },
      { name: 'Duell', description: '30 Schuss Duell, analog Sportpistole.', distance: '25m', target: 'Duellscheibe' }
    ]
  },
  {
    id: 'dsb-kw-3',
    name: 'Freie Pistole',
    type: 'Kurzwaffe',
    allowedModels: ['Einzellader-Sportpistolen', 'Pistole'],
    calibers: ['.22lr'],
    rules: '50m Distanz, extrem präzise, kein Mindestabzugsgewicht.',
    association: 'DSB',
    longDescription: 'Die Freie Pistole gilt als die "Königsdisziplin" des Pistolenschießens auf 50 Meter. Es gibt fast keine technischen Einschränkungen für die Waffe, was extrem feine Abzugsgewichte ermöglicht. Der Schütze muss auf die große Distanz eine perfekte Körperbeherrschung und Atemtechnik beweisen. Jeder kleinste Fehler wirkt sich auf 50 Meter massiv auf das Trefferbild aus.',
    equipmentDetails: 'Abzugsgewicht: Frei wählbar (oft nur wenige Gramm). Abzug: Meist elektronisch oder extrem feiner Stecher. Visierung: Offen, sehr lange Visierlinie.',
    subDisciplines: [
      { name: 'Wettkampf', description: '60 Schuss in 105 Minuten inkl. Probeschüssen.', distance: '50m', target: '50m Scheibe' }
    ]
  },
  {
    id: 'dsb-kw-4',
    name: 'Schnellfeuerpistole',
    type: 'Kurzwaffe',
    allowedModels: ['Olympische Schnellfeuerpistolen', 'Pistole'],
    calibers: ['.22lr'],
    rules: 'Kurze Zeitintervalle, 25m.',
    association: 'DSB',
    longDescription: 'Bei der Schnellfeuerpistole müssen fünf nebeneinanderstehende Scheiben in extrem kurzer Zeit beschossen werden. Der Schütze gibt pro Scheibe einen Schuss ab, wobei die Zeitintervalle bis auf 4 Sekunden für 5 Schuss sinken. Dies erfordert eine perfekte Koordination von Armbewegung und Schussabgabe. Es ist eine der dynamischsten und zuschauerfreundlichsten Disziplinen im Schießsport.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Mechanisch. Visierung: Offen. Spezielle Griffe zur Rückstoßminderung sind üblich.',
    subDisciplines: [
      { name: '8-Sekunden-Serie', description: '2 Serien à 5 Schuss in je 8 Sekunden.', distance: '25m', target: '5er Schnellfeueranlage' },
      { name: '6-Sekunden-Serie', description: '2 Serien à 5 Schuss in je 6 Sekunden.', distance: '25m', target: '5er Schnellfeueranlage' },
      { name: '4-Sekunden-Serie', description: '2 Serien à 5 Schuss in je 4 Sekunden.', distance: '25m', target: '5er Schnellfeueranlage' }
    ]
  },
  // DSB Langwaffe
  {
    id: 'dsb-lw-1',
    name: 'Kleinkalibergewehr',
    type: 'Langwaffe',
    allowedModels: ['Anschütz', 'Walther', 'Büchse', 'Gewehr'],
    calibers: ['.22lr'],
    rules: '50m/100m, liegend/stehend, Riemen erlaubt.',
    association: 'DSB',
    longDescription: 'Das Kleinkalibergewehr-Schießen ist eine technisch hochgerüstete Disziplin mit Fokus auf absolute Präzision. Die Schützen tragen spezielle Schießkleidung, die den Körper stabilisiert und den Puls dämpft. Je nach Unterdisziplin wird in verschiedenen Stellungen (kniend, liegend, stehend) geschossen. Die Waffen verfügen über Diopter-Visierungen und hochpräzise Matchläufe.',
    equipmentDetails: 'Abzugsgewicht: Frei (meist sehr gering). Abzug: Match-Abzug. Visierung: Diopter und Ringkorn. Schießjacke und -hose sind für den Wettkampf essentiell.',
    subDisciplines: [
      { name: 'KK 3x20', description: 'Dreistellungskampf: Kniend, Liegend, Stehend.', distance: '50m', target: 'KK-Scheibe' },
      { name: 'KK Liegendkampf', description: '60 Schuss nur liegend.', distance: '50m', target: 'KK-Scheibe' },
      { name: 'KK 100m', description: '30 Schuss stehend.', distance: '100m', target: '100m Scheibe' }
    ]
  },
  {
    id: 'dsb-lw-2',
    name: 'Freigewehr / Standardgewehr',
    type: 'Langwaffe',
    allowedModels: ['Präzisionsgewehre', 'Büchse', 'Gewehr'],
    calibers: ['bis 8mm'],
    rules: '300m, keine Automaten in GK.',
    association: 'DSB',
    longDescription: 'Das Schießen mit dem Freigewehr auf 300 Meter ist die Langstrecken-Disziplin des DSB. Hier kommen leistungsstarke Zentralfeuerpatronen zum Einsatz, die auch auf große Distanz windstabil sind. Der Schütze muss äußere Einflüsse wie Wind und Mirage (Hitzeflimmern) in seine Haltepunkt-Korrektur einbeziehen. Es ist eine körperlich und geistig fordernde Disziplin mit hoher Materialbeanspruchung.',
    equipmentDetails: 'Abzugsgewicht: min. 1500g (Standardgewehr) oder Frei (Freigewehr). Abzug: Match-Abzug. Visierung: Diopter. Mündungsbremsen sind meist untersagt.',
    subDisciplines: [
      { name: '300m Dreistellung', description: 'Freigewehr, 3x40 oder 3x20 Schuss.', distance: '300m', target: '300m Scheibe' },
      { name: '300m Liegend', description: '60 Schuss liegend.', distance: '300m', target: '300m Scheibe' }
    ]
  },

  // BDMP Kurzwaffe
  {
    id: 'bdmp-kw-1',
    name: 'Dienstpistole 1-3 (DP)',
    type: 'Kurzwaffe',
    allowedModels: ['Glock', 'SIG Sauer', '1911', 'Walther', 'CZ', 'Heckler & Koch', 'Beretta', 'Pistole'],
    calibers: ['9mm Luger', '.40 S&W', '.45 ACP'],
    rules: '25m/50m, Präzision/Dynamik, Ein-/beidhändig, Magazin max. 10.',
    association: 'BDMP',
    longDescription: 'Die Dienstpistolen-Disziplinen des BDMP orientieren sich an der praktischen Verwendung von Behördenwaffen. Im Gegensatz zu reinen Sportwaffen müssen die Pistolen hier einen gewissen "Dienstcharakter" bewahren. Der Wettkampf umfasst verschiedene Distanzen und Zeitvorgaben, die sowohl Präzision als auch Schnelligkeit fordern. Es wird oft beidhändig geschossen, was der modernen Schießausbildung entspricht.',
    equipmentDetails: 'Abzugsgewicht: min. 1360g (DP1/2) oder 1100g (DP3). Abzug: Seriennah, keine extremen Matchabzüge. Visierung: Offen, verstellbar erlaubt.',
    subDisciplines: [
      { name: 'DP 1', description: 'Dienstpistole 1: 25m, statisch/zeitbegrenzt.', distance: '25m', target: 'BDMP Scheibe' },
      { name: 'DP 2', description: 'Dienstpistole 2: Mehrdistanz-Elemente.', distance: '10-25m', target: 'BDMP Scheibe' },
      { name: 'DP 3', description: 'Dienstpistole 3: Fokus auf Präzision auf 50m.', distance: '50m', target: 'BDMP Scheibe' }
    ]
  },
  {
    id: 'bdmp-kw-2',
    name: 'Police Pistol 1-4 (PP)',
    type: 'Kurzwaffe',
    allowedModels: ['Glock', 'Revolver', 'Pistole', 'Carry Gun', 'Pocket Gun'],
    calibers: ['9mm Luger', '.357 Mag', '.44 Mag'],
    rules: 'Inkl. Holster-Ziehen, dynamische Zeitintervalle.',
    association: 'BDMP',
    longDescription: 'Police Pistol ist eine sehr dynamische Disziplin, bei der aus dem Holster gezogen wird. Die Schützen müssen in kurzen Zeitfenstern mehrere Schüsse abgeben, oft unterbrochen durch Nachladevorgänge. Dies schult den sicheren Umgang mit der Waffe unter Zeitdruck und die Handhabungssicherheit. Es gibt verschiedene Klassen für Standardwaffen bis hin zu kompakten Taschenpistolen.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Beliebig, muss sicher sein. Visierung: Offen. Holster: Muss die Waffe sicher halten und den Abzug verdecken.',
    subDisciplines: [
      { name: 'PP 1', description: 'Standard Police Pistol.', distance: '25m', target: 'PP1 Scheibe' },
      { name: 'PP 2', description: 'Police Pistol mit Zeitdruck.', distance: '25m', target: 'PP1 Scheibe' },
      { name: 'PP 3/4', description: 'Pocket Gun / Carry Gun Varianten.', distance: '15-25m', target: 'PP1 Scheibe' }
    ]
  },
  {
    id: 'bdmp-kw-3',
    name: 'Super Magnum (SM)',
    type: 'Kurzwaffe',
    allowedModels: ['Revolver', 'Magnum'],
    calibers: ['.357 Mag', '.44 Mag', 'bis .500 S&W'],
    rules: 'Starke Kaliber, Fokus auf Rückstoßkontrolle.',
    association: 'BDMP',
    longDescription: 'Super Magnum ist die Disziplin für Liebhaber großer Kaliber und starker Ladungen. Hier kommen Revolver zum Einsatz, die eine enorme Energie freisetzen, was eine kräftige Statur und gute Grifftechnik erfordert. Der Fokus liegt darauf, trotz des massiven Rückstoßes präzise Trefferbilder zu erzielen. Es ist eine beeindruckende Disziplin, die sowohl Schützen als auch Material an die Grenzen bringt.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g (Single Action). Abzug: Revolver-Abzug. Visierung: Offen. Kompensatoren sind in der Open Class erlaubt.',
    subDisciplines: [
      { name: 'SM 1', description: 'Standard Magnum Revolver.', distance: '25m', target: 'BDMP Scheibe' },
      { name: 'SM 2', description: 'Open Class Magnum.', distance: '25m', target: 'BDMP Scheibe' }
    ]
  },
  {
    id: 'bdmp-kw-4',
    name: 'BDMP 1500 (PPC)',
    type: 'Kurzwaffe',
    allowedModels: ['Revolver', 'Pistole'],
    calibers: ['9mm Luger', '.38 Spl'],
    rules: '1500 Schuss Programm, verschiedene Distanzen und Positionen.',
    association: 'BDMP',
    longDescription: 'Das 1500er Programm (PPC) ist ein internationaler Standard für Dienstwaffenschützen. Es umfasst Schießen auf Distanzen von 7 bis 50 Yards in verschiedenen Positionen wie stehend, kniend und sitzend. Der Schütze muss auch Barrikaden als Stütze verwenden, was den Wettkampf sehr abwechslungsreich macht. Es ist ein Langstrecken-Wettbewerb, der Ausdauer und konstante Leistung über viele Serien fordert.',
    equipmentDetails: 'Abzugsgewicht: min. 1360g (Pistole) oder 1100g (Revolver). Abzug: Sicherer Dienstabzug. Visierung: Offen, oft mit speziellen PPC-Visierungen.',
    subDisciplines: [
      { name: 'Revolver 1500', description: '60 Schuss Match.', distance: '7-50 Yards', target: 'B27 Scheibe' },
      { name: 'Pistol 1500', description: '60 Schuss Match.', distance: '7-50 Yards', target: 'B27 Scheibe' },
      { name: 'Distinguished', description: 'Stock Service Varianten.', distance: '25-50 Yards', target: 'B27 Scheibe' }
    ]
  },
  // BDMP Langwaffe
  {
    id: 'bdmp-lw-1',
    name: 'Dienstgewehr (DG)',
    type: 'Langwaffe',
    allowedModels: ['M1 Carbine', 'K98', 'Büchse', 'Gewehr'],
    calibers: ['.30 Carbine', 'bis 8mm'],
    rules: 'Originalzustand, teilweise mit Riemen.',
    association: 'BDMP',
    longDescription: 'In der Dienstgewehr-Disziplin werden historische und moderne Militärgewehre in ihrem Originalzustand geschossen. Dies bewahrt die Tradition und fordert den Schützen heraus, mit den oft einfachen Visierungen der damaligen Zeit gute Ergebnisse zu erzielen. Es gibt Klassen für Repetierer und Selbstlader, wobei die Authentizität der Waffe im Vordergrund steht. Es ist eine sehr beliebte Disziplin für Sammler und Geschichtsinteressierte.',
    equipmentDetails: 'Abzugsgewicht: min. 1500g (meistens). Abzug: Original-Militärabzug. Visierung: Original (Kimme/Korn oder Lochvisierung). Keine modernen Optiken erlaubt.',
    subDisciplines: [
      { name: 'DG 1', description: 'Repetiergewehr, offene Visierung.', distance: '100m', target: 'DG Scheibe' },
      { name: 'DG 2', description: 'Selbstladegewehr, offene Visierung.', distance: '100m', target: 'DG Scheibe' },
      { name: 'DG 3', description: 'Zielfernrohr-Dienstgewehr.', distance: '100m', target: 'DG Scheibe' }
    ]
  },
  {
    id: 'bdmp-lw-2',
    name: 'Zielfernrohrgewehr (ZG)',
    type: 'Langwaffe',
    allowedModels: ['Remington', 'AR-15', 'Präzisionsgewehre', 'Büchse', 'Gewehr'],
    calibers: ['bis 8mm'],
    rules: 'Optik bis 12x, verschiedene Klassen (ZG1-6).',
    association: 'BDMP',
    longDescription: 'Die ZG-Disziplinen sind für das Präzisionsschießen mit optischen Visierungen ausgelegt. Hier kommen moderne Scharfschützengewehre und präzise Selbstlader zum Einsatz, die auf 100 oder 300 Meter geschossen werden. Die Schützen nutzen Zweibeine oder Sandsäcke zur Stabilisierung, um extrem enge Streukreise zu erreichen. Es ist eine technische Disziplin, bei der die Abstimmung von Waffe, Optik und Munition entscheidend ist.',
    equipmentDetails: 'Abzugsgewicht: min. 1500g (ZG1) oder 1000g (ZG2/4). Abzug: Match-Abzug erlaubt. Visierung: Zielfernrohr (Vergrößerung oft auf 12x limitiert).',
    subDisciplines: [
      { name: 'ZG 1', description: 'Standard-Zielfernrohrgewehr.', distance: '100m', target: 'ZG Scheibe' },
      { name: 'ZG 2', description: 'Präzisionsgewehr, schwere Klasse.', distance: '100m', target: 'ZG Scheibe' },
      { name: 'ZG 3', description: 'ZG auf 300m Distanz.', distance: '300m', target: 'ZG Scheibe' },
      { name: 'ZG 4', description: 'Halbautomatische Zielfernrohrgewehre.', distance: '100m', target: 'ZG Scheibe' }
    ]
  },

  // BDS Kurzwaffe
  {
    id: 'bds-kw-1',
    name: '25m-Schießen (Präzision/Kombi)',
    type: 'Kurzwaffe',
    allowedModels: ['Pistole', 'Revolver'],
    calibers: ['9mm Luger', '.357 Mag', '.44 Mag', '.22lr'],
    rules: 'Klassische Präzision und Zeitserie, Abzug min. 1000g.',
    association: 'BDS',
    longDescription: 'Das 25m-Präzisionsschießen im BDS ist die Basisdisziplin für Kurzwaffenschützen. Der Wettkampf besteht aus einer Präzisionsserie und einer Zeitserie, was eine gute Balance zwischen Ruhe und kontrollierter Geschwindigkeit erfordert. Es gibt eine Vielzahl von Geräteklassen, die fast jede gängige Kurzwaffe abdecken. Die "Kombi"-Variante fügt zusätzlich ein Intervallschießen hinzu, was den Schwierigkeitsgrad erhöht.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Beliebig, sicher. Visierung: Offen. Magazinbeschränkungen je nach Klasse beachten.',
    subDisciplines: [
      { name: 'Kennzahl 1101', description: 'Dienst-Sportpistole.', distance: '25m', target: 'BDS Scheibe' },
      { name: 'Kennzahl 1111', description: 'Freie Klasse Pistole .32 oder größer.', distance: '25m', target: 'BDS Scheibe' },
      { name: 'Kombi', description: 'Präzision + Intervallschießen.', distance: '25m', target: 'BDS Scheibe' }
    ]
  },
  {
    id: 'bds-kw-2',
    name: 'Mehrdistanz',
    type: 'Kurzwaffe',
    allowedModels: ['Pistole', 'Revolver'],
    calibers: ['9mm Luger', '.45 ACP', '.357 Mag'],
    rules: '10-50m, verschiedene Positionen, Zeitdruck.',
    association: 'BDS',
    longDescription: 'Mehrdistanz ist eine dynamische Disziplin, bei der der Schütze die Entfernung zum Ziel während des Wettkampfs wechselt. Es wird auf Distanzen zwischen 10 und 25 (oder 50) Metern geschossen, oft in verschiedenen Körperhaltungen wie stehend oder kniend. Der Zeitdruck ist hoch, was schnelles Erfassen der Ziele und sichere Handhabung unter Stress fordert. Es ist eine sehr praxisnahe und spannende Disziplin.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Sicherer Sportabzug. Visierung: Offen. Holster sind für den Transport, aber nicht für das Ziehen vorgeschrieben.',
    subDisciplines: [
      { name: 'MD 1201', description: 'Service-Pistole.', distance: '10-25m', target: 'Mehrdistanz-Scheibe' },
      { name: 'MD 1211', description: 'Standard-Revolver.', distance: '10-25m', target: 'Mehrdistanz-Scheibe' }
    ]
  },
  {
    id: 'bds-kw-3',
    name: 'Fallscheiben',
    type: 'Kurzwaffe',
    allowedModels: ['Revolver', 'Pistole'],
    calibers: ['9mm Luger', '.22lr', '.357 Mag'],
    rules: '5 Ziele so schnell wie möglich umwerfen.',
    association: 'BDS',
    longDescription: 'Fallscheibenschießen ist eine reine Zeitdisziplin auf Stahlziele. Fünf runde Stahlscheiben müssen so schnell wie möglich umgeworfen werden, wobei nur die Zeit zählt. Ein Fehlschuss kostet wertvolle Sekunden, da das Ziel stehen bleibt. Es ist eine der beliebtesten Disziplinen im BDS, da das unmittelbare Feedback der fallenden Scheiben für Schützen und Zuschauer sehr motivierend ist.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g (GK) oder Frei (KK). Abzug: Beliebig. Visierung: Offen oder Optik (je nach Klasse). Keine Stahlkernmunition erlaubt.',
    subDisciplines: [
      { name: 'FS 1301', description: 'Pistole Standardkaliber.', distance: '25m', target: 'Stahl-Fallscheiben' },
      { name: 'FS 1311', description: 'Revolver Standardkaliber.', distance: '25m', target: 'Stahl-Fallscheiben' }
    ]
  },
  {
    id: 'bds-kw-4',
    name: 'Speed',
    type: 'Kurzwaffe',
    allowedModels: ['Pistole', 'Revolver'],
    calibers: ['9mm Luger', '.22lr'],
    rules: 'Intervallschießen auf Zeit.',
    association: 'BDS',
    longDescription: 'Speed-Schießen ist eine Variante des Intervallschießens auf Papierscheiben. In mehreren Durchgängen müssen jeweils 5 Schuss in kürzester Zeit abgegeben werden. Die Treffer werden gewertet, aber die Zeit spielt eine entscheidende Rolle für das Gesamtergebnis. Dies schult die schnelle Schussfolge und das rasche Wiederaufnehmen des Visierbildes nach dem Rückstoß.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g. Abzug: Beliebig. Visierung: Offen oder Optik. Magazinkapazität muss für 5 Schuss ausreichen.',
    subDisciplines: [
      { name: 'Speed 1401', description: 'Pistole Standardkaliber.', distance: '25m', target: 'BDS Scheibe' },
      { name: 'Speed 1411', description: 'Revolver Standardkaliber.', distance: '25m', target: 'BDS Scheibe' }
    ]
  },
  // BDS Langwaffe
  {
    id: 'bds-lw-1',
    name: 'Präzision 50m/100m/300m',
    type: 'Langwaffe',
    allowedModels: ['AR-15', 'Büchse', 'Gewehr', 'Selbstlader'],
    calibers: ['.22lr', 'bis 8mm'],
    rules: 'Liegend/aufgelegt, Optik bis 12x.',
    association: 'BDS',
    longDescription: 'Die Präzisionsdisziplinen für Langwaffen im BDS decken ein breites Spektrum von Kleinkaliber bis hin zu schweren Weitschussgewehren ab. Geschossen wird meist liegend aufgelegt, was extrem präzise Treffer ermöglicht. Es gibt spezielle Klassen für Selbstladegewehr-Schützen, die oft mit AR-15 Plattformen antreten. Die Optiken ermöglichen eine genaue Zielansprache auch auf 300 Meter.',
    equipmentDetails: 'Abzugsgewicht: min. 1000g (meistens) oder 1500g (Dienstsport). Abzug: Match-Abzug erlaubt. Visierung: Zielfernrohr oder Diopter.',
    subDisciplines: [
      { name: '3101', description: 'Sportgewehr Selbstlader bis 6,4mm.', distance: '100m', target: 'BDS Scheibe' },
      { name: '3102', description: 'Sportgewehr Selbstlader über 6,4mm.', distance: '100m', target: 'BDS Scheibe' },
      { name: '3117', description: 'Zielfernrohrgewehr über 7mm.', distance: '100m/300m', target: 'BDS Scheibe' }
    ]
  },
  {
    id: 'bds-lw-2',
    name: 'Fallscheibe Flinte',
    type: 'Langwaffe',
    allowedModels: ['Flinte'],
    calibers: ['12ga'],
    rules: 'Stahlscheiben mit Schrot umwerfen.',
    association: 'BDS',
    longDescription: 'Das Fallscheibenschießen mit der Flinte ist eine extrem dynamische und laute Disziplin. Mit Schrotmunition müssen Stahlscheiben auf 15 Meter Entfernung so schnell wie möglich zu Fall gebracht werden. Die Schützen verwenden Repetier- oder Selbstladeflinten, wobei die Handhabungssicherheit beim schnellen Nachladen entscheidend ist. Es ist eine sehr actionreiche Disziplin, die viel Übung erfordert.',
    equipmentDetails: 'Abzugsgewicht: Frei. Abzug: Flintenabzug. Visierung: Perlkorn oder Leuchtpunktvisier. Nur Bleischrot in zulässigen Größen erlaubt.',
    subDisciplines: [
      { name: '4401', description: 'Repetierflinte Fallscheibe.', distance: '15m', target: 'Stahlplatten' },
      { name: '4402', description: 'Selbstladeflinte Fallscheibe.', distance: '15m', target: 'Stahlplatten' }
    ]
  }
];
