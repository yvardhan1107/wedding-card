export const WEDDING_INFO = {
  groom: {
    name: 'Dr. Keshav',
    title: 'Chiranjeevi',
    parents: 'Smt. Mamta Gupta & Shri Brajmohan Gupta',
    grandparents:
      'Grandson of Late Smt. Ramvilasi Devi & Late Shri Hiralal Gupta (Faridabad — Mahswa Wale)',
  },
  bride: {
    name: 'Dr. Manu',
    title: 'Saubhagyakankshini',
    parents: 'Smt. Sudha Tyagi & Shri Anil Tyagi',
    grandparents:
      'Granddaughter of Late Smt. Mamta & Late Shri Rameshchand Tyagi',
  },
  mainDateISO: '2026-12-07T10:00:00+05:30',
  mainDateDisplay: 'Monday, 07 December 2026',
  invocation: 'With the Divine Blessings of Shri Ganesh & Shri Kuthila Balaji',
  invitationNote:
    'In the joyous celebration of this sacred union — filled with the fragrance of sandalwood, the faith of vermilion, the warmth of flowers, and heartfelt devotion — we eagerly await your gracious presence to bless the couple.',
  hosts: {
    names: 'Dinesh Chand & Brajmohan Gupta',
    address: '1315, Sector-21D, Faridabad (Haryana)',
    phones: ['9971220097', '9982181840'],
    mapQuery: '1315+Sector+21D+Faridabad+Haryana',
  },
  venue: {
    name: 'The Grand Sapphire, Meerut',
    address:
      'Near IT Park, Ved Vyas Puri - Phase 1, Ansal Sushant City, Meerut (U.P.) 250002',
    mapQuery:
      'The+Grand+Sapphire+Ved+Vyas+Puri+Ansal+Sushant+City+Meerut+250002',
  },
  baraatNote:
    'The Baraat will depart from our residence (1315, Sector-21D, Faridabad) at 10:00 AM sharp on Monday, 06 December 2026 for The Grand Sapphire, Meerut.',
};

export const EVENTS = [
  {
    id: 'sangeet-day',
    day: 'Sunday, 06 Dec 2026',
    locationTag: 'meerut',
    locationName: 'The Grand Sapphire, Meerut',
    items: [
      {
        title: 'Shubh Lagn & Tika Sagai',
        time: '3:15 PM',
        description: 'Formal engagement rituals and sacred blessings.',
        calendarStart: '20261206T151500',
        calendarEnd: '20261206T173000',
      },
      {
        title: 'Sangeet Sandhya',
        time: '6:00 PM',
        description:
          'An evening of music, dance performances, and joyful celebration.',
        calendarStart: '20261206T180000',
        calendarEnd: '20261206T210000',
      },
      {
        title: 'Swaruchi Bhoj (Dinner)',
        time: '7:00 PM',
        description: 'Festive dinner served for all cherished guests.',
        calendarStart: '20261206T190000',
        calendarEnd: '20261206T220000',
      },
      {
        title: 'Bhaat',
        time: '10:00 PM onwards',
        description: 'Traditional maternal family ceremony and gifts.',
        calendarStart: '20261206T220000',
        calendarEnd: '20261206T233000',
      },
    ],
  },
  {
    id: 'wedding-day',
    day: 'Monday, 07 Dec 2026',
    locationTag: 'meerut',
    locationName: 'The Grand Sapphire, Meerut',
    highlight: true,
    items: [
      {
        title: 'Phoolon Ki Holi (Haldi)',
        time: '10:00 AM',
        description:
          'A joyful floral Haldi celebration filled with petals, turmeric, and blessings.',
        calendarStart: '20261207T100000',
        calendarEnd: '20261207T130000',
      },
      {
        title: 'Ghurchadhi',
        time: '5:00 PM',
        description:
          'The groom’s royal procession before heading to the wedding mandap.',
        calendarStart: '20261207T170000',
        calendarEnd: '20261207T190000',
      },
      {
        title: 'Swaruchi Bhoj (Wedding Feast)',
        time: '7:00 PM',
        description: 'Grand wedding dinner.',
        calendarStart: '20261207T190000',
        calendarEnd: '20261207T223000',
      },
      {
        title: 'Panigrahan Sanskar (Wedding Ceremony)',
        time: 'As per Shubh Lagn',
        description:
          'The sacred Vedic wedding ceremony uniting Dr. Keshav & Dr. Manu.',
        calendarStart: '20261207T210000',
        calendarEnd: '20261208T020000',
      },
    ],
  },
];

export const FAMILY_GROUPS = [
  {
    title: 'Uttarakankshi (With Warm Regards)',
    members: ['Dinesh – Mithlesh', 'Avadh bihari – Rekha', 'Banwari – Surekha'],
  },
  {
    title: 'Darshanabhilashi (Eagerly Awaiting You)',
    members: [
      'Ramcharan',
      'Antulal',
      'Prabhudayal',
      'Suresh',
      'Mahendra',
      'Purushottam',
      'Laxmikant',
      'Mukesh',
      'Arvind & the entire goyanka Family',
    ],
  },
  {
    title: 'Nanihal Paksh (Maternal Family)',
    members: ['Niranjan', 'Ghanshyam – Anita', 'Manoj – Rekha'],
  },
  {
    title: 'Vishesh Aagrah (Special Request)',
    members: [
      'Savitri – Rameshchand Ji',
      'Prem – Rajendra Ji',
      'Sunita – Sunil Ji',
      'Diksha – Deepak Ji',
      'Shefali – Anubhav Ji',
    ],
  },
  {
    title: 'Swagatatur (Welcoming You)',
    members: [
      'Amit – Ruby',
      'Shubham – Muskan',
      'Devesh – Antima',
      'Sumit',
      'Sudhanshu',
      'Khushi',
      'Nikita',
    ],
  },
  {
    title: 'Pratishthan (Family Establishments)',
    members: [
      'M.D. Pharma (Pratapnagar, Jaipur)',
      'Sudhanshu Medicose (Gangapur City)',
      'Aayu Fashion Rental (Gangapur City)',
    ],
  },
];

export const KIDS_INVITE = {
  heading: 'A Special Invite From the Little Ones',
  quote: '“Please definitely come to our Chacha & Mama’s wedding!”',
  names: [
    'Nirbhik',
    'Pankhudi',
    'Shrinika',
    'Aarush',
    'Tansh',
    'Darshik',
    'Mihir',
    'Neer',
    'Vedaksh',
    'Prince',
    'Gargi',
  ],
};
