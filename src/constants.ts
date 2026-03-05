import { Project, City, BlogPost, Testimonial } from './types';

export const PROJECTS: Project[] = [
  {
    id: '1',
    name: { fr: 'Résidence El Yasmine', ar: 'إقامة الياسمين' },
    location: { fr: 'Chéraga, Alger', ar: 'الشراقة، الجزائر' },
    city: { fr: 'Alger', ar: 'الجزائر' },
    types: ['F3', 'F4', 'F5'],
    price: 8500000,
    status: 'livre',
    image: 'https://picsum.photos/seed/res1/800/600',
  },
  {
    id: '2',
    name: { fr: 'Résidence Les Orangers', ar: 'إقامة البرتقال' },
    location: { fr: 'Ouled Fayet, Alger', ar: 'أولاد فايت، الجزائر' },
    city: { fr: 'Alger', ar: 'الجزائر' },
    types: ['F3', 'F4'],
    price: 7200000,
    status: 'en_cours',
    image: 'https://picsum.photos/seed/res2/800/600',
  },
  {
    id: '3',
    name: { fr: 'Résidence Ain El Bey', ar: 'إقامة عين الباي' },
    location: { fr: 'Constantine', ar: 'قسنطينة' },
    city: { fr: 'Constantine', ar: 'قسنطينة' },
    types: ['F2', 'F3', 'F4'],
    price: 5800000,
    status: 'livre',
    image: 'https://picsum.photos/seed/res3/800/600',
  },
  {
    id: '4',
    name: { fr: 'Résidence Méditerranée', ar: 'إقامة المتوسط' },
    location: { fr: 'Tipaza', ar: 'تيبازة' },
    city: { fr: 'Tipaza', ar: 'تيبازة' },
    types: ['F3', 'F4'],
    price: 9000000,
    status: 'nouveau',
    image: 'https://picsum.photos/seed/res4/800/600',
  },
  {
    id: '5',
    name: { fr: 'Résidence Hayat', ar: 'إقامة حياة' },
    location: { fr: 'Oran', ar: 'وهران' },
    city: { fr: 'Oran', ar: 'وهران' },
    types: ['F3', 'F4', 'F5'],
    price: 6500000,
    status: 'en_cours',
    image: 'https://picsum.photos/seed/res5/800/600',
  },
  {
    id: '6',
    name: { fr: 'Résidence Les Cèdres', ar: 'إقامة الأرز' },
    location: { fr: 'Ben Aknoun, Alger', ar: 'بن عكنون، الجزائر' },
    city: { fr: 'Alger', ar: 'الجزائر' },
    types: ['F4', 'F5'],
    price: 12000000,
    status: 'livre',
    image: 'https://picsum.photos/seed/res6/800/600',
  },
];

export const CITIES: City[] = [
  { id: 'alger', name: { fr: 'Alger', ar: 'الجزائر' }, projectsCount: 8, image: 'https://picsum.photos/seed/algiers/400/500' },
  { id: 'oran', name: { fr: 'Oran', ar: 'وهران' }, projectsCount: 3, image: 'https://picsum.photos/seed/oran/400/500' },
  { id: 'constantine', name: { fr: 'Constantine', ar: 'قسنطينة' }, projectsCount: 2, image: 'https://picsum.photos/seed/constantine/400/500' },
  { id: 'tipaza', name: { fr: 'Tipaza', ar: 'تيبازة' }, projectsCount: 2, image: 'https://picsum.photos/seed/tipaza/400/500' },
  { id: 'blida', name: { fr: 'Blida', ar: 'البليدة' }, projectsCount: 1, image: 'https://picsum.photos/seed/blida/400/500' },
  { id: 'annaba', name: { fr: 'Annaba', ar: 'عنابة' }, projectsCount: 1, image: 'https://picsum.photos/seed/annaba/400/500' },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: { fr: 'Comment acheter un appartement à Alger en 2025', ar: 'كيفية شراء شقة في الجزائر العاصمة في 2025' },
    category: { fr: 'GUIDE ACHAT', ar: 'دليل الشراء' },
    date: '2025-02-15',
    image: 'https://picsum.photos/seed/blog1/600/400',
  },
  {
    id: '2',
    title: { fr: 'Immobilier en Algérie depuis l\'étranger', ar: 'العقار في الجزائر من الخارج' },
    category: { fr: 'DIASPORA', ar: 'الجالية' },
    date: '2025-02-10',
    image: 'https://picsum.photos/seed/blog2/600/400',
  },
  {
    id: '3',
    title: { fr: 'CNEP-Banque : comment obtenir un crédit ?', ar: 'كناب-بنك: كيف تحصل على قرض؟' },
    category: { fr: 'FINANCEMENT', ar: 'التمويل' },
    date: '2025-02-05',
    image: 'https://picsum.photos/seed/blog3/600/400',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Karim B.',
    location: { fr: 'Investisseur depuis France', ar: 'مستثمر من فرنسا' },
    quote: { 
      fr: 'Grâce à l\'équipe, j\'ai pu acheter mon appartement depuis Lyon sans me déplacer.', 
      ar: 'بفضل الفريق، تمكنت من شراء شقتي من ليون دون الحاجة للتنقل.' 
    },
    rating: 5,
  },
  {
    id: '2',
    name: 'Fatima A.',
    location: { fr: 'Acquéreuse à Chéraga', ar: 'مشترية في الشراقة' },
    quote: { 
      fr: 'Le suivi avec l\'application est excellent. Mon conseiller répondait toujours rapidement.', 
      ar: 'المتابعة عبر التطبيق ممتازة. مستشاري كان يرد دائما بسرعة.' 
    },
    rating: 5,
  },
  {
    id: '3',
    name: 'Mohamed T.',
    location: { fr: 'Propriétaire à Constantine', ar: 'مالك في قسنطينة' },
    quote: { 
      fr: 'Livraison dans les délais, finition impeccable. Je recommande vivement.', 
      ar: 'التسليم في الموعد، تشطيب مثالي. أنصح به بشدة.' 
    },
    rating: 5,
  },
];

export const TRANSLATIONS = {
  fr: {
    nav: {
      projects: 'Nos Projets',
      offers: 'Nos Offres',
      localities: 'Localités',
      habiter: 'Habiter',
      investir: 'Investir',
      blog: 'Blog',
      faq: 'FAQ',
      contact: 'Contact',
      contactUs: 'Nous Contacter',
      company: 'Société',
    },
    hero: {
      label: 'PROMOTEUR IMMOBILIER EN ALGÉRIE',
      title: 'Réalisez votre projet immobilier en Algérie',
      subtitle: 'Des appartements neufs à Alger, Oran, Constantine et partout en Algérie — en toute confiance.',
      ctaPrimary: 'Voir nos offres',
      ctaSecondary: 'Nous contacter',
      badge1: '+15 ans d\'expérience',
      badge2: '+2 000 logements livrés',
      badge3: 'Agrée par le Ministère de l\'Habitat',
      badge4: 'Service diaspora disponible',
    },
    search: {
      title: 'Trouvez votre appartement',
      wilaya: 'Wilaya',
      commune: 'Commune',
      type: 'Type',
      budget: 'Budget',
      status: 'Statut',
      search: 'Rechercher',
      all: 'Tous',
    },
    intent: {
      habiter: {
        title: 'Habiter',
        desc: 'Découvrez nos appartements neufs prêts à l\'emploi à Alger et en Algérie. Emménagez en 72h.',
        cta: 'Voir les appartements disponibles',
      },
      investir: {
        title: 'Investir',
        desc: 'Investissez dans l\'immobilier neuf en Algérie avec un suivi complet et financement bancaire.',
        cta: 'Découvrir les opportunités',
      }
    },
    projects: {
      title: 'Nos projets de référence',
      subtitle: 'Des résidences d\'exception à travers toute l\'Algérie',
      viewAll: 'Voir tous nos projets',
      from: 'À partir de',
      status: {
        livre: 'LIVRÉ',
        en_cours: 'EN COURS',
        nouveau: 'NOUVEAU',
      }
    },
    localities: {
      title: 'Trouvez un projet près de chez vous',
      projects: 'projets',
      view: 'Voir',
    },
    financing: {
      title: 'Achetez avec un crédit bancaire algérien',
      subtitle: 'Nous travaillons avec les principales banques algériennes pour faciliter votre financement.',
      rate: 'Taux d\'intérêt',
      duration: 'Durée',
      deposit: 'Apport minimum',
      simulate: 'Simuler mon crédit',
    },
    diaspora: {
      title: 'Vous êtes Algérien(ne) de l\'étranger ?',
      subtitle: 'Investissez en Algérie depuis la France, le Canada, les EAU ou partout dans le monde.',
      cta: 'Contacter notre équipe diaspora',
    },
    contact: {
      title: 'Nous Écrire / Nous Appeler',
      form: {
        name: 'Nom',
        firstName: 'Prénom',
        phone: 'Téléphone',
        email: 'Email',
        message: 'Message',
        submit: 'Envoyer ma demande',
      },
      details: {
        address: 'Alger, Algérie',
        hours: 'Dimanche – Jeudi : 8h30 – 17h30',
      }
    },
    footer: {
      newsletter: 'Restez informé de nos nouvelles offres',
      subscribe: 'S\'inscrire',
      rights: '© 2025 Immo Algérie Premium. Tous droits réservés.',
      legal: 'Agrée par le Ministère de l\'Habitat, de l\'Urbanisme et de la Ville — République Algérienne Démocratique et Populaire',
    }
  },
  ar: {
    nav: {
      projects: 'مشاريعنا',
      offers: 'عروضنا',
      localities: 'المناطق',
      habiter: 'للسكن',
      investir: 'للاستثمار',
      blog: 'المدونة',
      faq: 'الأسئلة الشائعة',
      contact: 'اتصل بنا',
      contactUs: 'تواصل معنا',
      company: 'الشركة',
    },
    hero: {
      label: 'مرقي عقاري في الجزائر',
      title: 'حقق مشروعك العقاري في الجزائر',
      subtitle: 'شقق جديدة في الجزائر، وهران، قسنطينة وفي كل أنحاء الجزائر — بكل ثقة.',
      ctaPrimary: 'شاهد عروضنا',
      ctaSecondary: 'اتصل بنا',
      badge1: '+15 سنة خبرة',
      badge2: '+2,000 سكن تم تسليمه',
      badge3: 'معتمد من وزارة السكن',
      badge4: 'خدمة الجالية متوفرة',
    },
    search: {
      title: 'ابحث عن شقتك',
      wilaya: 'الولاية',
      commune: 'البلدية',
      type: 'النوع',
      budget: 'الميزانية',
      status: 'الحالة',
      search: 'بحث',
      all: 'الكل',
    },
    intent: {
      habiter: {
        title: 'للسكن',
        desc: 'اكتشف شققنا الجديدة الجاهزة في الجزائر. انتقل في غضون 72 ساعة.',
        cta: 'شاهد الشقق المتوفرة',
      },
      investir: {
        title: 'للاستثمار',
        desc: 'استثمر في العقار الجديد في الجزائر مع متابعة كاملة وتمويل بنكي.',
        cta: 'اكتشف الفرص',
      }
    },
    projects: {
      title: 'مشاريعنا المرجعية',
      subtitle: 'إقامات استثنائية عبر كامل التراب الوطني',
      viewAll: 'شاهد كل مشاريعنا',
      from: 'ابتداءً من',
      status: {
        livre: 'تم التسليم',
        en_cours: 'قيد الإنجاز',
        nouveau: 'جديد',
      }
    },
    localities: {
      title: 'جد مشروعاً بالقرب منك',
      projects: 'مشاريع',
      view: 'عرض',
    },
    financing: {
      title: 'اشتري بقرض بنكي جزائري',
      subtitle: 'نحن نعمل مع البنوك الجزائرية الكبرى لتسهيل تمويلكم.',
      rate: 'نسبة الفائدة',
      duration: 'المدة',
      deposit: 'الدفعة الأولى',
      simulate: 'محاكاة القرض',
    },
    diaspora: {
      title: 'هل أنت جزائري مقيم بالخارج؟',
      subtitle: 'استثمر في الجزائر من فرنسا، كندا، الإمارات أو أي مكان في العالم.',
      cta: 'اتصل بفريق الجالية',
    },
    contact: {
      title: 'راسلنا / اتصل بنا',
      form: {
        name: 'اللقب',
        firstName: 'الاسم',
        phone: 'الهاتف',
        email: 'البريد الإلكتروني',
        message: 'الرسالة',
        submit: 'إرسال الطلب',
      },
      details: {
        address: 'الجزائر العاصمة، الجزائر',
        hours: 'الأحد – الخميس: 8:30 – 17:30',
      }
    },
    footer: {
      newsletter: 'ابق على اطلاع بجديد عروضنا',
      subscribe: 'اشتراك',
      rights: '© 2025 إيمو ألجيري بريميوم. جميع الحقوق محفوظة.',
      legal: 'معتمد من طرف وزارة السكن والعمران والمدينة — الجمهورية الجزائرية الديمقراطية الشعبية',
    }
  }
};
