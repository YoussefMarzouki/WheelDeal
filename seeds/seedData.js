const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Car = require('../models/Car');
const Resource = require('../models/Resource');
const Announcement = require('../models/Announcement');
const Reclamation = require('../models/Reclamation');

// Sample data
const seedUsers = [
  {
    name: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    password: 'Password123!', // Will be hashed by pre-save hook
    role: 'client',
    phone: '0612345678',
    isActive: true,
    address: {
      street: '123 Rue de Paris',
      city: 'Paris',
      zipCode: '75001',
      country: 'France'
    }
  },
  {
    name: 'Marie Martin',
    email: 'marie.martin@example.com',
    password: 'Password456!',
    role: 'client',
    phone: '0687654321',
    isActive: true,
    address: {
      street: '456 Avenue Montaigne',
      city: 'Lyon',
      zipCode: '69001',
      country: 'France'
    }
  },
  {
    name: 'Admin User',
    email: 'admin@carmarketplace.com',
    password: 'AdminPass789!',
    role: 'admin',
    phone: '0600000000',
    isActive: true,
    address: {
      street: '789 Boulevard Central',
      city: 'Marseille',
      zipCode: '13001',
      country: 'France'
    }
  },
  {
    name: 'Pierre Bernard',
    email: 'pierre.bernard@example.com',
    password: 'Password789!',
    role: 'client',
    phone: '0698765432',
    isActive: true,
    address: {
      street: '321 Rue Molière',
      city: 'Toulouse',
      zipCode: '31000',
      country: 'France'
    }
  },
  {
    name: 'Sophie Leclerc',
    email: 'sophie.leclerc@example.com',
    password: 'Password101!',
    role: 'client',
    phone: '0676543210',
    isActive: true,
    address: {
      street: '654 Rue du Commerce',
      city: 'Bordeaux',
      zipCode: '33000',
      country: 'France'
    }
  }
];

const seedCars = [
  {
    marque: 'Toyota',
    modele: 'Prius',
    annee: 2020,
    kilometrage: 15000,
    carburant: 'hybride',
    couleur: 'Blanc',
    vehicleID: 'JT2BF22K1M0019741',
    status: 'active',
    transmission: 'automatique',
    nombrePortes: 5,
    puissance: 120,
    description: 'Toyota Prius 2020 en excellent état, très économique, entretien régulier',
    condition: {
      exterior: 'excellent',
      interior: 'excellent',
      mechanicalHealth: 'excellent'
    }
  },
  {
    marque: 'BMW',
    modele: '320i',
    annee: 2018,
    kilometrage: 45000,
    carburant: 'essence',
    couleur: 'Noir',
    vehicleID: 'WBXYZ1234567890AB',
    status: 'active',
    transmission: 'automatique',
    nombrePortes: 4,
    puissance: 184,
    description: 'BMW 320i 2018, design élégant, performances excellentes, petit kilométrage',
    condition: {
      exterior: 'bon',
      interior: 'bon',
      mechanicalHealth: 'bon'
    }
  },
  {
    marque: 'Renault',
    modele: 'Clio',
    annee: 2015,
    kilometrage: 78000,
    carburant: 'diesel',
    couleur: 'Gris',
    vehicleID: 'VF1RFE00112345678',
    status: 'active',
    transmission: 'manuelle',
    nombrePortes: 5,
    puissance: 90,
    description: 'Renault Clio 2015, fiable et économique, parfait pour la ville',
    condition: {
      exterior: 'acceptable',
      interior: 'bon',
      mechanicalHealth: 'bon'
    }
  },
  {
    marque: 'Mercedes-Benz',
    modele: 'C-Class',
    annee: 2019,
    kilometrage: 32000,
    carburant: 'essence',
    couleur: 'Argent',
    vehicleID: 'WDD2050011A123456',
    status: 'active',
    transmission: 'automatique',
    nombrePortes: 4,
    puissance: 190,
    description: 'Mercedes-Benz C-Class 2019, luxe et confort, moteur puissant',
    condition: {
      exterior: 'excellent',
      interior: 'excellent',
      mechanicalHealth: 'excellent'
    }
  },
  {
    marque: 'Peugeot',
    modele: '308',
    annee: 2017,
    kilometrage: 62000,
    carburant: 'diesel',
    couleur: 'Bleu',
    vehicleID: 'VF3CCHMZ0HY123456',
    status: 'active',
    transmission: 'manuelle',
    nombrePortes: 5,
    puissance: 130,
    description: 'Peugeot 308 2017, spacieuse et fiable, très bon rapport qualité-prix',
    condition: {
      exterior: 'bon',
      interior: 'bon',
      mechanicalHealth: 'bon'
    }
  }
];

const seedResources = [
  {
    url: 'https://carmarketplace.com/images/prius-1.jpg',
    filename: 'prius-front.jpg',
    size: 2048576,
    type: 'image/jpeg',
    resourceType: 'carImage',
    storage: {
      provider: 'local',
      bucket: 'car-images',
      key: 'cars/prius-front.jpg'
    },
    isPublic: true,
    downloadCount: 0
  },
  {
    url: 'https://carmarketplace.com/images/bmw-1.jpg',
    filename: 'bmw-side.jpg',
    size: 3145728,
    type: 'image/jpeg',
    resourceType: 'carImage',
    storage: {
      provider: 'local',
      bucket: 'car-images',
      key: 'cars/bmw-side.jpg'
    },
    isPublic: true,
    downloadCount: 0
  },
  {
    url: 'https://carmarketplace.com/images/clio-1.jpg',
    filename: 'clio-rear.jpg',
    size: 1997824,
    type: 'image/jpeg',
    resourceType: 'carImage',
    storage: {
      provider: 'local',
      bucket: 'car-images',
      key: 'cars/clio-rear.jpg'
    },
    isPublic: true,
    downloadCount: 0
  },
  {
    url: 'https://carmarketplace.com/images/mercedes-1.jpg',
    filename: 'mercedes-interior.jpg',
    size: 2621440,
    type: 'image/jpeg',
    resourceType: 'carImage',
    storage: {
      provider: 'local',
      bucket: 'car-images',
      key: 'cars/mercedes-interior.jpg'
    },
    isPublic: true,
    downloadCount: 0
  },
  {
    url: 'https://carmarketplace.com/images/peugeot-1.jpg',
    filename: 'peugeot-detail.jpg',
    size: 2359296,
    type: 'image/jpeg',
    resourceType: 'carImage',
    storage: {
      provider: 'local',
      bucket: 'car-images',
      key: 'cars/peugeot-detail.jpg'
    },
    isPublic: true,
    downloadCount: 0
  }
];

const seedAnnouncements = [
  {
    title: 'Toyota Prius Hybride 2020 - Excellent État',
    description: 'Vends Toyota Prius 2020 avec très bas kilométrage (15 000 km). Véhicule hybride très économique en carburant, parfait pour les trajets urbains et routiers. Entretien régulier effectué chez concessionnaire Toyota. Intérieur impeccable, aucun fumeur. Vérification technique OK. Prix négociable pour acheteur sérieux.',
    price: 22500,
    status: 'validated',
    location: {
      street: '123 Rue de Paris',
      city: 'Paris',
      zipCode: '75001',
      country: 'France',
      coordinates: {
        latitude: 48.8566,
        longitude: 2.3522
      }
    },
    contactInfo: {
      phone: '0612345678',
      email: 'jean.dupont@example.com'
    },
    expirationDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
    views: 245,
    isNegotiable: true
  },
  {
    title: 'BMW 320i Noir 2018 - Puissant et Élégant',
    description: 'BMW 320i 2018 en très bon état. Moteur puissant et fiable. Équipée de sièges en cuir, climatisation automatique, système audio premium. Entretien complet à jour. Pneus récents. Excellent pour les amateurs de confort et de performance. Visite possible sur rendez-vous.',
    price: 18900,
    status: 'validated',
    location: {
      street: '456 Avenue Montaigne',
      city: 'Lyon',
      zipCode: '69001',
      country: 'France',
      coordinates: {
        latitude: 45.7640,
        longitude: 4.8357
      }
    },
    contactInfo: {
      phone: '0687654321',
      email: 'marie.martin@example.com'
    },
    expirationDate: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000),
    views: 189,
    isNegotiable: true
  },
  {
    title: 'Renault Clio Grise 2015 - Économique et Fiable',
    description: 'Renault Clio 2015 grise, diesel, kilométrage 78 000 km. Véhicule très fiable et économique, idéal pour la circulation en ville. Entretien régulier. Climatisation fonctionnelle. Pneus en bon état. Prix attractif pour premier achat ou remplacement.',
    price: 9800,
    status: 'validated',
    location: {
      street: '789 Boulevard Central',
      city: 'Marseille',
      zipCode: '13001',
      country: 'France',
      coordinates: {
        latitude: 43.2965,
        longitude: 5.3698
      }
    },
    contactInfo: {
      phone: '0600000000',
      email: 'admin@carmarketplace.com'
    },
    expirationDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000),
    views: 456,
    isNegotiable: false
  },
  {
    title: 'Mercedes-Benz C-Class Argent 2019 - Prestige',
    description: 'Mercedes-Benz C-Class 2019 argent, moteur essence haute performance. Véhicule haut de gamme avec tous les équipements: sièges chauffants, toit panoramique, système de navigation premium, régulateur de vitesse adaptative. Kilométrage faible (32 000 km). Parfait pour les professionnels et amateurs de luxe.',
    price: 31500,
    status: 'pending',
    location: {
      street: '321 Rue Molière',
      city: 'Toulouse',
      zipCode: '31000',
      country: 'France',
      coordinates: {
        latitude: 43.6047,
        longitude: 1.4442
      }
    },
    contactInfo: {
      phone: '0698765432',
      email: 'pierre.bernard@example.com'
    },
    expirationDate: new Date(Date.now() + 120 * 24 * 60 * 60 * 1000),
    views: 312,
    isNegotiable: true
  },
  {
    title: 'Peugeot 308 Bleue 2017 - Spacieuse et Confortable',
    description: 'Peugeot 308 2017 bleue, diesel, très spacieuse et confortable. Parfait pour famille avec enfants. Kilométrage: 62 000 km. Intérieur bien entretenu. Climatisation, vitres électriques, verrous électriques. Bon rapport qualité-prix. Pas de fumeur. Carnet d\'entretien complet.',
    price: 12500,
    status: 'validated',
    location: {
      street: '654 Rue du Commerce',
      city: 'Bordeaux',
      zipCode: '33000',
      country: 'France',
      coordinates: {
        latitude: 44.8378,
        longitude: -0.5792
      }
    },
    contactInfo: {
      phone: '0676543210',
      email: 'sophie.leclerc@example.com'
    },
    expirationDate: new Date(Date.now() + 75 * 24 * 60 * 60 * 1000),
    views: 167,
    isNegotiable: true
  }
];

const seedReclamations = [
  {
    subject: 'Problème avec la vente de la Renault Clio',
    description: 'J\'ai acheté la Renault Clio à travers cette plateforme il y a 2 semaines. Malheureusement, après l\'achat, j\'ai découvert des problèmes mécaniques majeurs non mentionnés dans l\'annonce. Le moteur fait un bruit étrange et la transmission semble défectueuse. L\'annonce disait "entretien régulier" mais je soupçonne que ce n\'est pas le cas.',
    type: 'misrepresentation',
    status: 'open',
    priority: 'high',
    attachments: []
  },
  {
    subject: 'Faux kilométrage sur la BMW 320i',
    description: 'Le vendeur de la BMW a affirmé que le kilométrage était de 45 000 km, mais après vérification chez mon mécanicien, il était en réalité de 95 000 km. C\'est clairement une fraude. Je demande un remboursement complet et une action contre le vendeur.',
    type: 'scam',
    status: 'open',
    priority: 'urgent',
    attachments: []
  }
];

// Connect to MongoDB and seed data
async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✅ Connected to MongoDB');

    // Clear existing collections
    console.log('🗑️  Clearing existing collections...');
    await User.deleteMany({});
    await Car.deleteMany({});
    await Resource.deleteMany({});
    await Announcement.deleteMany({});
    await Reclamation.deleteMany({});
    console.log('✅ Collections cleared');

    // Insert seed users
    console.log('👥 Seeding users...');
    const users = await User.insertMany(seedUsers);
    console.log(`✅ ${users.length} users inserted`);

    // Insert seed cars
    console.log('🚗 Seeding cars...');
    const cars = await Car.insertMany(seedCars);
    console.log(`✅ ${cars.length} cars inserted`);

    // Insert seed resources with user references
    console.log('📸 Seeding resources...');
    const resourcesData = seedResources.map((resource, index) => ({
      ...resource,
      uploadedBy: users[index % users.length]._id
    }));
    const resources = await Resource.insertMany(resourcesData);
    console.log(`✅ ${resources.length} resources inserted`);

    // Insert seed announcements with user, car, and resource references
    console.log('📢 Seeding announcements...');
    const announcementsData = seedAnnouncements.map((announcement, index) => ({
      ...announcement,
      owner: users[index]._id,
      car: cars[index]._id,
      resources: [resources[index]._id]
    }));
    const announcements = await Announcement.insertMany(announcementsData);
    console.log(`✅ ${announcements.length} announcements inserted`);

    // Insert seed reclamations with user and announcement references
    console.log('⚠️  Seeding reclamations...');
    const reclamationsData = seedReclamations.map((reclamation, index) => ({
      ...reclamation,
      user: users[index + 2]._id, // Use different users
      announcement: announcements[index]._id
    }));
    const reclamations = await Reclamation.insertMany(reclamationsData);
    console.log(`✅ ${reclamations.length} reclamations inserted`);

    console.log('\n✨ Database seeding completed successfully!');
    console.log('📊 Summary:');
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Cars: ${cars.length}`);
    console.log(`   - Resources: ${resources.length}`);
    console.log(`   - Announcements: ${announcements.length}`);
    console.log(`   - Reclamations: ${reclamations.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

// Run seeding script
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase;
