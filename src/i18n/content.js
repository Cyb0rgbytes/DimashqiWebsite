/**
 * Bilingual content for Al Dimashqi Restaurant.
 * Every user-facing string lives here as { ar, en } so the language toggle
 * never has to touch component code.
 */

export const BRAND = {
  ar: { name: 'مطعم الدمشقي', short: 'الدمشقي' },
  en: { name: 'Al Dimashqi Restaurant', short: 'Al Dimashqi' },
}

export const FACTS = {
  phone: '026422220',
  phoneHref: 'tel:+9712642222',
  phoneDisplay: '02 642 2220',
  plusCode: 'F96H+CF Abu Dhabi',
  mapQuery: 'F96H%2BCF+Abu+Dhabi',
  address: {
    ar: 'شارع المطار — المنهل — W15 02 — أبوظبي',
    en: 'Airport Rd — Al Manhal — W15 02 — Abu Dhabi',
  },
  hours: {
    ar: 'كل يوم من ٨ صباحاً حتى ٢ فجراً',
    en: 'Every day from 8AM until 2AM',
  },
  // Arabic strings avoid bare en-dashes between numerals: in an RTL line the
  // dash is bidi-neutral and flips the range to read "٢–٨". Words instead.
  hoursShort: { ar: 'من ٨ ص حتى ٢ ف', en: '8AM — 2AM' },
}

/** Every nav entry is a real route: `id` doubles as the section element id. */
export const NAV = [
  { id: 'home', path: '/', ar: 'الرئيسية', en: 'Home' },
  { id: 'story', path: '/story', ar: 'حكايتنا', en: 'Our Story' },
  { id: 'highlights', path: '/highlights', ar: 'مميزاتنا', en: 'Highlights' },
  { id: 'gallery', path: '/gallery', ar: 'من مطبخنا', en: 'From Our Kitchen' },
  { id: 'menu', path: '/menu', ar: 'قائمة الطعام', en: 'Menu' },
  { id: 'experience', path: '/experience', ar: 'التجربة', en: 'Experience' },
  { id: 'visit', path: '/visit', ar: 'زورونا', en: 'Visit Us' },
]

export const UI = {
  langToggle: { ar: 'English', en: 'العربية' },
  callUs: { ar: 'اتصل بنا', en: 'Call Us' },
  reserve: { ar: 'احجز طاولتك', en: 'Reserve a Table' },
  viewMenu: { ar: 'تصفح القائمة', en: 'View the Menu' },
  directions: { ar: 'الاتجاهات', en: 'Get Directions' },
  scroll: { ar: 'اكتشف المزيد', en: 'Discover more' },
  openNow: { ar: 'مفتوح الآن', en: 'Open now' },
  closedNow: { ar: 'مغلق حالياً', en: 'Closed now' },
  close: { ar: 'إغلاق', en: 'Close' },
  prev: { ar: 'السابق', en: 'Previous' },
  next: { ar: 'التالي', en: 'Next' },
  menuPage: { ar: 'صفحة', en: 'Page' },
  tapToZoom: { ar: 'اضغط للتكبير', en: 'Tap to zoom' },
  copyright: {
    ar: 'جميع الحقوق محفوظة — مطعم الدمشقي، أبوظبي',
    en: 'All rights reserved — Al Dimashqi Restaurant, Abu Dhabi',
  },
}

export const HERO = {
  eyebrow: { ar: 'أبوظبي — شارع المطار', en: 'Abu Dhabi — Airport Road' },
  title: { ar: 'مطعم الدمشقي', en: 'Al Dimashqi' },
  subtitle: { ar: 'نكهة الشام على أصولها', en: 'The Taste of Damascus, Served Royally' },
  body: {
    ar: 'من قلب دمشق القديمة إلى مائدتك في أبوظبي — فطور شامي، مشاوٍ على الفحم، حلويات وقهوة عربية تُقدَّم بضيافةٍ ملكية من الصباح حتى آخر الليل.',
    en: 'From the heart of old Damascus to your table in Abu Dhabi — Levantine breakfasts, charcoal grills, desserts and Arabic coffee, served with royal hospitality from morning until the small hours.',
  },
}

/** Home-page cards that lead to each inner page. */
export const EXPLORE = {
  eyebrow: { ar: 'تصفّح الموقع', en: 'Explore the Site' },
  title: { ar: 'من أين تبدأ؟', en: 'Where Would You Like to Begin?' },
  body: {
    ar: 'كل قسم له صفحته الخاصة — اختر ما يعنيك وسننقلك إليه مباشرة.',
    en: 'Every section has a page of its own — pick what interests you and we will take you straight there.',
  },
  cards: [
    {
      id: 'story',
      icon: 'BookOpen',
      title: { ar: 'حكايتنا', en: 'Our Story' },
      body: { ar: 'من أزقة دمشق القديمة إلى مائدتك في أبوظبي.', en: 'From the alleys of old Damascus to your table in Abu Dhabi.' },
    },
    {
      id: 'highlights',
      icon: 'Sparkles',
      title: { ar: 'مميزاتنا', en: 'Highlights' },
      body: { ar: 'قهوة عربية، حلويات شامية، وتشكيلة شاي مميزة.', en: 'Arabic coffee, Levantine sweets and a fine tea selection.' },
    },
    {
      id: 'gallery',
      icon: 'Images',
      title: { ar: 'من مطبخنا', en: 'From Our Kitchen' },
      body: { ar: 'صور أطباقنا كما تصل إلى الطاولة تماماً.', en: 'Our dishes photographed exactly as they reach the table.' },
    },
    {
      id: 'menu',
      icon: 'UtensilsCrossed',
      title: { ar: 'قائمة الطعام', en: 'The Menu' },
      body: { ar: 'القائمة كاملة بالعربية والإنجليزية، صفحة صفحة.', en: 'The complete menu in Arabic and English, page by page.' },
    },
    {
      id: 'experience',
      icon: 'ConciergeBell',
      title: { ar: 'التجربة', en: 'The Experience' },
      body: { ar: 'الخدمة والأجواء ووسائل الدفع ومواقف السيارات.', en: 'Service, atmosphere, payments and parking.' },
    },
    {
      id: 'visit',
      icon: 'MapPin',
      title: { ar: 'زورونا', en: 'Visit Us' },
      body: { ar: 'العنوان والخريطة وساعات العمل ورقم الهاتف.', en: 'Address, map, opening hours and phone number.' },
    },
  ],
}

export const MARQUEE = {
  ar: ['قهوة عربية', '✦', 'حلويات شامية', '✦', 'شاي على الأصول', '✦', 'فطور دمشقي', '✦', 'مشاوٍ على الفحم', '✦', 'مأكولات ليلية', '✦'],
  en: ['Arabic Coffee', '✦', 'Levantine Sweets', '✦', 'Fine Tea Selection', '✦', 'Damascene Breakfast', '✦', 'Charcoal Grills', '✦', 'Late-Night Food', '✦'],
}

export const STORY = {
  eyebrow: { ar: 'حكايتنا', en: 'Our Story' },
  title: { ar: 'من دمشق … بكل الحب', en: 'From Damascus, With Love' },
  paragraphs: {
    ar: [
      'وُلدت وصفاتنا في أزقة دمشق القديمة، حيث رائحة الهيل تتسلل من المقاهي ويُخبز العجين على الحجر منذ الفجر. نقلنا تلك التفاصيل كما هي إلى أبوظبي: نفس التوابل، نفس الصبر على النار، ونفس الكرم الذي لا يعرف نصف مقدار.',
      'في مطعم الدمشقي، الضيافة ليست خدمة — بل طقس. صحون المازة تُرصّ بعناية، والشاي يُصب من علوٍّ ليرغي، والقهوة تُقدَّم في فناجين تليق بالمناسبة. أجواء هادئة وأنيقة تناسب العائلة والأصدقاء والجالس وحده مع فنجانه.',
    ],
    en: [
      'Our recipes were born in the alleys of old Damascus, where cardamom drifts out of the coffee houses and dough has been baked on stone since before sunrise. We carried those details to Abu Dhabi untouched: the same spice blends, the same patience over the fire, and the same generosity that never learned to measure by halves.',
      'At Al Dimashqi, hospitality is not a service — it is a ritual. Mezze plates are arranged with care, tea is poured from a height until it foams, and coffee arrives in cups that suit the occasion. A calm, elegant setting made for families, for friends, and for anyone sitting alone with a good cup.',
    ],
  },
  badge: { ar: 'دمشق', en: 'Damascus' },
}

export const HIGHLIGHTS = {
  eyebrow: { ar: 'ما يميّزنا', en: 'What Sets Us Apart' },
  title: { ar: 'ثلاثة أسباب للعودة', en: 'Three Reasons to Return' },
  items: [
    {
      key: 'coffee',
      image: '5.jpg',
      title: { ar: 'قهوة عربية فاخرة', en: 'Great Coffee' },
      body: {
        ar: 'محمّصة على مهل ومطحونة عند الطلب، تُغلى في الركوة وتُقدَّم بالهيل — فنجان يستحق الجلسة كاملة.',
        en: 'Slow-roasted and ground to order, brewed in the traditional rakwah and served with cardamom — a cup worth staying for.',
      },
    },
    {
      key: 'dessert',
      image: '16.jpg',
      title: { ar: 'حلويات شامية', en: 'Great Dessert' },
      body: {
        ar: 'من البوظة العربية المطاطية إلى الكنافة والقطايف — حلوياتنا تُحضَّر يومياً بالسمن البلدي والفستق الحلبي.',
        en: 'From stretchy Arabic ice cream to kunafa and qatayef — our sweets are made fresh daily with ghee and Aleppo pistachio.',
      },
    },
    {
      key: 'tea',
      image: 'tea.jpg',
      title: { ar: 'تشكيلة شاي مميزة', en: 'Great Tea Selection' },
      body: {
        ar: 'شاي أحمر بالنعناع، زهورات، ميرمية ويانسون — يُقدَّم في كؤوس مذهّبة على الجمر ليبقى ساخناً حتى آخر رشفة.',
        en: 'Black tea with mint, zhourat, sage and anise — served in gilded glasses over embers so it stays hot to the final sip.',
      },
    },
  ],
}

export const GALLERY = {
  eyebrow: { ar: 'من مطبخنا', en: 'From Our Kitchen' },
  title: { ar: 'مائدة تُشبه الشام', en: 'A Table That Looks Like Damascus' },
  note: { ar: 'اضغط على أي صورة للتكبير', en: 'Tap any photo to enlarge' },
  items: [
    { image: '7.jpg', title: { ar: 'صحن الفطور الشامي', en: 'Damascene Breakfast Platter' }, tag: { ar: 'فطور', en: 'Breakfast' } },
    { image: '1.jpg', title: { ar: 'فتّة وحمّص بالزيت', en: 'Hummus & Fatteh' }, tag: { ar: 'مازة', en: 'Mezze' } },
    { image: '2.jpg', title: { ar: 'فتوش بالرمّان', en: 'Fattoush with Pomegranate' }, tag: { ar: 'سلطات', en: 'Salads' } },
    // Storefront shot — anchor the crop high so the الدمشقي sign stays in frame.
    { image: '3.jpg', focus: 'center top', title: { ar: 'فطاير السبانخ والجبنة', en: 'Spinach & Cheese Fatayer' }, tag: { ar: 'من الفرن', en: 'From the Oven' } },
    { image: '6.jpg', title: { ar: 'شاورما دمشقية', en: 'Damascene Shawarma' }, tag: { ar: 'مشاوٍ', en: 'Grills' } },
    { image: '8.jpg', title: { ar: 'دجاج بروستد مقرمش', en: 'Crispy Broasted Chicken' }, tag: { ar: 'وجبات', en: 'Mains' } },
    { image: '4.jpg', title: { ar: 'سلطة خضراء طازجة', en: 'Fresh Garden Salad' }, tag: { ar: 'نباتي', en: 'Vegetarian' } },
    { image: '5.jpg', title: { ar: 'قهوة على الأصول', en: 'Coffee, The Old Way' }, tag: { ar: 'مشروبات', en: 'Drinks' } },
    { image: '9.jpg', title: { ar: 'عجيننا يُخبز يومياً', en: 'Our Dough, Baked Daily' }, tag: { ar: 'المخبز', en: 'Bakery' } },
  ],
}

export const MENU = {
  eyebrow: { ar: 'قائمة الطعام', en: 'The Menu' },
  title: { ar: 'تصفّح قائمتنا كاملة', en: 'Browse the Full Menu' },
  body: {
    ar: 'من المقبّلات والسلطات إلى الأطباق الرئيسية والحلويات والمشروبات — قائمتنا كاملة بالعربية والإنجليزية.',
    en: 'From appetisers and salads to main courses, desserts and drinks — our complete menu in Arabic and English.',
  },
  pages: [
    { image: '17.jpg', title: { ar: 'المقبّلات الباردة', en: 'Cold Appetisers' } },
    { image: '11.jpg', title: { ar: 'السلطات', en: 'Salads' } },
    { image: '12.jpg', title: { ar: 'أطباق الحفلات', en: 'Party Dishes' } },
    { image: '13.jpg', title: { ar: 'الأطباق الرئيسية', en: 'Main Dishes' } },
    { image: '15.jpg', title: { ar: 'الأطباق الرئيسية', en: 'Main Courses' } },
    { image: '10.jpg', title: { ar: 'الوجبات', en: 'Meals' } },
    { image: '14.jpg', title: { ar: 'المشاوي والفطائر', en: 'Shawarma & Pastries' } },
    { image: '16.jpg', title: { ar: 'الحلويات', en: 'Desserts' } },
    { image: '18.jpg', title: { ar: 'المشروبات الساخنة والعصائر', en: 'Hot Drinks & Juices' } },
  ],
}

export const EXPERIENCE = {
  eyebrow: { ar: 'التجربة', en: 'The Experience' },
  title: { ar: 'كل ما تحتاج معرفته', en: 'Everything You Need to Know' },
  body: {
    ar: 'من طريقة الطلب إلى الأجواء ووسائل الدفع — إليك تفاصيل الزيارة كاملة.',
    en: 'From how you order to the atmosphere and the way you pay — here are the full details of your visit.',
  },
  groups: [
    {
      key: 'service',
      icon: 'Bike',
      title: { ar: 'خيارات الخدمة', en: 'Service Options' },
      items: [
        { ar: 'توصيل بدون تلامس', en: 'No-contact delivery' },
        { ar: 'خدمة التوصيل', en: 'Delivery' },
        { ar: 'الطلب من السيارة', en: 'Drive-through' },
        { ar: 'خدمات داخل المطعم', en: 'On-site services' },
        { ar: 'طلبات خارجية', en: 'Takeaway' },
        { ar: 'تناول الطعام في المطعم', en: 'Dine-in' },
      ],
    },
    {
      key: 'popular',
      icon: 'Star',
      title: { ar: 'الأكثر رواجاً', en: 'Popular For' },
      items: [
        { ar: 'الفطور', en: 'Breakfast' },
        { ar: 'الغداء', en: 'Lunch' },
        { ar: 'العشاء', en: 'Dinner' },
        { ar: 'الجلوس منفرداً', en: 'Solo dining' },
      ],
    },
    {
      key: 'offerings',
      icon: 'UtensilsCrossed',
      title: { ar: 'ما نقدّمه', en: 'Offerings' },
      items: [
        { ar: 'بوفيه مفتوح', en: 'All you can eat' },
        { ar: 'قهوة', en: 'Coffee' },
        { ar: 'وجبات الساعات السعيدة', en: 'Happy-hour food' },
        { ar: 'مأكولات ليلية', en: 'Late-night food' },
        { ar: 'أطباق عضوية', en: 'Organic dishes' },
        { ar: 'وجبات سريعة', en: 'Quick bite' },
        { ar: 'أطباق صغيرة', en: 'Small plates' },
        { ar: 'خيارات نباتية صرفة', en: 'Vegan options' },
        { ar: 'خيارات نباتية', en: 'Vegetarian options' },
      ],
    },
    {
      key: 'dining',
      icon: 'ConciergeBell',
      title: { ar: 'خيارات تناول الطعام', en: 'Dining Options' },
      items: [
        { ar: 'الفطور', en: 'Breakfast' },
        { ar: 'البرانش', en: 'Brunch' },
        { ar: 'الغداء', en: 'Lunch' },
        { ar: 'العشاء', en: 'Dinner' },
        { ar: 'خدمات التموين', en: 'Catering' },
        { ar: 'الحلويات', en: 'Dessert' },
        { ar: 'أماكن جلوس', en: 'Seating' },
        { ar: 'خدمة الطاولات', en: 'Table service' },
      ],
    },
    {
      key: 'atmosphere',
      icon: 'Sparkles',
      title: { ar: 'الأجواء', en: 'Atmosphere' },
      items: [
        { ar: 'أجواء عادية', en: 'Casual' },
        { ar: 'دافئة ومريحة', en: 'Cosy' },
        { ar: 'هادئة', en: 'Quiet' },
        { ar: 'عصرية', en: 'Trendy' },
        { ar: 'راقية', en: 'Upmarket' },
      ],
    },
    {
      key: 'crowd',
      icon: 'Users',
      title: { ar: 'الزوّار', en: 'Crowd' },
      items: [
        { ar: 'المجموعات', en: 'Groups' },
        { ar: 'السيّاح', en: 'Tourists' },
        { ar: 'طلاب الجامعات', en: 'University students' },
      ],
    },
    {
      key: 'planning',
      icon: 'CalendarCheck',
      title: { ar: 'التخطيط للزيارة', en: 'Planning' },
      items: [
        { ar: 'يُنصح بالحجز للبرانش', en: 'Brunch reservations recommended' },
        { ar: 'يقبل الحجوزات', en: 'Accepts reservations' },
      ],
    },
    {
      key: 'payments',
      icon: 'CreditCard',
      title: { ar: 'وسائل الدفع', en: 'Payments' },
      items: [
        { ar: 'بطاقات ائتمانية', en: 'Credit cards' },
        { ar: 'بطاقات مدين', en: 'Debit cards' },
        { ar: 'الدفع عبر الجوال NFC', en: 'NFC mobile payments' },
      ],
    },
    {
      key: 'children',
      icon: 'Baby',
      title: { ar: 'الأطفال', en: 'Children' },
      items: [
        { ar: 'مناسب للأطفال', en: 'Good for kids' },
        { ar: 'كراسي مرتفعة', en: 'High chairs' },
        { ar: 'قائمة طعام للأطفال', en: "Kids' menu" },
      ],
    },
    {
      key: 'parking',
      icon: 'CircleParking',
      title: { ar: 'مواقف السيارات', en: 'Parking' },
      items: [
        { ar: 'مواقف مجانية في الشارع', en: 'Free of charge street parking' },
        { ar: 'موقف مدفوع', en: 'Paid parking lot' },
        { ar: 'مواقف مدفوعة في الشارع', en: 'Paid street parking' },
        { ar: 'مواقف وفيرة', en: 'Plenty of parking' },
      ],
    },
  ],
}

export const VISIT = {
  eyebrow: { ar: 'زورونا', en: 'Visit Us' },
  title: { ar: 'نراكم على الطاولة', en: 'We’ll See You at the Table' },
  body: {
    ar: 'أبوابنا مفتوحة كل يوم من الثامنة صباحاً حتى الثانية فجراً. للحجز أو الطلب، اتصلوا بنا مباشرة.',
    en: 'Our doors are open every day from 8AM until 2AM. To reserve or order, give us a call.',
  },
  cards: {
    address: { ar: 'العنوان', en: 'Address' },
    hours: { ar: 'ساعات العمل', en: 'Opening Hours' },
    phone: { ar: 'الهاتف', en: 'Phone' },
    plusCode: { ar: 'الرمز الموقعي', en: 'Plus Code' },
  },
}
