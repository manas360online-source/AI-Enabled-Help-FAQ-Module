
import { KnowledgeBase, QuickTopic, Therapist, SoundTrack } from './types';

export const MANAS360_KB: KnowledgeBase = {
  version: "1.0",
  last_updated: "2026-01-22",
  categories: [
    {
      id: "getting-started",
      name: "Getting Started",
      icon: "🚀",
      faqs: [
        { q: "What is MANAS360?", a: "MANAS360 is India's comprehensive digital mental health platform connecting you with verified therapists, psychiatrists, and wellness coaches. We offer video sessions, chat support, AI mood tracking, and 24/7 crisis assistance in Hindi, English, Kannada, Telugu, and Tamil." },
        { q: "How do I create an account?", a: "1. Visit manas360.com or download the app\n2. Click 'Sign Up'\n3. Enter your email/phone and create a password\n4. Verify via OTP\n5. Complete a brief mood assessment (optional but recommended)\n6. You're ready to explore!" },
        { q: "Is MANAS360 available in my language?", a: "Yes! MANAS360 supports English, Hindi, Kannada, Telugu, and Tamil. You can change your language preference in Settings → Language." }
      ]
    },
    {
      id: "booking-sessions",
      name: "Booking Sessions",
      icon: "📅",
      faqs: [
        { q: "How do I book a therapy session?", a: "1. Go to 'Find Therapist' or browse recommended matches\n2. View therapist profiles, specializations, and reviews\n3. Select a therapist and click 'Book Session'\n4. Choose an available date and time slot\n5. Complete payment via UPI, card, or wallet\n6. You'll receive confirmation via email and SMS" },
        { q: "Can I choose my therapist?", a: "Absolutely! You can browse all available therapists, filter by specialization (anxiety, depression, relationships, etc.), language, gender preference, and price range. Our AI also suggests matches based on your assessment." },
        { q: "How long is each session?", a: "Standard therapy sessions are 50 minutes. Some coaches offer 30-minute check-ins. Session duration is displayed on the booking page." }
      ]
    },
    {
      id: "cancellation-refunds",
      name: "Cancellations & Refunds",
      icon: "💰",
      faqs: [
        { q: "What is your cancellation policy?", a: "Our cancellation policy is based on timing:\n• 24+ hours before: 100% refund\n• 12-24 hours: 75% refund\n• 4-12 hours: 50% refund\n• Less than 4 hours: No refund (but 50% session credit as one-time courtesy)\n\nFull policy: manas360.com/cancellation-refund-policy" },
        { q: "How do I cancel a session?", a: "1. Go to 'My Appointments'\n2. Find your upcoming session\n3. Click 'Cancel'\n4. Choose refund to payment method OR session credit\n5. Confirm cancellation\n\nYou'll receive confirmation within 15 minutes." },
        { q: "How long do refunds take?", a: "Refund timeline depends on payment method:\n• UPI: 3-5 working days\n• Debit Card: 5-7 working days\n• Credit Card: 7-10 working days\n• Wallets: 1-3 working days\n\nWe initiate refunds within 48 hours of cancellation." }
      ]
    },
    {
      id: "pricing-plans",
      name: "Pricing & Plans",
      icon: "💳",
      faqs: [
        { q: "How much does MANAS360 cost?", a: "MANAS360 offers flexible pricing:\n\n**Free Tier:**\n• 3 AI chat conversations/day\n• Basic mood tracking\n• Crisis resources\n\n**Premium (₹299/month):**\n• Unlimited AI chat\n• Advanced mood analytics\n• Sound therapy library\n• Priority booking\n\n**Sessions (pay-per-use):**\n• Therapy: ₹800-2000/session\n• Psychiatry: ₹1000-3000/session\n• Coaching: ₹500-1500/session\n\n**Packages:**\n• 4 Sessions: Save 20%\n• 8 Sessions: Save 25%" }
      ]
    },
    {
      id: "crisis-support",
      name: "Crisis Support",
      icon: "🆘",
      faqs: [
        { q: "What if I'm in crisis?", a: "If you're having thoughts of self-harm or suicide:\n\n🆘 **Immediate Help:**\n• AASRA: 91-9820466726 (24/7)\n• Vandrevala Foundation: 1860-2662-345 (24/7)\n• iCall: 9152987821 (Mon-Sat, 8am-10pm)\n\n**In the app:**\n• Tap the 🆘 Crisis button (always visible)\n• You'll be connected to resources immediately\n\nYou are not alone. Help is available." }
      ]
    }
  ]
};

export const QUICK_TOPICS: QuickTopic[] = [
  { icon: '📅', label: 'Book a Session', query: 'How do I book a therapy session?' },
  { icon: '💰', label: 'Refund Policy', query: 'What is your cancellation and refund policy?' },
  { icon: '💳', label: 'Pricing', query: 'How much does MANAS360 cost?' },
  { icon: '🔒', label: 'Privacy', query: 'Is my data safe and private?' },
  { icon: '📹', label: 'Video Help', query: 'How do video sessions work?' },
  { icon: '🆘', label: 'Crisis Support', query: 'What if I am in crisis and need immediate help?' },
];

export const THERAPISTS: Therapist[] = [
  {
    id: "1",
    name: "Dr. Ananya Sharma",
    title: "Clinical Psychologist",
    photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200&h=200",
    specializations: ["Anxiety", "Depression", "CBT"],
    experience: 12,
    languages: ["English", "Hindi"],
    fees: 1500,
    rating: 4.9,
    reviewCount: 124,
    isVerified: true,
    gender: "Female",
    reviews: [
      { id: "r1", user: "Siddharth M.", rating: 5, comment: "Extremely helpful session. Felt very heard.", date: "2024-01-15" }
    ]
  },
  {
    id: "2",
    name: "Dr. Rahul Verma",
    title: "Senior Psychiatrist",
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=200&h=200",
    specializations: ["ADHD", "Bipolar Disorder", "Insomnia"],
    experience: 15,
    languages: ["English", "Hindi", "Punjabi"],
    fees: 2000,
    rating: 4.8,
    reviewCount: 89,
    isVerified: true,
    gender: "Male",
    reviews: []
  },
  {
    id: "3",
    name: "Priya Lakshmi",
    title: "Relationship Counselor",
    photo: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=200&h=200",
    specializations: ["Relationships", "Marriage", "Grief"],
    experience: 8,
    languages: ["English", "Tamil", "Telugu"],
    fees: 1200,
    rating: 4.7,
    reviewCount: 210,
    isVerified: true,
    gender: "Female",
    reviews: []
  },
  {
    id: "4",
    name: "Karthik Raja",
    title: "Trauma & PTSD Expert",
    photo: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200&h=200",
    specializations: ["PTSD", "Trauma", "EMDR"],
    experience: 10,
    languages: ["English", "Kannada"],
    fees: 1800,
    rating: 4.9,
    reviewCount: 56,
    isVerified: true,
    gender: "Male",
    reviews: []
  },
  {
    id: "5",
    name: "Dr. Megha Rao",
    title: "Adolescent Psychologist",
    photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=200&h=200",
    specializations: ["Teen Issues", "Stress", "Academic Anxiety"],
    experience: 6,
    languages: ["English", "Marathi", "Hindi"],
    fees: 900,
    rating: 4.6,
    reviewCount: 45,
    isVerified: true,
    gender: "Female",
    reviews: []
  }
];

export const SOUND_TRACKS: SoundTrack[] = [
  {
    id: 's1',
    name: 'Gentle Rain',
    icon: '🌧️',
    description: 'Soft summer rain in a lush garden.',
    duration: '60:00',
    category: 'Nature',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  {
    id: 's2',
    name: 'Tibetan Bowls',
    icon: '🥣',
    description: 'Resonant healing frequencies for meditation.',
    duration: '45:00',
    category: 'Meditation',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  {
    id: 's3',
    name: 'Deep Forest',
    icon: '🌲',
    description: 'Birds and rustling leaves from the Himalayas.',
    duration: '90:00',
    category: 'Nature',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
  {
    id: 's4',
    name: 'Ocean Breath',
    icon: '🌊',
    description: 'Rhythmic waves for anxiety relief.',
    duration: 'Infinity',
    category: 'Nature',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3'
  },
  {
    id: 's5',
    name: 'Focus White Noise',
    icon: '🎧',
    description: 'Continuous static to drown out distractions.',
    duration: 'Infinity',
    category: 'Focus',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3'
  }
];
