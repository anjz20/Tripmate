import { Itinerary } from '../types';

export const mockDefaultItinerary: Itinerary = {
  id: 'cuttack-day-trip',
  title: 'Your day in Cuttack',
  date: 'Saturday, Oct 14',
  totalDuration: '8 hours',
  allocatedBudget: 1000,
  estimatedExpense: 850,
  remainingBuffer: 150,
  budgetUtilizationPercent: 85,
  expenseBreakdown: {
    transport: 180,
    food: 420,
    entry: 250,
  },
  stops: [
    {
      id: 'stop-1',
      stopNumber: 1,
      time: '09:00 AM',
      title: 'Barabati Fort & Moat',
      tag: 'Heritage Walk • 1.5 hrs',
      duration: '1.5 hrs',
      description:
        'Beat the afternoon heat. Walk through the 9-storey ruins and ancient moat gardens surrounded by historic stone architecture.',
      expense: '₹0 entry • ₹50 Coconut water',
      imageUrl:
        'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
      placeId: 'barabati-fort',
    },
    {
      id: 'stop-2',
      stopNumber: 2,
      time: '11:00 AM',
      title: 'Odisha State Maritime Museum, Jobra',
      tag: 'Culture & River • 2 hrs',
      duration: '2 hrs',
      description:
        "Air-conditioned galleries showcasing Kalinga's ancient voyages, plus the peaceful Jobra barrage vista across the wide waters.",
      expense: '₹20 ticket • Auto: ₹60',
      imageUrl:
        'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80',
      placeId: 'maritime-museum',
    },
    {
      id: 'stop-3',
      stopNumber: 3,
      time: '01:15 PM',
      title: 'Authentic Cuttack Lunch & Street Treats',
      tag: 'Food Trail • 1 hr',
      duration: '1 hr',
      description:
        'Raghu Dahibara or local Chhena Poda stall. Includes cool buttermilk refresher to rejuvenate before the afternoon heat settles.',
      expense: '₹220 approx for two',
      imageUrl:
        'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 'stop-4',
      stopNumber: 4,
      time: '03:00 PM',
      title: 'Silver Filigree (Tarakasi) Artisan Workshop',
      tag: 'Local Craft • 1 hr',
      duration: '1 hr',
      description:
        'Witness the 500-year-old Cuttack filigree metalwork tradition at Choudhury Bazar. Chat directly with generational silversmiths.',
      expense: '₹0 visit • Souvenirs optional',
      imageUrl:
        'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80',
      placeId: 'filigree-lane',
    },
    {
      id: 'stop-5',
      stopNumber: 5,
      time: '04:45 PM',
      title: 'Mahanadi Riverside Sunset at Naraj / Deer Park',
      tag: 'Scenic Sunset • 2 hrs',
      duration: '2 hrs',
      description:
        'Golden hour reflection over the confluence. Sip clay cup masala chai in the soothing river breeze as daylight softens.',
      expense: '₹40 chai & snack • Auto: ₹100',
      imageUrl:
        'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
      placeId: 'naraj-barrage',
    },
  ],
  curatorsTip:
    'Autos accept UPI QR codes readily in Cuttack, but keep ₹100 in cash notes for riverside street chai stalls and temple prasad.',
};
