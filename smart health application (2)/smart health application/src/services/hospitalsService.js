import { geolocationService } from './geolocationService';

// Hospitals database with coordinates - Perundurai Area
export const hospitalsData = [
  {
    id: 1,
    name: 'Perundurai Government Hospital',
    tamilName: 'பெருந்துறை அரசு மருத்துவமனை',
    address: 'Perundurai, Erode District - 638052',
    tamilAddress: 'பெருந்துறை, ஈரோடு மாவட்டம் - 638052',
    phone: '04294-220001',
    latitude: 11.2700,
    longitude: 77.5800,
    rating: 4.2,
    specialties: [
      { name: 'General Medicine', tamil: 'பொது மருத்துவம்' },
      { name: 'Emergency Treatment', tamil: 'அவசர சிகிச்சை' },
      { name: 'Pediatrics', tamil: 'குழந்தை மருத்துவம்' }
    ],
    emergencyAvailable: true,
    distance: 0 // Will be calculated
  },
  {
    id: 2,
    name: 'Erode Medical College Hospital',
    tamilName: 'ஈரோடு மருத்துவக் கல்லூரி மருத்துவமனை',
    address: 'Erode - 638009',
    tamilAddress: 'ஈரோடு - 638009',
    phone: '0424-2255000',
    latitude: 11.3400,
    longitude: 77.7200,
    rating: 4.5,
    specialties: [
      { name: 'Cardiology', tamil: 'இதயவியல்' },
      { name: 'Neurology', tamil: 'நரம்பியல்' },
      { name: 'Emergency Treatment', tamil: 'அவசர சிகிச்சை' }
    ],
    emergencyAvailable: true,
    distance: 0 // Will be calculated
  },
  {
    id: 3,
    name: 'Kongu Medical Centre',
    tamilName: 'கொங்கு மருத்துவ மையம்',
    address: 'Perundurai, Erode District - 638052',
    tamilAddress: 'பெருந்துறை, ஈரோடு மாவட்டம் - 638052',
    phone: '04294-220500',
    latitude: 11.2750,
    longitude: 77.5850,
    rating: 4.3,
    specialties: [
      { name: 'Orthopedics', tamil: 'எலும்பியல்' },
      { name: 'Gynecology', tamil: 'மகளிர் மருத்துவம்' },
      { name: 'Emergency Treatment', tamil: 'அவசர சிகிச்சை' }
    ],
    emergencyAvailable: true,
    distance: 0 // Will be calculated
  },
  {
    id: 4,
    name: 'Sakthi Hospital',
    tamilName: 'சக்தி மருத்துவமனை',
    address: 'Erode - 638001',
    tamilAddress: 'ஈரோடு - 638001',
    phone: '0424-2256000',
    latitude: 11.3500,
    longitude: 77.7300,
    rating: 4.4,
    specialties: [
      { name: 'Cardiology', tamil: 'இதயவியல்' },
      { name: 'Ophthalmology', tamil: 'கண் மருத்துவம்' },
      { name: 'Emergency Treatment', tamil: 'அவசர சிகிச்சை' }
    ],
    emergencyAvailable: true,
    distance: 0 // Will be calculated
  },
  {
    id: 5,
    name: 'Kumarasamy Hospital',
    tamilName: 'குமாரசாமி மருத்துவமனை',
    address: 'Perundurai, Erode District - 638052',
    tamilAddress: 'பெருந்துறை, ஈரோடு மாவட்டம் - 638052',
    phone: '04294-220800',
    latitude: 11.2800,
    longitude: 77.5900,
    rating: 4.1,
    specialties: [
      { name: 'General Surgery', tamil: 'பொது அறுவை சிகிச்சை' },
      { name: 'Pediatrics', tamil: 'குழந்தை மருத்துவம்' },
      { name: 'Emergency Treatment', tamil: 'அவசர சிகிச்சை' }
    ],
    emergencyAvailable: true,
    distance: 0 // Will be calculated
  }
];

export const hospitalsService = {
  // Get nearby hospitals based on user location
  getNearbyHospitals: (userLat, userLon, maxDistance = 50) => {
    const hospitalsWithDistance = hospitalsData.map(hospital => ({
      ...hospital,
      distance: geolocationService.calculateDistance(
        userLat, 
        userLon, 
        hospital.latitude, 
        hospital.longitude
      )
    }));

    // Filter hospitals within max distance and sort by distance
    return hospitalsWithDistance
      .filter(hospital => hospital.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance);
  },

  // Get all hospitals (for when location is not available)
  getAllHospitals: () => {
    return hospitalsData;
  },

  // Get hospital by ID
  getHospitalById: (id) => {
    return hospitalsData.find(hospital => hospital.id === id);
  },

  // Search hospitals by name or specialty
  searchHospitals: (query) => {
    const lowercaseQuery = query.toLowerCase();
    return hospitalsData.filter(hospital => 
      hospital.name.toLowerCase().includes(lowercaseQuery) ||
      hospital.tamilName.includes(query) ||
      hospital.specialties.some(specialty => 
        specialty.name.toLowerCase().includes(lowercaseQuery) ||
        specialty.tamil.includes(query)
      )
    );
  },

  // Get hospitals with emergency services
  getEmergencyHospitals: () => {
    return hospitalsData.filter(hospital => hospital.emergencyAvailable);
  }
};
