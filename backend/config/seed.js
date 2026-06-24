const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: "Deido RustShield-400 (Solvent-Based Anti-Rust Oil)",
    sku: "DD-RS-400",
    category: "Rust Preventive Oils",
    shortDescription: "Premium dewatering solvent-based anti-rust oil for medium-to-long term protection of steel components.",
    longDescription: "Deido RustShield-400 is a high-performance, solvent-dispersed corrosion preventive oil with exceptional dewatering characteristics. It rapidly displaces moisture from metal surfaces, leaving an ultra-thin, highly protective greasy film. Ideal for protection during transit, export shipping, and indoor storage of components, sheets, bearings, and machined parts.",
    features: [
      "Rapid moisture displacement (dewatering property)",
      "Ultra-thin protective film (does not interfere with precision measurements)",
      "Easily removable with mild alkaline cleaners or solvents",
      "Resistant to acid fume environments and fingerprint corrosion",
      "Up to 18 months of indoor protection"
    ],
    specifications: {
      viscosityAt40C: "4.2 cSt",
      flashPoint: "62°C",
      density: "0.81 g/cm³",
      rustProtectionPeriod: "12-18 Months (Indoor)",
      biodegradability: "45%"
    },
    image: "/images/products/rustshield-400.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: true
  },
  {
    name: "Deido AquaCor-10 (Water-Soluble Anti-Rust Fluid)",
    sku: "DD-AC-10",
    category: "Rust Preventive Oils",
    shortDescription: "Eco-friendly, water-dispersible synthetic rust preventive concentrate for inter-process storage.",
    longDescription: "Deido AquaCor-10 is a synthetic, chlorine-free, water-soluble corrosion inhibitor. It forms a translucent micro-emulsion when mixed with water. It is designed to provide excellent inter-process corrosion protection for iron, steel, and cast iron components after machining or washing. Being water-based, it eliminates fire hazards and improves working conditions in manufacturing plants.",
    features: [
      "Non-flammable water-based formulation for maximum workplace safety",
      "Forms a transparent, dry-to-touch protective film",
      "Highly economical - effective even at 5% to 15% dilutions",
      "Nitrite, phosphate, and secondary amine-free formulation",
      "Suitable for hydrostatic pressure testing fluids"
    ],
    specifications: {
      viscosityAt40C: "12.0 cSt (Concentrate)",
      flashPoint: "Non-flammable",
      density: "0.98 g/cm³",
      rustProtectionPeriod: "3 Months (Indoor Storage)",
      biodegradability: "70%"
    },
    image: "/images/products/aquacor-10.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: false
  },
  {
    name: "Deido EcoShield-Bio (Bio-based Biodegradable Rust Preventive)",
    sku: "DD-ES-BIO",
    category: "Rust Preventive Oils",
    shortDescription: "100% bio-derived, highly biodegradable anti-rust oil designed for ecological compliance and operator safety.",
    longDescription: "Deido EcoShield-Bio represents our state-of-the-art commitment to green technology. Formulated entirely from renewable, plant-based esters, it offers an eco-responsible alternative to petroleum-based rust preventives. It forms a resilient, self-healing protective barrier on steel parts and possesses high flash points for ultimate factory safety. Recommended for environment-sensitive projects and export shipments.",
    features: [
      "92% biodegradable within 28 days (OECD 301B test method)",
      "Zero VOCs (Volatile Organic Compounds) to safeguard operators and the atmosphere",
      "Extremely high flash point (>220°C) eliminating warehouse fire risks",
      "Formulated from renewable agricultural feedstock",
      "Excellent salt spray resistance and humidity cabinet performance"
    ],
    specifications: {
      viscosityAt40C: "22.0 cSt",
      flashPoint: "> 220°C",
      density: "0.91 g/cm³",
      rustProtectionPeriod: "12 Months (Indoor Protected)",
      biodegradability: "92%"
    },
    image: "/images/products/ecoshield-bio.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: true
  },
  {
    name: "Deido TurbineGuard-GE (Green Energy Wind Turbine Gearbox Oil)",
    sku: "DD-TG-GE",
    category: "Green Energy Lubricants",
    shortDescription: "Ultra-premium synthetic industrial gear oil engineered for offshore/onshore wind turbine gearboxes.",
    longDescription: "Deido TurbineGuard-GE is a supreme-performance synthetic gear lubricant designed specifically for the extreme loading, low-speed startup, and hostile moisture environments of wind turbine gearboxes. Providing outstanding micro-pitting resistance, wear protection, and foam control, it extends maintenance intervals and maximizes energy production in green energy facilities.",
    features: [
      "Exceptional resistance to micropitting (flange/gear protection)",
      "High viscosity index for reliable cold-start and high-temperature performance",
      "Rapid water separation prevents corrosion in high-humidity wind applications",
      "Extended drain intervals up to 5-7 years, lowering turbine operational costs",
      "Highly compatible with turbine seal elastomers and internal coatings"
    ],
    specifications: {
      viscosityAt40C: "320.0 cSt",
      flashPoint: "260°C",
      density: "0.86 g/cm³",
      rustProtectionPeriod: "Excellent (ASTM D665B Pass)",
      biodegradability: "60%"
    },
    image: "/images/products/turbineguard-ge.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: true
  },
  {
    name: "Deido SolarAct-30 (Biodegradable Tracker Actuator Fluid)",
    sku: "DD-SA-30",
    category: "Green Energy Lubricants",
    shortDescription: "Biodegradable synthetic lubricant for solar tracker drive gearboxes and slewing actuator joints.",
    longDescription: "Deido SolarAct-30 is a biodegradable, high-adhesion synthetic fluid designed for utility-scale solar trackers. Developed to withstand severe outdoor dust, rain, and extreme temperature fluctuations (from desert heat to freezing nights), it ensures smooth actuation and precise orientation alignment of solar PV arrays while minimizing environmental soil contamination risk.",
    features: [
      "Very high bio-degradability reduces environmental impact of outdoor leakage",
      "Extremely wide operating temperature range (-30°C to +80°C)",
      "High shear stability and tackiness prevents run-off and dripping",
      "Outstanding rust protection in humid, exposed outdoor terrains",
      "Low dust adhesion characteristics to maintain operational accuracy"
    ],
    specifications: {
      viscosityAt40C: "46.0 cSt",
      flashPoint: "230°C",
      density: "0.92 g/cm³",
      rustProtectionPeriod: "24 Months (Outdoor Protected)",
      biodegradability: "85%"
    },
    image: "/images/products/solaract-30.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: false
  },
  {
    name: "Deido EcoClean-50 (Bio-degradable Alkaline Metal Cleaner)",
    sku: "DD-EC-50",
    category: "Metal Cleaning Agents",
    shortDescription: "Highly concentrated water-soluble biodegradable degreaser and metal surface cleaner.",
    longDescription: "Deido EcoClean-50 is a multi-purpose, water-soluble, biodegradable alkaline cleaner designed to clean metal parts prior to anti-rust application or subsequent operations. It efficiently removes cutting oils, rust preventives, shop dirt, and greases from steel, copper, and aluminum parts without corroding or staining the metal surface.",
    features: [
      "98% biodegradable and completely free of phosphates, silicates, and VOCs",
      "Excellent cleaning efficiency at low ambient temperatures, saving heating costs",
      "Extends wash bath life via superior oil rejection characteristics",
      "Leaves a short-term temporary passivation film to prevent flash rust",
      "Safe on ferrous and non-ferrous alloys"
    ],
    specifications: {
      viscosityAt40C: "1.1 cSt",
      flashPoint: "Non-flammable",
      density: "1.02 g/cm³",
      rustProtectionPeriod: "Temporary (Inter-process)",
      biodegradability: "98%"
    },
    image: "/images/products/ecoclean-50.jpg",
    sdsUrl: "#",
    pdsUrl: "#",
    isFeatured: false
  }
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/deido-chemicals';
    await mongoose.connect(mongoUri);
    console.log('Seed: Connected to Database...');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Seed: Cleared old products...');

    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`Seed: Successfully inserted ${createdProducts.length} products!`);

    await mongoose.disconnect();
    console.log('Seed: Disconnected database.');
    process.exit(0);
  } catch (error) {
    console.error(`Seed Error: ${error.message}`);
    process.exit(1);
  }
};

seedDatabase();
