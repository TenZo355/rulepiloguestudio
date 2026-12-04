/* ============================================================
   PIXIEDRIVE STUDIO — EDIT THIS FILE (prices, socials, admins)
   ============================================================ */
window.PIXIE_CONFIG = {
  studioName: 'PixieDrive Studio',
  tagline: 'Convocation · Engagement · Events',

  /* 1) Firebase  →  Project settings → Your apps → Web app → copy config */
 firebase: {
  apiKey: 'AIzaSyAnOmhrE4nWcA46l3-eFDjUiOIVvPGZziU',
  authDomain: 'rulepiloguestudio.firebaseapp.com',
  projectId: 'rulepiloguestudio',
  storageBucket: 'rulepiloguestudio.firebasestorage.app',
  messagingSenderId: '801564827094',
  appId: '1:801564827094:web:28b349367c08753ba69877'
},

  /* 2) OWNER admin emails (full access). Must ALSO be listed in firestore.rules.
        Extra admins can be added later from the Admin panel on the site. */
  adminEmails: ['tenzo.117013@gmail.com'],

  /* 3) Contact — WhatsApp number in international format, digits only (Malaysia = 60…) */
  whatsapp: '60103610541',
  social: {
    instagram: 'https://instagram.com/_mhdfkhrl_',
    threads: 'https://www.threads.com/@_mhdfkhrl_',
    whatsapp: 'https://wa.me/60103610541'
  },
  email: '',

  /* Optional: a Google Calendar "Appointment schedule" booking page URL.
     If set, a "Pick a slot in my calendar" button appears in the booking form. */
  googleAppointmentUrl: '',

  timezone: 'Asia/Kuala_Lumpur',
  startTimes: ['07:00','08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'],

  /* Pricing (RM). kind: fixed | pax (price per person by group size) | hourly (price × hours) */
  pricing: [
    {
      id: 'post', name: 'Post-Convocation', blurb: 'Portraits with your robe, family & friends.',
      packages: [
        { id: 'post-1', label: '1 Hour', price: 150, hours: 1, kind: 'fixed' },
        { id: 'post-2', label: '2 Hours', price: 250, hours: 2, kind: 'fixed' }
      ],
      addons: [{ id: 'urgent', label: 'Urgent edit (24–48 hrs)', price: 50 }]
    },
    {
      id: 'pre', name: 'Pre-Convocation', blurb: 'Rehearsal-day shoots with your group.',
      packages: [
        { id: 'pre-unl', label: 'Unlimited shots', note: 'Per person · 1–4 pax RM70 · 5–8 pax RM65 · 9+ pax RM55', hours: 1, kind: 'pax',
          tiers: [[1, 4, 70], [5, 8, 65], [9, 99, 55]] },
        { id: 'pre-2', label: 'Hour-limited · 2 Hours', price: 250, hours: 2, kind: 'fixed' },
        { id: 'pre-4', label: 'Hour-limited · 4 Hours', price: 350, hours: 4, kind: 'fixed' }
      ],
      addons: []
    },
    {
      id: 'engage', name: 'Engagement', blurb: 'Full coverage for your engagement day.',
      packages: [{ id: 'eng-in', label: 'Full coverage · Indoor · 4 Hours', price: 300, hours: 4, kind: 'fixed' }],
      addons: [{ id: 'outdoor', label: 'Outdoor location', price: 100 }]
    },
    {
      id: 'event', name: 'Events', blurb: 'Informal or formal — gatherings, launches, dinners.',
      packages: [{ id: 'evt', label: 'Event coverage · per hour', price: 100, hours: 1, kind: 'hourly' }],
      addons: []
    }
  ],

  /* Terms & Conditions — edit freely to match your real policy */
  terms: [
    ['Booking & deposit', 'A booking is confirmed only after the photographer confirms the slot and a deposit (suggested: 30% of the package) is received. The balance is due on or before the shoot day.'],
    ['Payment', 'Payment by bank transfer or e-wallet. Edited photos are released after full payment is received.'],
    ['Rescheduling', 'You may reschedule once, free of charge, with at least 3 days’ notice, subject to availability. Later changes may be treated as a new booking.'],
    ['Cancellation', 'Cancellations with less than 48 hours’ notice, or no-shows, forfeit the deposit.'],
    ['Lateness', 'The session clock starts at the booked time. Late arrival shortens the session and does not extend it.'],
    ['Weather & venue', 'For outdoor shoots, we will reschedule in case of heavy rain or unsafe conditions. Venue permits or entry fees are the client’s responsibility.'],
    ['Extra time & travel', 'Additional time is charged at the package’s hourly rate where available. Locations outside the agreed area may incur a travel fee, quoted beforehand.'],
    ['Delivery', 'Standard delivery of edited photos is within 7–14 days via your private online gallery. Urgent edit (+RM50) is delivered within 24–48 hours of the shoot.'],
    ['Editing & selection', 'Photos are professionally colour-graded and retouched lightly. Heavy retouching or extra edits can be requested at an additional fee. Unedited RAW files are not provided.'],
    ['Usage & copyright', 'The photographer retains copyright. You receive a personal, non-commercial licence to print and share. Commercial use requires written permission.'],
    ['Portfolio & social media', 'We may feature selected photos in our portfolio and on social media. Tell us before the shoot if you prefer your photos not be shared.'],
    ['Gallery access & backup', 'Online galleries are kept for a limited period. Please download and back up your photos promptly. We are not liable for loss after the gallery expires.'],
    ['Group size & conduct', 'Group size must match the booked package. Please be respectful to the team, venue and other graduates.'],
    ['Liability', 'In the unlikely event of equipment failure, illness or an emergency, we will offer a reschedule or refund of amounts paid, which is our full liability.']
  ]
};
