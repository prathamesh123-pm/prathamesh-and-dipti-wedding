import { FestivityEvent, WeddingDetails } from '../types/wedding';

export const ASSETS = {
  royalGardenBackdrop: '/src/assets/images/royal_garden_backdrop_1796617464617.jpg',
  venueGardenPavilion: '/src/assets/images/venue_garden_pavilion_1796617467283.jpg',
  coupleIllustration: '/assets/aistudio/1796186931159_a8cc167f.png',
};

export const WEDDING_DETAILS: WeddingDetails = {
  sanskritHeader: '|| शुभ विवाह ||',
  groomName: {
    en: 'PRATHAMESH MORE',
    mr: 'चि. प्रथमेश अजित मोरे',
  },
  groomParentsLine1: {
    en: 'Son of Ajit Pralhad More & Sunita Ajit More',
    mr: 'श्री. अजित प्रल्हाद मोरे व सौ. सुनीता अजित मोरे',
  },
  groomParentsLine2: {
    en: 'and Uma Ajit More',
    mr: 'आणि सौ. उमा अजित मोरे यांचे सुपुत्र',
  },
  brideName: {
    en: 'DIPTI DIPAK SADASHIVE',
    mr: 'चि.सौ.कां. दिप्ती दिपक सदाशिवे',
  },
  brideParentsLine1: {
    en: 'Daughter of Dipak Bapu Sadashive',
    mr: 'श्री. दिपक बापू सदाशिवे व',
  },
  brideParentsLine2: {
    en: '& Suvarna Dipak Sadashive',
    mr: 'सौ. सुवर्णा दिपक सदाशिवे यांची सुकन्या',
  },
  weddingDate: {
    en: '27 December 2026',
    mr: '२७ डिसेंबर २०२६',
  },
  weddingDateIso: '2026-12-27T12:15:00+05:30',
  pherasTime: {
    en: '12:15 PM',
    mr: 'दुपारी १२:१५ वाजता',
  },
  venueName: {
    en: 'Sai Mangal Karyalay',
    mr: 'साई मंगल कार्यालय',
  },
  venueCity: {
    en: 'Burungwadi',
    mr: 'बुरुंगवाडी',
  },
  venueFull: {
    en: 'Sai Mangal Karyalay, Burungwadi',
    mr: 'साई मंगल कार्यालय, बुरुंगवाडी',
  },
  mapsShortUrl: 'https://maps.app.goo.gl/N12y2qsZc7xy2Rxg9',
  mapsEmbedQuery: 'Sai Mangal Karyalay, Burungwadi',
  haldiTime: {
    en: '10:00 AM',
    mr: 'सकाळी १०:०० वाजता',
  },
};

export const FESTIVITIES: FestivityEvent[] = [
  {
    id: 'haldi',
    name: {
      en: 'Haldi Ceremony',
      mr: 'हळद समारंभ',
    },
    subtitle: {
      en: 'Botanical Morning Blessings',
      mr: 'मंगलमय हळदी सोहळा',
    },
    date: {
      en: '27 December 2026',
      mr: '२७ डिसेंबर २०२६',
    },
    time: {
      en: '10:00 AM',
      mr: 'सकाळी १०:०० वाजता',
    },
    venue: {
      en: 'Sai Mangal Karyalay, Burungwadi',
      mr: 'साई मंगल कार्यालय, बुरुंगवाडी',
    },
    description: {
      en: 'Fragrant jasmine petals, white roses, gentle turmeric blessings, and joyful melodies beneath sunlit floral canopies.',
      mr: 'पांढरी गुलाबफुले, मोगऱ्याचा सुगंध आणि वडिलधाऱ्यांच्या शुभाशीर्वादासह मंगलमय हळदी समारंभ.',
    },
    motif: 'haldi',
  },
  {
    id: 'pheras',
    name: {
      en: 'Shubh Vivah & Pheras',
      mr: 'शुभ विवाह व सप्तपदी',
    },
    subtitle: {
      en: 'The Sacred Wedding Union',
      mr: 'मंगल परिणय मुहूर्त',
    },
    date: {
      en: '27 December 2026',
      mr: '२७ डिसेंबर २०२६',
    },
    time: {
      en: '12:15 PM',
      mr: 'दुपारी १२:१५ वाजता',
    },
    venue: {
      en: 'Sai Mangal Karyalay, Burungwadi',
      mr: 'साई मंगल कार्यालय, बुरुंगवाडी',
    },
    description: {
      en: 'Amidst Vedic chants, mangalashtak, and showering white petals, Prathamesh and Dipti take their sacred seven vows.',
      mr: 'वेदमंत्र, मंगलाष्टके आणि फुलांच्या वर्षावात प्रथमेश व दिप्ती यांचा शुभमंगल परिणय सोहळा.',
    },
    motif: 'pheras',
  },
];

export const UI_LABELS = {
  en: {
    brand: 'Prathamesh & Dipti',
    navSaveDate: 'Save the Date',
    navFestivities: 'Festivities',
    navVenue: 'Venue',
    daylight: 'Daylight',
    evening: 'Evening',
    bookOpening: 'Opening the Royal Wedding Album...',
    tapBook: 'Tap the Book to Open',
    withBlessings: 'With the Blessings of Our Families',
    groom: 'Groom',
    bride: 'Bride',
    welcomeQuote:
      '“Together with our families, we joyfully invite you to grace our Shubh Vivah, share in sacred traditions, and bless our journey into forever.”',
    haldiPrefix: 'Haldi',
    pherasPrefix: 'Pheras',
    royalProclamation: 'Royal Proclamation',
    saveTheDate: 'Save The Date',
    scrollUnrolled: 'The golden proclamation scroll is unrolled',
    scrollPullHint: 'Pull or tap the hanging golden tassel to unroll the scroll',
    scrollHeader: 'Shubh Vivah Patrika',
    auspiciousDate: 'Auspicious Wedding Date',
    sacredPheras: 'Sacred Pheras',
    weddingVenue: 'Wedding Venue',
    pullTassel: 'Pull Tassel Down to Unroll',
    rollUpTassel: 'Tap Tassel to Roll Up',
    countingMoments: 'Counting Every Sacred Moment',
    weddingCountdown: 'Wedding Countdown',
    dayArrived: 'Today is the Auspicious Wedding Day!',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
    addToGcal: 'Add to Google Calendar',
    saveIcs: 'Save .ICS',
    sacredCeremonies: 'Sacred Ceremonies',
    weddingFestivities: 'Wedding Festivities',
    festivitiesHint: 'Select a ceremony or swipe across to view the celebrations on 27 December 2026',
    dateLabel: 'Date',
    timeLabel: 'Time',
    venueLabel: 'Venue',
    venueDirectionsKicker: 'Venue & Directions',
    howToReach: 'How To Reach',
    reachSubtitle: 'Celebrate with us at Sai Mangal Karyalay, Burungwadi on 27 December 2026',
    directionsBtn: 'Directions (Google Maps)',
    thankYouTitle: 'Thank You for Being a Part of Our Celebration',
    thankYouBody:
      'Your presence, prayers, and warm blessings mean the world to the More & Sadashive families as Prathamesh and Dipti begin their sacred journey together.',
    replayBook: 'Close & Replay Wedding Book',
  },
  mr: {
    brand: 'प्रथमेश व दिप्ती',
    navSaveDate: 'निमंत्रण पत्रिका',
    navFestivities: 'कार्यक्रम',
    navVenue: 'स्थळ',
    daylight: 'दिवस',
    evening: 'संध्याकाळ',
    bookOpening: 'शुभमंगल निमंत्रण अल्बम उघडत आहे...',
    tapBook: 'पत्रिका उघडण्यासाठी क्लिक करा',
    withBlessings: 'परिवारातील वडिलधाऱ्यांच्या आशीर्वादाने',
    groom: 'वर',
    bride: 'वधू',
    welcomeQuote:
      '“आमच्या कुटुंबातर्फे आपल्याला शुभविवाह सोहळ्यास सस्नेह निमंत्रण. आपली स्नेहपूर्ण उपस्थिती आणि शुभाशीर्वाद आमच्यासाठी अत्यंत मोलाचे आहेत.”',
    haldiPrefix: 'हळद',
    pherasPrefix: 'सप्तपदी',
    royalProclamation: 'मंगल निमंत्रण',
    saveTheDate: 'तारीख जतन करा',
    scrollUnrolled: 'मंगल निमंत्रण पत्रिका उघडली आहे',
    scrollPullHint: 'निमंत्रण पत्रिका उघडण्यासाठी खालील सोनेरी गोंडा ओढा किंवा दाबा',
    scrollHeader: 'शुभ विवाह पत्रिका',
    auspiciousDate: 'शुभ विवाह दिनांक',
    sacredPheras: 'शुभ मुहूर्त (सप्तपदी)',
    weddingVenue: 'विवाह स्थळ',
    pullTassel: 'पत्रिका उघडण्यासाठी गोंडा खाली ओढा',
    rollUpTassel: 'पत्रिका बंद करण्यासाठी येथे दाबा',
    countingMoments: 'मंगल क्षणांची प्रतीक्षा',
    weddingCountdown: 'शुभ विवाहास उरलेला वेळ',
    dayArrived: 'आज शुभमंगल विवाह सोहळा संपन्न होत आहे!',
    days: 'दिवस',
    hours: 'तास',
    minutes: 'मिनिटे',
    seconds: 'सेकंद',
    addToGcal: 'गुगल कॅलेंडरमध्ये जतन करा',
    saveIcs: 'कॅलेंडर फाइल (.ICS)',
    sacredCeremonies: 'मंगल विधी',
    weddingFestivities: 'विवाह सोहळ्याचे कार्यक्रम',
    festivitiesHint: '२७ डिसेंबर २०२६ रोजी होणारे समारंभ पाहण्यासाठी कार्यक्रमावर क्लिक करा किंवा स्वाइप करा',
    dateLabel: 'दिनांक',
    timeLabel: 'वेळ',
    venueLabel: 'स्थळ',
    venueDirectionsKicker: 'स्थळ व मार्गदर्शक नकाशा',
    howToReach: 'विवाह स्थळी कसे पोहोचाल',
    reachSubtitle: '२७ डिसेंबर २०२६ रोजी साई मंगल कार्यालय, बुरुंगवाडी येथे आपली उपस्थिती प्रार्थनीय आहे',
    directionsBtn: 'दिशा पहा (Google Maps)',
    thankYouTitle: 'आमच्या आनंदोत्सवात सहभागी झाल्याबद्दल मनःपूर्वक धन्यवाद',
    thankYouBody:
      'प्रथमेश व दिप्ती यांच्या नवजीवनाची सुरुवात होताना आपली स्नेहपूर्ण उपस्थिती, प्रेम आणि शुभाशीर्वाद मोरे व सदाशिवे परिवारासाठी अनमोल आहेत.',
    replayBook: 'पत्रिका बंद करा व पुन्हा पहा',
  },
} as const;
