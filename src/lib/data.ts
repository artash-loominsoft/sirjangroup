export interface Department {
  slug: string;
  name: {
    fa: string;
    en: string;
  };
  description: {
    fa: string;
    en: string;
  };
  image: string;
  icon: string;
}

export interface Product {
  slug: string;
  name: {
    fa: string;
    en: string;
  };
  description: {
    fa: string;
    en: string;
  };
  category: 'petrochemical' | 'polymer' | 'oilGas' | 'logistics';
  tags: string[];
  image: string;
  departmentSlug?: string;
}

export interface TimelineEvent {
  year: number;
  title: {
    fa: string;
    en: string;
  };
  description: {
    fa: string;
    en: string;
  };
}

export const departments: Department[] = [
  {
    slug: 'petrochemical',
    name: { fa: 'پتروشیمی', en: 'Petrochemical' },
    description: {
      fa: 'تأمین، صادرات و ترانزیت محصولات پتروشیمی با کیفیت بالا به بازارهای جهانی. این دپارتمان با بهره‌گیری از زیرساخت‌های پیشرفته، نقش کلیدی در زنجیره تأمین صنعت پتروشیمی ایفا می‌کند.',
      en: 'Supply, export, and transit of high-quality petrochemical products to global markets. This department plays a key role in the petrochemical industry supply chain using advanced infrastructure.'
    },
    image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800&q=80',
    icon: 'factory'
  },
  {
    slug: 'oil-gas',
    name: { fa: 'نفت و گاز', en: 'Oil & Gas' },
    description: {
      fa: 'فعالیت در زمینه صادرات و ترانزیت نفت خام، میعانات گازی و فرآورده‌های نفتی. این بخش با شبکه گسترده‌ای از شرکای تجاری در سراسر جهان همکاری می‌کند.',
      en: 'Activities in export and transit of crude oil, gas condensates, and petroleum products. This division collaborates with an extensive network of business partners worldwide.'
    },
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80',
    icon: 'droplet'
  },
  {
    slug: 'equipment',
    name: { fa: 'تجهیزات', en: 'Equipment' },
    description: {
      fa: 'تأمین تجهیزات صنعتی و ماشین‌آلات مورد نیاز صنایع نفت، گاز و پتروشیمی. ارائه خدمات فنی و مهندسی در زمینه نصب و راه‌اندازی تجهیزات.',
      en: 'Supply of industrial equipment and machinery required for oil, gas, and petrochemical industries. Providing technical and engineering services for equipment installation and commissioning.'
    },
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&q=80',
    icon: 'cog'
  },
  {
    slug: 'iron-ore',
    name: { fa: 'سنگ آهن', en: 'Iron Ore' },
    description: {
      fa: 'استخراج، فرآوری و صادرات سنگ آهن و محصولات معدنی. این دپارتمان با بهره‌گیری از معادن غنی ایران، نقش مهمی در صادرات مواد معدنی ایفا می‌کند.',
      en: 'Extraction, processing, and export of iron ore and mineral products. This department plays an important role in mineral exports by utilizing Iran\'s rich mines.'
    },
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80',
    icon: 'mountain'
  },
  {
    slug: 'automotive',
    name: { fa: 'خودرو', en: 'Automotive' },
    description: {
      fa: 'واردات و صادرات خودرو و قطعات یدکی. همکاری با برندهای معتبر بین‌المللی و ارائه خدمات پس از فروش در سراسر کشور.',
      en: 'Import and export of vehicles and spare parts. Collaboration with reputable international brands and providing after-sales services throughout the country.'
    },
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
    icon: 'car'
  },
  {
    slug: 'wire-cable',
    name: { fa: 'سیم و کابل', en: 'Wire & Cable' },
    description: {
      fa: 'تولید و صادرات انواع سیم و کابل‌های صنعتی و برق. محصولات این بخش با استانداردهای بین‌المللی مطابقت دارند.',
      en: 'Production and export of various industrial and electrical wires and cables. Products of this division comply with international standards.'
    },
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    icon: 'cable'
  },
  {
    slug: 'food-products',
    name: { fa: 'محصولات غذایی', en: 'Food Products' },
    description: {
      fa: 'صادرات محصولات غذایی با کیفیت ایرانی به بازارهای جهانی. این بخش شامل خشکبار، زعفران، و سایر محصولات کشاورزی است.',
      en: 'Export of quality Iranian food products to global markets. This division includes dried fruits, saffron, and other agricultural products.'
    },
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=800&q=80',
    icon: 'wheat'
  }
];

export const products: Product[] = [
  // Petrochemical Products
  {
    slug: 'polyethylene-hdpe',
    name: { fa: 'پلی‌اتیلن سنگین (HDPE)', en: 'High-Density Polyethylene (HDPE)' },
    description: {
      fa: 'پلی‌اتیلن با چگالی بالا برای تولید لوله، مخازن و بسته‌بندی صنعتی',
      en: 'High-density polyethylene for pipe production, tanks, and industrial packaging'
    },
    category: 'polymer',
    tags: ['پلیمر', 'پلاستیک', 'صنعتی'],
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  {
    slug: 'polyethylene-ldpe',
    name: { fa: 'پلی‌اتیلن سبک (LDPE)', en: 'Low-Density Polyethylene (LDPE)' },
    description: {
      fa: 'پلی‌اتیلن با چگالی پایین برای فیلم‌های بسته‌بندی و کیسه‌های پلاستیکی',
      en: 'Low-density polyethylene for packaging films and plastic bags'
    },
    category: 'polymer',
    tags: ['پلیمر', 'بسته‌بندی', 'فیلم'],
    image: 'https://images.unsplash.com/photo-1605600659908-0ef719419d41?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  {
    slug: 'polypropylene',
    name: { fa: 'پلی‌پروپیلن (PP)', en: 'Polypropylene (PP)' },
    description: {
      fa: 'پلی‌پروپیلن برای صنایع خودرو، بسته‌بندی و الیاف مصنوعی',
      en: 'Polypropylene for automotive, packaging, and synthetic fiber industries'
    },
    category: 'polymer',
    tags: ['پلیمر', 'خودرو', 'الیاف'],
    image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  {
    slug: 'pvc-resin',
    name: { fa: 'رزین PVC', en: 'PVC Resin' },
    description: {
      fa: 'پلی‌وینیل کلراید برای تولید لوله، پروفیل و کفپوش',
      en: 'Polyvinyl chloride for pipe, profile, and flooring production'
    },
    category: 'polymer',
    tags: ['پلیمر', 'ساختمان', 'لوله'],
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  {
    slug: 'methanol',
    name: { fa: 'متانول', en: 'Methanol' },
    description: {
      fa: 'متانول صنعتی با خلوص بالا برای صنایع شیمیایی و سوخت',
      en: 'High-purity industrial methanol for chemical industries and fuel'
    },
    category: 'petrochemical',
    tags: ['شیمیایی', 'سوخت', 'حلال'],
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  {
    slug: 'urea',
    name: { fa: 'اوره', en: 'Urea' },
    description: {
      fa: 'کود اوره با کیفیت بالا برای کشاورزی و صنایع شیمیایی',
      en: 'High-quality urea fertilizer for agriculture and chemical industries'
    },
    category: 'petrochemical',
    tags: ['کود', 'کشاورزی', 'شیمیایی'],
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80',
    departmentSlug: 'petrochemical'
  },
  // Oil & Gas Products
  {
    slug: 'crude-oil',
    name: { fa: 'نفت خام', en: 'Crude Oil' },
    description: {
      fa: 'صادرات نفت خام ایران به بازارهای بین‌المللی',
      en: 'Export of Iranian crude oil to international markets'
    },
    category: 'oilGas',
    tags: ['نفت', 'صادرات', 'انرژی'],
    image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=800&q=80',
    departmentSlug: 'oil-gas'
  },
  {
    slug: 'gas-condensate',
    name: { fa: 'میعانات گازی', en: 'Gas Condensate' },
    description: {
      fa: 'میعانات گازی با کیفیت بالا از میادین گازی ایران',
      en: 'High-quality gas condensate from Iranian gas fields'
    },
    category: 'oilGas',
    tags: ['گاز', 'میعانات', 'انرژی'],
    image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&q=80',
    departmentSlug: 'oil-gas'
  },
  {
    slug: 'bitumen',
    name: { fa: 'قیر', en: 'Bitumen' },
    description: {
      fa: 'قیر صادراتی برای صنعت راه‌سازی و عایق‌کاری',
      en: 'Export bitumen for road construction and insulation industry'
    },
    category: 'oilGas',
    tags: ['قیر', 'راه‌سازی', 'عایق'],
    image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80',
    departmentSlug: 'oil-gas'
  },
  // Logistics
  {
    slug: 'container-shipping',
    name: { fa: 'حمل کانتینری', en: 'Container Shipping' },
    description: {
      fa: 'خدمات حمل و نقل کانتینری به سراسر جهان',
      en: 'Container shipping services worldwide'
    },
    category: 'logistics',
    tags: ['حمل', 'کانتینر', 'دریایی'],
    image: 'https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?w=800&q=80'
  },
  {
    slug: 'bulk-shipping',
    name: { fa: 'حمل فله', en: 'Bulk Shipping' },
    description: {
      fa: 'خدمات حمل فله برای محصولات پتروشیمی و معدنی',
      en: 'Bulk shipping services for petrochemical and mineral products'
    },
    category: 'logistics',
    tags: ['حمل', 'فله', 'دریایی'],
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=800&q=80'
  },
  {
    slug: 'tanker-services',
    name: { fa: 'خدمات تانکری', en: 'Tanker Services' },
    description: {
      fa: 'حمل مایعات و محصولات نفتی با تانکرهای تخصصی',
      en: 'Liquid and petroleum product transport with specialized tankers'
    },
    category: 'logistics',
    tags: ['تانکر', 'نفت', 'حمل'],
    image: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=800&q=80'
  }
];

export const timeline: TimelineEvent[] = [
  {
    year: 1964,
    title: { fa: 'تأسیس شرکت', en: 'Company Foundation' },
    description: {
      fa: 'آغاز فعالیت گروه سیرجان گستر در جمهوری اسلامی ایران',
      en: 'Start of Sirjan Gostar Group activities in the Islamic Republic of Iran'
    }
  },
  {
    year: 1975,
    title: { fa: 'گسترش به بازارهای منطقه‌ای', en: 'Regional Market Expansion' },
    description: {
      fa: 'ورود به بازارهای کشورهای همسایه و منطقه خلیج فارس',
      en: 'Entry into neighboring countries and Persian Gulf region markets'
    }
  },
  {
    year: 1990,
    title: { fa: 'تأسیس دپارتمان پتروشیمی', en: 'Petrochemical Department Establishment' },
    description: {
      fa: 'راه‌اندازی بخش تخصصی پتروشیمی برای صادرات محصولات پلیمری',
      en: 'Launch of specialized petrochemical division for polymer product exports'
    }
  },
  {
    year: 2000,
    title: { fa: 'گواهینامه‌های بین‌المللی', en: 'International Certifications' },
    description: {
      fa: 'دریافت گواهینامه‌های ISO و استانداردهای بین‌المللی',
      en: 'Obtaining ISO certifications and international standards'
    }
  },
  {
    year: 2010,
    title: { fa: 'توسعه شبکه لجستیک', en: 'Logistics Network Development' },
    description: {
      fa: 'ایجاد زیرساخت‌های حمل و نقل پیشرفته و انبارهای استراتژیک',
      en: 'Establishment of advanced transportation infrastructure and strategic warehouses'
    }
  },
  {
    year: 2020,
    title: { fa: 'دیجیتال‌سازی عملیات', en: 'Operations Digitalization' },
    description: {
      fa: 'پیاده‌سازی سیستم‌های هوشمند مدیریت زنجیره تأمین',
      en: 'Implementation of smart supply chain management systems'
    }
  },
  {
    year: 2024,
    title: { fa: '60 سال افتخار', en: '60 Years of Excellence' },
    description: {
      fa: 'جشن شصتمین سالگرد تأسیس با حضور در بیش از 40 بازار جهانی',
      en: 'Celebrating 60th anniversary with presence in over 40 global markets'
    }
  }
];

export const stats = {
  yearsActive: 60,
  exportMarkets: 40,
  logisticsPartners: 150,
  productsCount: 200
};

