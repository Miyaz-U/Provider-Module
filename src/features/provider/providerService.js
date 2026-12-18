// Simulates async network calls using Promises + setTimeout.
// When merged into the real project, these functions will be
// rewritten internally to call src/services/apiClient.js,
// but their names and return shapes will stay the same —
// so providerSlice.js and pages won't need to change.

import { mockProvider, mockServices, mockBookings, mockAvailability, mockReviews } from "./data/mockProviderData";

// Simulate network delay
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// In-memory copies so we can simulate create/update/delete
// (mutating the imported mock arrays directly, since this is local-only)
let servicesData = [...mockServices];
let bookingsData = [...mockBookings];
let availabilityData = [...mockAvailability];

// ---------- Provider Profile ----------

export async function getProviderProfile() {
  await delay();
  return { ...mockProvider };
}

export async function updateProviderProfile(updatedFields) {
  await delay();
  Object.assign(mockProvider, updatedFields);
  return { ...mockProvider };
}

// ---------- Services ----------

export async function getProviderServices() {
  await delay();
  return [...servicesData];
}

export async function getServiceById(serviceId) {
  await delay();
  return servicesData.find((s) => s.id === serviceId) || null;
}

export async function addService(newService) {
  await delay();
  const service = {
    ...newService,
    id: "srv_" + Date.now(),
    providerId: mockProvider.id,
    createdOn: new Date().toISOString().split("T")[0]
  };
  servicesData.push(service);
  return service;
}

export async function updateService(serviceId, updatedFields) {
  await delay();
  servicesData = servicesData.map((s) =>
    s.id === serviceId ? { ...s, ...updatedFields } : s
  );
  return servicesData.find((s) => s.id === serviceId);
}

export async function deleteService(serviceId) {
  await delay();
  servicesData = servicesData.filter((s) => s.id !== serviceId);
  return serviceId;
}

// ---------- Bookings ----------

export async function getProviderBookings() {
  await delay();
  return [...bookingsData];
}

export async function updateBookingStatus(bookingId, newStatus) {
  await delay();
  bookingsData = bookingsData.map((b) =>
    b.id === bookingId ? { ...b, status: newStatus } : b
  );
  return bookingsData.find((b) => b.id === bookingId);
}

// ---------- Availability ----------

export async function getAvailability() {
  await delay();
  return [...availabilityData];
}

export async function updateAvailability(day, updatedFields) {
  await delay();
  availabilityData = availabilityData.map((a) =>
    a.day === day ? { ...a, ...updatedFields } : a
  );
  return [...availabilityData];
}

// ---------- Reviews ----------

export async function getProviderReviews() {
  await delay();
  return [...mockReviews];
}