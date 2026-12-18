// Temporary local mock data for the Provider module.
// When merged into the real team project, this will be replaced
// by real API calls (via src/services/apiClient.js) and shared
// data sources (src/data/services.js, bookings.js, reviews.js).

import deepHomeCleaningImg from "../../../assets/images/DeepHomeCleaning.jpeg";
import bathroomCleaningImg from "../../../assets/images/BathroomCleaning.jpeg";
import sofaShampooingImg from "../../../assets/images/SofaShampooing.jpeg";

export const mockProvider = {
  id: "prov_001",
  name: "Miyaz Ahmed",
  email: "miyaz.provider@example.com",
  phone: "9876543210",
  category: "Home Cleaning",
  bio: "Professional home cleaning service with 5+ years of experience.",
  rating: 4.6,
  totalReviews: 32,
  joinedOn: "2024-01-15",
};

export const mockServices = [
  {
    id: "srv_001",
    providerId: "prov_001",
    title: "Deep Home Cleaning",
    description: "Complete deep cleaning for homes, including kitchen and bathrooms.",
    category: "Home Cleaning",
    price: 1200,
    duration: "3 hours",
    status: "active", // active | inactive
    image : deepHomeCleaningImg,
    createdOn: "2024-02-01",
  },
  {
    id: "srv_002",
    providerId: "prov_001",
    title: "Bathroom Cleaning",
    description: "Focused deep cleaning for bathrooms.",
    category: "Home Cleaning",
    price: 500,
    duration: "1 hour",
    status: "active",
    image : bathroomCleaningImg,
    createdOn: "2024-02-10",
  },
  {
    id: "srv_003",
    providerId: "prov_001",
    title: "Sofa Shampooing",
    description: "Professional sofa and upholstery cleaning.",
    category: "Home Cleaning",
    price: 800,
    duration: "2 hours",
    status: "inactive",
    image : sofaShampooingImg,
    createdOn: "2024-03-05",
  },
];

export const mockBookings = [
  {
    id: "bkg_001",
    serviceId: "srv_001",
    providerId: "prov_001",
    customerName: "Ravi Kumar",
    customerPhone: "9998887771",
    date: "2026-09-20",
    timeSlot: "10:00 AM - 1:00 PM",
    status: "pending", // pending | accepted | rejected | completed | cancelled
    requestedOn: "2026-09-18",
    address: "12, MG Road, Chennai",
  },
  {
    id: "bkg_002",
    serviceId: "srv_002",
    providerId: "prov_001",
    customerName: "Anitha S",
    customerPhone: "9998887772",
    date: "2026-09-19",
    timeSlot: "2:00 PM - 3:00 PM",
    status: "accepted",
    requestedOn: "2026-09-17",
    address: "45, Anna Nagar, Chennai",
  },
  {
    id: "bkg_003",
    serviceId: "srv_001",
    providerId: "prov_001",
    customerName: "Suresh Babu",
    customerPhone: "9998887773",
    date: "2026-09-15",
    timeSlot: "9:00 AM - 12:00 PM",
    status: "completed",
    requestedOn: "2026-09-10",
    address: "78, T Nagar, Chennai",
  },
];

export const mockAvailability = [
  { 
    day: "Monday", 
    slots: ["9:00 AM - 12:00 PM", "2:00 PM - 5:00 PM"], 
    isAvailable: true 
  },
  { 
    day: "Tuesday", 
    slots: ["9:00 AM - 12:00 PM"], 
    isAvailable: true 
  },
  { 
    day: "Wednesday", 
    slots: [], 
    isAvailable: false 
  },
  { 
    day: "Thursday", 
    slots: ["10:00 AM - 1:00 PM", "3:00 PM - 6:00 PM"], 
    isAvailable: true 
  },
  { 
    day: "Friday", 
    slots: ["9:00 AM - 12:00 PM"], 
    isAvailable: true 
  },
  { 
    day: "Saturday", 
    slots: ["9:00 AM - 1:00 PM"], 
    isAvailable: true 
  },
  { 
    day: "Sunday", 
    slots: [], 
    isAvailable: false 
  },
];

export const mockReviews = [
  {
    id: "rev_001",
    bookingId: "bkg_003",
    customerName: "Suresh Babu",
    rating: 5,
    comment: "Excellent service, very thorough cleaning!",
    date: "2026-09-16",
  },
  {
    id: "rev_002",
    bookingId: "bkg_002",
    customerName: "Anitha S",
    rating: 4,
    comment: "Good work, arrived on time.",
    date: "2026-09-17",
  },
];