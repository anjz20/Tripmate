"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedPlacesIfEmpty = void 0;
const Place_1 = require("../models/Place");
const INITIAL_PLACES = [
    {
        slug: 'barabati-fort',
        name: 'Barabati Fort & Moat',
        subtitle: '14th-century ruins & lush moat',
        description: "Constructed in the 14th century by the Ganga dynasty, the surviving stone gateway and earthen moat now host tranquil gardens, towering banyan trees, and quiet ruins steeped in Odisha's warrior history.",
        category: 'heritage',
        address: 'Bidanasi, Cuttack, Odisha',
        images: [
            'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [85.8682, 20.4785] },
        rating: 4.6,
        reviewCount: 1240,
        openingHours: '06:00 – 18:30',
        entryFee: 'Free entry',
        bestTime: '4 PM – Dusk',
        isActive: true,
    },
    {
        slug: 'dhauli-shanti-stupa',
        name: 'Dhauli Shanti Stupa',
        subtitle: 'Peace pagoda overlooking Daya River',
        description: 'A serene white peace pagoda atop Dhauli hills where Emperor Ashoka embraced non-violence, offering panoramic views of the Daya River.',
        category: 'heritage',
        address: 'Dhauli Hills, Bhubaneswar, Odisha',
        images: [
            'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [85.8394, 20.1924] },
        rating: 4.8,
        reviewCount: 2150,
        openingHours: '06:00 – 20:00',
        entryFee: 'Free entry',
        bestTime: 'Sunset',
        isActive: true,
    },
    {
        slug: 'mahanadi-barrage',
        name: 'Mahanadi Barrage & Riverfront',
        subtitle: 'Golden hour walks & river breeze',
        description: 'Expansive riverfront promenade along the Mahanadi River, popular for evening walks, photography, and local street tea.',
        category: 'nature',
        address: 'Jobra, Cuttack, Odisha',
        images: [
            'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [85.8942, 20.4716] },
        rating: 4.5,
        reviewCount: 890,
        openingHours: 'Open 24 hours',
        entryFee: 'Free entry',
        bestTime: '5 PM – 7 PM',
        isActive: true,
    },
    {
        slug: 'kiyomizu-dera',
        name: 'Kiyomizu-dera Temple',
        subtitle: 'Wooden terraces above Higashiyama',
        description: 'Perched on the wooded slopes of Mount Otowa, Kiyomizu-dera is celebrated for its sweeping wooden stage built in 1633 without a single iron nail.',
        category: 'heritage',
        address: '1-294 Kiyomizu, Higashiyama Ward, Kyoto',
        images: [
            'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [135.785, 34.9949] },
        rating: 4.9,
        reviewCount: 2430,
        openingHours: '06:00 – 18:00',
        entryFee: '¥400',
        bestTime: '06:30 AM',
        isActive: true,
    },
    {
        slug: 'camellia-tea-house',
        name: 'Camellia Tea House',
        subtitle: 'Ceremonial Uji matcha & moss garden',
        description: 'Quiet tea house near Ninenzaka offering ceremonial Uji matcha and seasonal wagashi overlooking a tranquil moss garden.',
        category: 'food',
        address: 'Higashiyama Ward, Kyoto',
        images: [
            'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [135.7808, 34.9983] },
        rating: 4.9,
        reviewCount: 640,
        openingHours: '09:00 – 17:30',
        entryFee: '¥1,500',
        bestTime: '09:30 AM',
        isActive: true,
    },
    {
        slug: 'arashiyama-grove',
        name: 'Arashiyama Bamboo Grove',
        subtitle: 'Towering bamboo trail at dawn',
        description: 'Iconic bamboo forest pathway in western Kyoto, best experienced in the quiet early morning light.',
        category: 'nature',
        address: 'Sagaogurayama Tabuchiyamacho, Ukyo Ward, Kyoto',
        images: [
            'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80',
        ],
        location: { type: 'Point', coordinates: [135.6713, 35.0168] },
        rating: 4.8,
        reviewCount: 3120,
        openingHours: 'Open 24 hours',
        entryFee: 'Free entry',
        bestTime: '06:00 AM',
        isActive: true,
    },
];
const seedPlacesIfEmpty = async () => {
    const count = await Place_1.PlaceModel.countDocuments();
    if (count === 0) {
        await Place_1.PlaceModel.insertMany(INITIAL_PLACES);
        console.log(`🌱 Seeded ${INITIAL_PLACES.length} places into MongoDB`);
    }
};
exports.seedPlacesIfEmpty = seedPlacesIfEmpty;
