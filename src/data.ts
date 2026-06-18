import { WasteListing, FlowerVendor, PickupRoute, Product, SensorData } from './types';

export const INITIAL_LISTINGS: WasteListing[] = [
  {
    id: 'w-1',
    type: 'Sugarcane Bagasse',
    quantity: 420,
    status: 'verified',
    date: 'May 12, 2026',
  },
  {
    id: 'w-2',
    type: 'Rice Straw',
    quantity: 120,
    status: 'processing',
    date: 'May 08, 2026',
  },
  {
    id: 'w-3',
    type: 'Temple Floral Waste' ,
    quantity: 85,
    status: 'verified',
    date: 'June 10, 2026',
    isFlower: true,
    flowerType: 'Marigold & Rose',
    vendorName: 'Durga Flower Stall',
  },
  {
    id: 'w-4',
    type: 'Coconut Husk',
    quantity: 340,
    status: 'collected',
    date: 'April 22, 2026',
  },
  {
    id: 'w-5',
    type: 'Silicon PCB Board Scrap',
    quantity: 28,
    status: 'verified',
    date: 'June 15, 2026',
    isEWaste: true,
    eWasteType: 'Circuit Boards',
    vendorName: 'Noida Recycler Association',
  }
];

export const FLOWER_VENDORS: FlowerVendor[] = [
  {
    id: 'f-1',
    name: 'Durga Flower Stall',
    location: 'Kapaleeshwarar Temple, Chennai',
    specialtyWaste: 'Marigold & Jasmine waste',
    monthlyCapacity: 500,
    contact: '98401-23456',
    joinedDate: 'Jan 2026',
  },
  {
    id: 'f-2',
    name: 'Sai Garlands & Florist',
    location: 'Shirdi Temple Area, Shirdi',
    specialtyWaste: 'Rose petals & Lilies',
    monthlyCapacity: 800,
    contact: '97305-67890',
    joinedDate: 'Mar 2026',
  },
  {
    id: 'f-3',
    name: 'Ganga Flower Association',
    location: 'Dashashwamedh Ghat, Varanasi',
    specialtyWaste: 'Marigold, Lotus & Rose pulp',
    monthlyCapacity: 1200,
    contact: '95123-45678',
    joinedDate: 'Feb 2026',
  }
];

export const INITIAL_PICKUPS: PickupRoute[] = [
  {
    id: 'p-1',
    title: "Mohan's Juice Stall",
    subtitle: '15kg Bagasse • 1.2km away',
    distance: '1.2km',
    icon: 'eco',
    type: 'On-Demand',
    incentive: 120,
    status: 'new',
  },
  {
    id: 'p-2',
    title: 'Green Village Farm',
    subtitle: '40kg Wheat Straw • 2.8km away',
    distance: '2.8km',
    icon: 'grass',
    type: 'Scheduled',
    incentive: 240,
    status: 'new',
  },
  {
    id: 'p-3',
    title: 'Durga Flower Stall',
    subtitle: '45kg Floral Waste • 0.8km away',
    distance: '0.8km',
    icon: 'local_florist',
    type: 'On-Demand',
    incentive: 180,
    status: 'new',
    isFlower: true,
  },
  {
    id: 'p-4',
    title: 'Coastal Coconut Hub',
    subtitle: '120kg Coconut Husk • 5.1km away',
    distance: '5.1km',
    icon: 'compost',
    type: 'Scheduled',
    incentive: 350,
    status: 'new',
  },
  {
    id: 'p-5',
    title: 'Bengaluru IT Park Hub',
    subtitle: '35kg Discarded Chargers & Gold-Trace PCBs • 3.4km away',
    distance: '3.4km',
    icon: 'eco',
    type: 'On-Demand',
    incentive: 420,
    status: 'new',
    isEWaste: true,
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prd-1',
    title: 'Silicon Sanctuary Drop Earrings',
    description: 'Exquisite drop earrings handcrafted from green and blue composite smartphone circuit boards. Accented with refined, micro-soldered copper wiring and precious gold traces.',
    price: 850,
    image: 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=600&auto=format&fit=crop',
    badge: 'E-Waste Upcycled',
    material: 'Silicon Circuit Board + Gold Trace',
    type: 'jewelry'
  },
  {
    id: 'prd-2',
    title: 'The Resistor Cascade Necklace',
    description: 'A statement collar necklace threaded with colorful antique glass-and-ceramic resistors salvaged from computer routers, nested on hand-turned solid copper linkages.',
    price: 1650,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=600&auto=format&fit=crop',
    badge: 'Trending',
    material: 'Electronic Components & Copper Coils',
    type: 'jewelry'
  },
  {
    id: 'prd-3',
    title: 'Sacred Marigold Resin-Core Ring',
    description: 'Charming cocktail ring encapsulating real dried marigold petals gathered from holy temple shrines, set within a robust loop skeleton of salvaged electric copper cables.',
    price: 290,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop',
    badge: 'Temple Floral',
    material: 'Recycled Flowers & Copper Wire',
    type: 'jewelry'
  },
  {
    id: 'prd-4',
    title: 'Aura-Copper Coaxial Link Bracelet',
    description: 'A rustic, highly tactile and resilient linkage bracelet woven entirely from the innermost heavy copper core fibers of thick recycled internet and telephone network cables.',
    price: 620,
    image: 'https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=600&auto=format&fit=crop',
    badge: 'Minimalist',
    material: 'Recycled Coaxial Copper Wire',
    type: 'jewelry'
  },
  {
    id: 'prd-5',
    title: 'Silicon Geometric Pendant',
    description: 'An avant-garde geometric centerpiece pendant cut with circular diamond saws from flawless recycled copper-plated silicon wafer fragments.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=600&auto=format&fit=crop',
    badge: 'Rare Batch',
    material: 'Silicon Wafer & Polished Aluminum',
    type: 'jewelry'
  },
  {
    id: 'prd-6',
    title: 'Varanasi Bloom Organic Maxi-Dress',
    description: 'Stunning sustainable hand-woven maxi dress dyed entirely using organic pigments extracted from temple rose and marigold waste, infused on extra soft organic cotton yarn.',
    price: 3400,
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=600&auto=format&fit=crop',
    badge: '100% Bio-Dyed',
    material: 'Organically Pulped Cotton Stalks & Flowers',
    type: 'clothes'
  },
  {
    id: 'prd-7',
    title: 'Structured Agritech Stubble Blazer',
    description: 'A handsome, comfortable unisex unstructured blazer crafted from durable organic cellulose spun out of agricultural paddy straws (rice stubble) and soft organic hemp fabric.',
    price: 4200,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop',
    badge: 'Stubble Saved',
    material: 'Straw Cellulose & Organic Hemp',
    type: 'clothes'
  },
  {
    id: 'prd-8',
    title: 'Metallic-Weave Tech Denim Jacket',
    description: 'Custom heavy-duty upcycled utility denim jacket featuring intricate geometric rear-panel embroidery directly threaded with copper filament coils recovered from telecom cables.',
    price: 4800,
    image: 'https://images.unsplash.com/photo-1542060748-10c28b629f6f?q=80&w=600&auto=format&fit=crop',
    badge: 'Tech-Fibre Collab',
    material: 'Recycled Cotton Denim & Copper Cable',
    type: 'clothes'
  },
  {
    id: 'prd-9',
    title: 'Sugarcane Bagasse Crop Cardigan',
    description: 'Cloud-soft, highly breathable knit cardigan formulated from processed natural sugarcane bagasse fibers. Comfortably dyed utilizing natural organic indigo.',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1508445201699-740b11b54b09?q=80&w=600&auto=format&fit=crop',
    badge: 'Waste-to-Silk',
    material: 'Bagasse Cellulose & Natural Indigo',
    type: 'clothes'
  },
  {
    id: 'prd-10',
    title: 'Kerala Coir Weatherproof Work-Vest',
    description: 'Robust, windproof, insulated utility vest naturally stuffed with organic coconut husk coir fiber and styled with copper metal salvaged button details.',
    price: 2100,
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop',
    badge: 'All-Terrain',
    material: 'Coir Lining & Recycled Canvas',
    type: 'clothes'
  },
  {
    id: 'prd-11',
    title: 'Minimalist Resistor Stud Earrings',
    description: 'Tiny, colorful stud earrings handmade from salvaged ceramic hardware board resistors and raw copper pins. Clean and light.',
    price: 350,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=600&auto=format&fit=crop',
    badge: 'Eco-Chic',
    material: 'Upcycled Micro Resistors',
    type: 'jewelry'
  },
  {
    id: 'prd-12',
    title: 'Hand-Woven Copper Wire Bangle',
    description: 'A simple, rustic circular bangle braided from fine electrical coil copper wires salvaged from outdated transformer cores.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop',
    badge: 'Handcrafted',
    material: 'Pure Salvaged Copper',
    type: 'jewelry'
  },
  {
    id: 'prd-13',
    title: 'Temple Marigold Cotton Kurta',
    description: 'A comfortable, light organic cotton kurta naturally dyed to a soft yellow hue using marigold flower petals collected from ghat temples.',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop',
    badge: 'Varanasi Gold',
    material: 'Organic Cotton & Flower Bio-Dye',
    type: 'clothes'
  },
  {
    id: 'prd-14',
    title: 'Earth-Weave Leftover Rice Hemp Tee',
    description: 'An easy, high-comfort everyday t-shirt blended from organic hemp and agricultural rice straw crop cellulose leftover yarns.',
    price: 990,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=600&auto=format&fit=crop',
    badge: 'Everyday Eco',
    material: 'Rice straw + Organic Hemp Yarn',
    type: 'clothes'
  },
  {
    id: 'prd-15',
    title: 'Coconut Shell Button Cardigan',
    description: 'Warm, breathable lightweight knit sweater naturally dyed with tea waste, detailed with simple buttons carved from coconut shell debris.',
    price: 2450,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop',
    badge: 'Warm Blend',
    material: 'Recycled Wool & Coconut Shell Buttons',
    type: 'clothes'
  }
];

export const INITIAL_SENSOR_HISTORY: SensorData[] = [
  { timestamp: '11:00', temperature: 38.5, humidity: 62.4, methane: 4.2, co2: 395, ph: 6.8, moisture: 45.2, decayRate: 15.0 },
  { timestamp: '11:10', temperature: 39.2, humidity: 61.8, methane: 4.8, co2: 410, ph: 6.7, moisture: 44.8, decayRate: 18.5 },
  { timestamp: '11:20', temperature: 40.5, humidity: 60.5, methane: 5.4, co2: 432, ph: 6.6, moisture: 44.1, decayRate: 22.0 },
  { timestamp: '11:30', temperature: 42.1, humidity: 59.1, methane: 6.2, co2: 458, ph: 6.5, moisture: 43.5, decayRate: 26.4 },
  { timestamp: '11:40', temperature: 44.4, humidity: 58.2, methane: 7.5, co2: 489, ph: 6.4, moisture: 42.8, decayRate: 31.8 },
  { timestamp: '11:50', temperature: 46.8, humidity: 57.0, methane: 8.9, co2: 520, ph: 6.2, moisture: 42.0, decayRate: 38.2 },
  { timestamp: '12:00', temperature: 48.2, humidity: 56.5, methane: 9.8, co2: 545, ph: 6.1, moisture: 41.5, decayRate: 45.0 }
];
