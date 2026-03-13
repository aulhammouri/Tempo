export type Category = {
  id: string;
  label: string;
  icon: string;
  count: number;
};

export type Ad = {
  id: string;
  title: string;
  price: number;
  currency: string;
  location: string;
  category: string;
  timeAgo: string;
  image: string;
  images: string[];
  description: string;
  seller: {
    name: string;
    avatar: string;
    phone: string;
    rating: number;
    memberSince: string;
    adsCount: number;
  };
  saved?: boolean;
  featured?: boolean;
};

export const categories: Category[] = [
  { id: "all", label: "الكل", icon: "🏠", count: 1240 },
  { id: "cars", label: "سيارات", icon: "🚗", count: 342 },
  { id: "real-estate", label: "عقارات", icon: "🏢", count: 218 },
  { id: "electronics", label: "إلكترونيات", icon: "📱", count: 456 },
  { id: "furniture", label: "أثاث", icon: "🛋️", count: 189 },
  { id: "clothes", label: "ملابس", icon: "👗", count: 124 },
  { id: "jobs", label: "وظائف", icon: "💼", count: 97 },
  { id: "services", label: "خدمات", icon: "🔧", count: 63 },
];

export const mockAds: Ad[] = [
  {
    id: "1",
    title: "آيفون 15 برو ماكس 256 جيجا - حالة ممتازة",
    price: 4200,
    currency: "ر.س",
    location: "الرياض، حي النزهة",
    category: "electronics",
    timeAgo: "منذ 15 دقيقة",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&q=80",
      "https://images.unsplash.com/photo-1512054502232-10a0a035d672?w=800&q=80",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
    ],
    description: "آيفون 15 برو ماكس 256 جيجا بايت، لون تيتانيوم طبيعي. حالة ممتازة جداً، استخدام خفيف لمدة 3 أشهر فقط. يأتي مع الكرتونة الأصلية وجميع الملحقات. لا يوجد خدش أو كسر. البطارية 98%. السعر قابل للتفاوض.",
    seller: { name: "محمد العمري", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", phone: "+966501234567", rating: 4.8, memberSince: "2022", adsCount: 23 },
    featured: true,
  },
  {
    id: "2",
    title: "شقة للإيجار - 3 غرف وصالة - حي الملقا",
    price: 45000,
    currency: "ر.س/سنة",
    location: "الرياض، حي الملقا",
    category: "real-estate",
    timeAgo: "منذ ساعة",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
    ],
    description: "شقة راقية للإيجار في حي الملقا. تتكون من 3 غرف نوم، صالة واسعة، مطبخ حديث، وغرفتي حمام. الطابق الثالث، إطلالة رائعة، موقف سيارات خاص. قريبة من المدارس والمراكز التجارية.",
    seller: { name: "شركة الأمانة العقارية", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80", phone: "+966509876543", rating: 4.5, memberSince: "2019", adsCount: 87 },
    featured: true,
  },
  {
    id: "3",
    title: "تويوتا لاند كروزر 2022 - فل كامل",
    price: 195000,
    currency: "ر.س",
    location: "جدة، حي الروضة",
    category: "cars",
    timeAgo: "منذ 3 ساعات",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&q=80",
    ],
    description: "لاند كروزر موديل 2022، فل كامل بدون استثناء. لون أبيض لؤلؤي، مقاعد جلد بيج، شاشة 12 بوصة، نظام صوت JBL. مقياس 45,000 كيلو فقط. بدون حوادث أو صبغ.",
    seller: { name: "عبدالله الشهري", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80", phone: "+966555123456", rating: 4.9, memberSince: "2021", adsCount: 12 },
  },
  {
    id: "4",
    title: "طقم غرفة نوم كامل - خشب ساج",
    price: 8500,
    currency: "ر.س",
    location: "الدمام، حي الشاطئ",
    category: "furniture",
    timeAgo: "منذ 5 ساعات",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
    ],
    description: "طقم غرفة نوم كامل من خشب الساج الطبيعي. يشمل: سرير كبير مع هيدبورد، خزانة 6 أبواب، تسريحة مع مرآة، و2 كومودينو. استخدام سنة واحدة فقط، حالة ممتازة.",
    seller: { name: "سارة الزهراني", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80", phone: "+966533456789", rating: 4.6, memberSince: "2023", adsCount: 8 },
  },
  {
    id: "5",
    title: "لابتوب ماك بوك برو M3 - 14 بوصة",
    price: 7800,
    currency: "ر.س",
    location: "الرياض، حي العليا",
    category: "electronics",
    timeAgo: "منذ 8 ساعات",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    ],
    description: "ماك بوك برو M3 - 14 بوصة، لون Space Gray، ذاكرة 16 جيجا، SSD 512 جيجا. شراء جديد منذ شهرين، مع الضمان لمدة سنة. يأتي مع شاحن أصلي.",
    seller: { name: "خالد المطيري", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80", phone: "+966544678901", rating: 4.7, memberSince: "2020", adsCount: 31 },
    featured: true,
  },
  {
    id: "6",
    title: "شاليه للإيجار - موسم الصيف",
    price: 1200,
    currency: "ر.س/ليلة",
    location: "الطائف، الهضبة",
    category: "real-estate",
    timeAgo: "منذ يوم",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    ],
    description: "شاليه فاخر في قمة الهضبة بالطائف. يتسع لـ 15 شخص. يشمل: 4 غرف نوم، مسبح خاص، ملعب أطفال، مطبخ مجهز بالكامل. إطلالة خلابة على الوادي.",
    seller: { name: "نواف القحطاني", avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&q=80", phone: "+966577234567", rating: 4.3, memberSince: "2021", adsCount: 5 },
  },
  {
    id: "7",
    title: "هوندا أكورد 2023 - أقل من 20,000 كم",
    price: 115000,
    currency: "ر.س",
    location: "الرياض، حي المروج",
    category: "cars",
    timeAgo: "منذ يومين",
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&q=80",
    ],
    description: "هوندا أكورد 2023، فئة EX-L، لون رمادي معدني. مقياس 18,500 كيلو. شاشة لمس 12 بوصة، كاميرا 360، مقاعد جلد، سقف بانوراما.",
    seller: { name: "فيصل الدوسري", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80", phone: "+966511345678", rating: 4.4, memberSince: "2022", adsCount: 7 },
  },
  {
    id: "8",
    title: "أريكة L شكل - قماش عالي الجودة",
    price: 3200,
    currency: "ر.س",
    location: "جدة، حي الحمراء",
    category: "furniture",
    timeAgo: "منذ يومين",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80",
    ],
    description: "أريكة كبيرة بشكل L من قماش رمادي فاخر. مريحة جداً وبحالة ممتازة. السبب في البيع: تغيير ديكور المنزل.",
    seller: { name: "مريم الغامدي", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80", phone: "+966522456789", rating: 4.2, memberSince: "2023", adsCount: 3 },
  },
  {
    id: "9",
    title: "سامسونج جالكسي S24 Ultra",
    price: 3800,
    currency: "ر.س",
    location: "أبها، وسط المدينة",
    category: "electronics",
    timeAgo: "منذ 3 أيام",
    image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=800&q=80",
    ],
    description: "سامسونج S24 Ultra 256 جيجا، أسود تيتانيوم. استخدام 4 أشهر. يأتي مع قلم S-Pen وكفر أصلي. بطارية 95%.",
    seller: { name: "يوسف السالم", avatar: "https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&q=80", phone: "+966588567890", rating: 4.6, memberSince: "2022", adsCount: 15 },
  },
  {
    id: "10",
    title: "مطعم للبيع - موقع تجاري مميز",
    price: 280000,
    currency: "ر.س",
    location: "الرياض، طريق الملك فهد",
    category: "services",
    timeAgo: "منذ 4 أيام",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    description: "مطعم مجهز بالكامل في موقع استراتيجي على طريق الملك فهد. المساحة 200 متر. يشمل: مطبخ كامل التجهيز، 60 مقعد، نظام POS، مخزن. عائد جيد.",
    seller: { name: "شركة الضيافة المتحدة", avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=100&q=80", phone: "+966599678901", rating: 4.8, memberSince: "2018", adsCount: 4 },
    featured: true,
  },
  {
    id: "11",
    title: "دراجة هوائية كانونديل - كربون",
    price: 2800,
    currency: "ر.س",
    location: "الرياض، حي الياسمين",
    category: "services",
    timeAgo: "منذ 5 أيام",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800&q=80",
    ],
    description: "دراجة هوائية كانونديل CAAD13 هيكل ألومنيوم، مجموعة شيمانو Tiagra. استخدام سنة، صيانة دورية منتظمة. مع إكسسوارات: خوذة، ضخ، حامل ماء.",
    seller: { name: "سلطان المالكي", avatar: "https://images.unsplash.com/photo-1528763216501-761e79459ee0?w=100&q=80", phone: "+966511789012", rating: 4.7, memberSince: "2023", adsCount: 6 },
  },
  {
    id: "12",
    title: "بلايستيشن 5 - مع 3 ألعاب",
    price: 1800,
    currency: "ر.س",
    location: "مكة المكرمة، العزيزية",
    category: "electronics",
    timeAgo: "منذ أسبوع",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=400&q=80",
    images: [
      "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80",
    ],
    description: "PS5 نسخة عادية مع 3 ألعاب: FIFA 24، GTA 5، Spider-Man 2. جهاز بحالة ممتازة، كنترولر واحد إضافي. سبب البيع: سفر للخارج.",
    seller: { name: "عمر الحربي", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80", phone: "+966566890123", rating: 4.1, memberSince: "2023", adsCount: 9 },
  },
];

export const recentSearches = [
  "آيفون 15",
  "شقة للإيجار",
  "سيارة تويوتا",
  "أثاث مستعمل",
  "لابتوب",
];
