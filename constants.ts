import { Translation, UserProfile, Match } from './types';

export const TRANSLATIONS: Record<string, Translation> = {
  en: {
    welcome: "Welcome",
    findHaven: "Find your Haven in Montreal.",
    start: "Get Started",
    email: "Sign in with Email",
    login: "Log in",
    home: "Discover",
    search: "Filter",
    matches: "Messages",
    profile: "Profile",
    swipeTitle: "Potential Roommates",
    budget: "Budget",
    location: "Neighborhoods",
    unlockChat: "Unlock Chat",
    unlockPrice: "$10 One-time",
    subscribePrice: "$15 / month",
    or: "OR",
    cancel: "Cancel",
    editProfile: "Edit Profile",
    aiPolish: "AI Polish",
    save: "Save Changes",
    bioPlaceholder: "Tell us about yourself...",
    myBio: "My Bio",
    monthly: "/ mo",
    matchTitle: "Matches",
    typeMessage: "Type a message...",
    processing: "Processing payment...",
    success: "Payment Successful!",
    paymentTitle: "Secure Payment via Stripe",
    uploadPhoto: "Tap to change photo",
    included: "Included with Subscription",
    unlockIncluded: "Unlock (Included)",
    membership: "Membership",
    status: "Status",
    active: "Active",
    renewsOn: "Renews on",
    expiresOn: "Expires on",
    cancelSubscription: "Cancel Subscription",
    paymentHistory: "Payment History",
    noTransactions: "No payment history yet.",
    premium: "Premium",
    oneTime: "One-time Unlock",
    settings: "Settings",
    map: "Map",
    list: "Filters",
    ageRange: "Age Range",
    hobbies: "Interests & Lifestyle",
    notifications: "Notifications",
    privacy: "Privacy Policy",
    deleteAccount: "Delete Account",
    applyFilters: "Apply Filters",
    min: "Min",
    max: "Max",
  },
  fr: {
    welcome: "Bienvenue",
    findHaven: "Trouvez votre Havre à Montréal.",
    start: "Commencer",
    email: "Connexion courriel",
    login: "Connexion",
    home: "Découvrir",
    search: "Filtrer",
    matches: "Messages",
    profile: "Profil",
    swipeTitle: "Colocataires potentiels",
    budget: "Budget",
    location: "Quartiers",
    unlockChat: "Déverrouiller",
    unlockPrice: "10 $ Une fois",
    subscribePrice: "15 $ / mois",
    or: "OU",
    cancel: "Annuler",
    editProfile: "Modifier profil",
    aiPolish: "Améliorer (IA)",
    save: "Sauvegarder",
    bioPlaceholder: "Parlez-nous de vous...",
    myBio: "Ma bio",
    monthly: "/ mois",
    matchTitle: "Matchs",
    typeMessage: "Écrivez un message...",
    processing: "Traitement en cours...",
    success: "Paiement réussi !",
    paymentTitle: "Paiement Sécurisé via Stripe",
    uploadPhoto: "Appuyez pour changer",
    included: "Inclus avec l'abonnement",
    unlockIncluded: "Déverrouiller (Inclus)",
    membership: "Abonnement",
    status: "Statut",
    active: "Actif",
    renewsOn: "Renouvelle le",
    expiresOn: "Expire le",
    cancelSubscription: "Annuler l'abonnement",
    paymentHistory: "Historique de paiement",
    noTransactions: "Aucun historique.",
    premium: "Premium",
    oneTime: "Déverrouillage unique",
    settings: "Paramètres",
    map: "Carte",
    list: "Filtres",
    ageRange: "Tranche d'âge",
    hobbies: "Intérêts et style de vie",
    notifications: "Notifications",
    privacy: "Politique de confidentialité",
    deleteAccount: "Supprimer le compte",
    applyFilters: "Appliquer les filtres",
    min: "Min",
    max: "Max",
  },
};

export const HOBBIES = [
  'Non-smoker', 'Pet Friendly', 'Early Bird', 'Night Owl', 
  'Vegetarian', 'Gamer', 'Fitness', 'Artistic', 'Musician', 
  'Student', 'Professional', 'Party-goer', 'Quiet'
];

export const MOCK_PROFILES: UserProfile[] = [
  {
    id: '1',
    name: 'Sarah',
    age: 24,
    bio: "Young professional working in tech. I love minimalist design, coffee, and quiet weekends. Looking for a clean space in the Plateau.",
    budget: 1200,
    neighborhoods: ['Plateau', 'Mile End'],
    images: ['https://picsum.photos/400/600?random=1', 'https://picsum.photos/400/600?random=11'],
    attributes: ['Non-smoker', 'No Pets', 'Early Bird'],
    isListing: false,
    coordinates: { x: 55, y: 35 } // Plateau (North East of Mountain)
  },
  {
    id: '2',
    name: 'Julien',
    age: 27,
    bio: "Chef pâtissier. Je cherche une chambre proche du marché Jean-Talon. J'aime cuisiner pour mes colocs !",
    budget: 950,
    neighborhoods: ['Villeray', 'Rosemont'],
    images: ['https://picsum.photos/400/600?random=2', 'https://picsum.photos/400/600?random=22'],
    attributes: ['Social', 'Pet Friendly', 'Night Owl', 'Vegetarian'],
    isListing: false,
    coordinates: { x: 65, y: 20 } // Villeray (Far North East)
  },
  {
    id: '3',
    name: 'Loft St-Henri',
    age: 0, // Listing
    bio: "Spacious industrial loft steps away from the canal. High ceilings, exposed brick. Looking for 1 roommate to share this gem.",
    budget: 1400,
    neighborhoods: ['St-Henri'],
    images: ['https://picsum.photos/400/600?random=3', 'https://picsum.photos/400/600?random=33'],
    attributes: ['Furnished', 'Washer/Dryer', 'AC'],
    isListing: true,
    coordinates: { x: 35, y: 65 } // St-Henri (South West)
  },
  {
    id: '4',
    name: 'Chloe',
    age: 22,
    bio: "Student at McGill. Quiet and tidy.",
    budget: 800,
    neighborhoods: ['McGill Ghetto'],
    images: ['https://picsum.photos/400/600?random=4'],
    attributes: ['Student', 'Quiet'],
    isListing: false,
    coordinates: { x: 50, y: 52 } // McGill Ghetto (East of Mountain base)
  },
  {
    id: '5',
    name: 'Marc',
    age: 29,
    bio: "Working in finance. Rarely home.",
    budget: 1500,
    neighborhoods: ['Griffintown'],
    images: ['https://picsum.photos/400/600?random=5'],
    attributes: ['Professional', 'Traveler'],
    isListing: false,
    coordinates: { x: 50, y: 65 } // Griffintown (South of Downtown)
  },
  {
    id: '6',
    name: 'Alexandre',
    age: 26,
    bio: "Artist and photographer. Love natural light.",
    budget: 1100,
    neighborhoods: ['Mile End'],
    images: ['https://picsum.photos/400/600?random=6'],
    attributes: ['Artistic', 'Smoker'],
    isListing: false,
    coordinates: { x: 52, y: 30 } // Mile End
  },
  {
    id: '7',
    name: 'Verdun 3 1/2',
    age: 0,
    bio: "Sunny apartment near the river. Great cycling paths nearby.",
    budget: 1050,
    neighborhoods: ['Verdun'],
    images: ['https://picsum.photos/400/600?random=7'],
    attributes: ['Cat Friendly', 'Balcony'],
    isListing: true,
    coordinates: { x: 45, y: 75 } // Verdun (South)
  }
];

export const MOCK_MATCHES: Match[] = [
  {
    id: 'm1',
    profile: MOCK_PROFILES[3],
    isUnlocked: false, // Locked
    timestamp: new Date().toISOString(),
    lastMessage: "You matched with Chloe! Unlock to chat."
  },
  {
    id: 'm2',
    profile: MOCK_PROFILES[4],
    isUnlocked: true, // Unlocked
    timestamp: new Date(Date.now() - 86400000).toISOString(),
    lastMessage: "Hey! Are you free to view the place?"
  }
];

export const INITIAL_CHATS = {
    'm2': [
        { id: 'c1', senderId: '5', text: 'Hey! Are you free to view the place?', timestamp: new Date(Date.now() - 86400000).toISOString() }
    ]
};