/**
 * js/i18n.js
 * Bilingual English (EN) & Arabic (AR) translation dictionary and helper utilities.
 * Attached globally as window.PortfolioI18n for clean, zero-bundler ES6+ usage.
 */
(function (global) {
  'use strict';

  const translations = {
    en: {
      pageTitle: 'Zeiad Soliman | AI Engineer & Data Analyst Portfolio',
      a11y: {
        skip: 'Skip to main content'
      },
      brand: {
        name: 'Zeiad Soliman'
      },
      nav: {
        ariaLabel: 'Primary navigation',
        home: 'Home',
        about: 'About',
        education: 'Education',
        experience: 'Experience',
        skills: 'Skills',
        projects: 'Projects',
        services: 'Services',
        testimonials: 'Testimonials',
        certificates: 'Certificates',
        contact: 'Contact',
        downloadCv: 'Download CV'
      },
      controls: {
        themeAria: 'Toggle color theme',
        langAria: 'Switch language to Arabic',
        menuAria: 'Open menu',
        closeMenuAria: 'Close menu',
        backToTopAria: 'Back to top',
        nextLangLabel: 'AR'
      },
      hero: {
        badge: 'Available for AI & Web Innovation',
        heading:
          "Hello, Hi, I'm Zeiad Soliman — an AI Engineer passionate about Artificial Intelligence, Data Analysis, and building innovative technology solutions.",
        rolePrefix: 'Specializing as:',
        roles: [
          'AI Engineer',
          'Data Analyst',
          'Machine Learning Enthusiast',
          'Front-End Developer'
        ],
        ctaProjects: 'View Projects',
        ctaContact: 'Contact Me',
        ctaCv: 'Download CV',
        chipAi: 'AI & ML',
        chipData: 'Data Analysis',
        scrollAria: 'Scroll down to About section',
        scrollDown: 'Scroll Down'
      },
      about: {
        eyebrow: 'Who I Am',
        title: 'About Me',
        visualTag: 'AI & Data-Driven Engineering',
        visualSub:
          'Turning complex datasets into actionable intelligence & seamless user experiences.',
        bio: 'I am an Artificial Intelligence Engineer passionate about technology, programming, and innovation. I specialize in AI and Data Analysis, with a strong interest in developing intelligent solutions, solving complex problems, and continuously improving my technical skills.',
        statCertificates: 'Certificates',
        statTrainings: 'Trainings & Programs',
        statServices: 'Core Tech Domains'
      },
      education: {
        eyebrow: 'Academic Background',
        title: 'My Education',
        badge: 'Undergraduate Degree',
        faculty: 'Faculty of Artificial Intelligence',
        university: 'Egyptian Russian University (ERU)',
        desc: 'Focused on Artificial Intelligence foundations, Machine Learning algorithms, Data Analysis, programming methodologies, and intelligent systems engineering.'
      },
      experience: {
        eyebrow: 'Journey & Milestones',
        title: 'Professional Experience & Training',
        items: [
          {
            tag: 'Volunteering',
            title: 'Volunteer – UN-Habitat',
            desc: 'Participated in volunteering and event organization activities.'
          },
          {
            tag: 'Technical Training',
            title: 'Machine Learning & Data Analysis – NTI',
            desc: 'Completed training in Machine Learning and Data Analysis.'
          },
          {
            tag: 'Web Training',
            title: 'Web Development – ITI',
            desc: 'Completed a Web Development course.'
          },
          {
            tag: 'Programming Training',
            title: 'C++ Programming – Huawei',
            desc: 'Completed C++ programming training.'
          },
          {
            tag: 'University Training',
            title: 'Python Programming – Egyptian Russian University (ERU)',
            desc: 'Completed Python programming training.'
          },
          {
            tag: 'Workshop',
            title: 'Workshop Attendee – Police Academy Research Center',
            desc: 'Attended a workshop titled "The Role of Government Institutions in Countering Plans to Destabilize States."'
          }
        ]
      },
      skills: {
        eyebrow: 'Capabilities',
        title: 'My Skills',
        tabAll: 'All Skills',
        tabTech: 'Technical Skills',
        tabSoft: 'Soft Skills',
        technicalTitle: 'Technical Skills',
        softTitle: 'Soft Skills',
        tech: [
          'Artificial Intelligence (AI)',
          'Machine Learning',
          'Data Analysis',
          'Python Programming',
          'C++ Programming',
          'Web Development',
          'Problem Solving'
        ],
        soft: [
          'Teamwork & Collaboration',
          'Communication Skills',
          'Event Organization',
          'Adaptability',
          'Leadership',
          'Time Management'
        ]
      },
      projects: {
        eyebrow: 'Selected Work',
        title: 'Featured Projects',
        featuredBadge: 'Featured AI Project',
        featuresTitle: 'Key Features',
        githubBtn: 'GitHub Repo',
        demoBtn: 'Live Demo',
        p1: {
          title: 'AutoWorth AI – Smart Price Negotiator',
          desc: "An AI-powered used car price prediction system designed to help buyers make smarter purchasing decisions. The project uses Machine Learning and the XGBoost algorithm to estimate the fair market value of a used car based on its brand, model, year, mileage, engine specifications, fuel type, and other features. The system compares the predicted price with the seller's asking price, classifies the deal as Overpriced, Fair Price, or Underpriced, and provides a suggested negotiation range to help users make informed decisions.",
          features: [
            'Used Car Price Prediction using XGBoost.',
            'Machine Learning model evaluation and optimization.',
            'Automated price classification.',
            'Smart negotiation recommendations.',
            'Interactive dashboard built with Streamlit.',
            'Data visualization and model performance insights.'
          ]
        }
      },
      services: {
        eyebrow: 'What I Offer',
        title: 'My Services',
        items: [
          {
            title: 'Front-End Development',
            desc: 'Building fast, responsive, and accessible web interfaces with clean modern standards.'
          },
          {
            title: 'Machine Learning',
            desc: 'Designing predictive models, feature pipelines, and data-driven AI solutions.'
          },
          {
            title: 'Python Development',
            desc: 'Writing clean automation scripts, analytical workflows, and Streamlit applications.'
          },
          {
            title: 'UI/UX Design',
            desc: 'Crafting intuitive user journeys, glassmorphism layouts, and engaging visual systems.'
          },
          {
            title: 'JavaScript Development',
            desc: 'Creating interactive, dynamic ES6+ features and smooth browser experiences.'
          },
          {
            title: 'C++ Programming',
            desc: 'Implementing efficient algorithms, data structures, and performance-critical logic.'
          },
          {
            title: 'HTML & CSS Development',
            desc: 'Structuring semantic markup and pixel-accurate, responsive CSS architectures.'
          }
        ]
      },
      testimonials: {
        eyebrow: 'Reviews & Feedback',
        title: 'Testimonials',
        prevAria: 'Previous testimonial',
        nextAria: 'Next testimonial',
        formTitle: 'Leave Your Feedback',
        formSubtitle: 'Worked with me or reviewed my projects? Share your experience below.',
        ratingLabel: 'Rating',
        messageLabel: 'Your Feedback',
        messagePlaceholder: 'Write your feedback here...',
        submitBtn: 'Submit Feedback',
        successToast: 'Thank you {name}! Your feedback has been sent successfully.',
        visitorMeta: 'Portfolio Visitor'
      },
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Enter your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        errors: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'Please enter a valid email address.',
          messageRequired: 'Please enter a message.',
          messageMin: 'Message must be at least 10 characters long.'
        }
      },
      certificates: {
        eyebrow: 'Credentials',
        title: 'Certificates',
        viewBtn: 'View Certificate',
        subtitle: 'Verified Training & Achievement Credential',
        items: [
          'UN-Habitat Certificate',
          'Python Certificate',
          'ITI Certificate',
          'C++ Certificate',
          'Freelance Certificate',
          'Cisco Certificate'
        ]
      },
      cv: {
        eyebrow: 'Curriculum Vitae',
        title: 'Resume & Instant CV Preview',
        desc: 'Download my CV directly or choose a local CV file (.pdf, .doc, .docx) to test and preview the Download CV buttons immediately in your browser.',
        prodNote:
          'Active CV file: assets/cv/Zeiad_Ahmed_Soliman CV.pdf.',
        downloadBtn: 'Download CV',
        uploadBtn: 'Upload / Preview CV',
        defaultStatus: 'Using default: assets/cv/Zeiad_Ahmed_Soliman CV.pdf',
        customStatus: 'Previewing local file: {filename}',
        invalidFile: 'Please select a valid .pdf, .doc, or .docx file.'
      },
      contact: {
        eyebrow: "Let's Connect",
        title: 'Get In Touch',
        whatsappTitle: 'WhatsApp',
        whatsappCta: 'Chat on WhatsApp →',
        whatsappAria: 'Chat on WhatsApp',
        emailTitle: 'Gmail',
        emailCta: 'Send an Email →',
        locationTitle: 'Location',
        locationValue: 'Egypt • Remote & On-site',
        locationCta: 'Open to AI & Web Projects',
        formTitle: 'Send Message',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell me about your project or inquiry...',
        submitBtn: 'Send Message',
        successToast: 'Thank you {name}! Your message has been sent successfully.'
      },
      footer: {
        tagline: 'AI Engineer • Data Analyst • Front-End Developer',
        copyright: '© 2026 Zeiad Soliman. All rights reserved.'
      }
    },

    ar: {
      pageTitle: 'زياد سليمان | مهندس ذكاء اصطناعي ومحلل بيانات',
      a11y: {
        skip: 'تخطي إلى المحتوى الرئيسي'
      },
      brand: {
        name: 'زياد سليمان'
      },
      nav: {
        ariaLabel: 'التنقل الرئيسي',
        home: 'الرئيسية',
        about: 'عني',
        education: 'التعليم',
        experience: 'الخبرات',
        skills: 'المهارات',
        projects: 'المشاريع',
        services: 'الخدمات',
        testimonials: 'الآراء',
        certificates: 'الشهادات',
        contact: 'تواصل معي',
        downloadCv: 'تحميل السيرة الذاتية'
      },
      controls: {
        themeAria: 'تبديل المظهر الفاتح والداكن',
        langAria: 'التبديل إلى اللغة الإنجليزية',
        menuAria: 'فتح القائمة',
        closeMenuAria: 'إغلاق القائمة',
        backToTopAria: 'العودة إلى الأعلى',
        nextLangLabel: 'EN'
      },
      hero: {
        badge: 'متاح للابتكار في الذكاء الاصطناعي وتطوير الويب',
        heading:
          'أهلاً بكم، أنا زياد سليمان — مهندس ذكاء اصطناعي شغوف بالذكاء الاصطناعي وتحليل البيانات وبناء الحلول التقنية المبتكرة.',
        rolePrefix: 'أتخصص في:',
        roles: [
          'مهندس ذكاء اصطناعي',
          'محلل بيانات',
          'مهتم بتعلم الآلة',
          'مطور واجهات أمامية'
        ],
        ctaProjects: 'عرض المشاريع',
        ctaContact: 'تواصل معي',
        ctaCv: 'تحميل السيرة الذاتية',
        chipAi: 'الذكاء الاصطناعي وتعلم الآلة',
        chipData: 'تحليل البيانات',
        scrollAria: 'انتقل إلى قسم عني',
        scrollDown: 'مرر للأسفل'
      },
      about: {
        eyebrow: 'من أنا',
        title: 'نبذة عني',
        visualTag: 'هندسة قائمة على الذكاء الاصطناعي والبيانات',
        visualSub:
          'تحويل البيانات المعقدة إلى رؤى ذكية وتجارب استخدام سلسة ومبتكرة.',
        bio: 'أنا مهندس ذكاء اصطناعي شغوف بالتكنولوجيا والبرمجة والابتكار. أتخصص في الذكاء الاصطناعي وتحليل البيانات، ولدي اهتمام كبير بتطوير الحلول الذكية، وحل المشكلات المعقدة، والتطوير المستمر لمهاراتي التقنية.',
        statCertificates: 'شهادات معتمدة',
        statTrainings: 'برامج وتدريبات',
        statServices: 'مجالات تقنية رئيسية'
      },
      education: {
        eyebrow: 'المسار الأكاديمي',
        title: 'التعليم',
        badge: 'درجة البكالوريوس',
        faculty: 'كلية الذكاء الاصطناعي',
        university: 'الجامعة المصرية الروسية (ERU)',
        desc: 'دراسة متعمقة في أساسيات الذكاء الاصطناعي، وخوارزميات تعلم الآلة، وتحليل البيانات، ومنهجيات البرمجة، وهندسة الأنظمة الذكية.'
      },
      experience: {
        eyebrow: 'المسيرة والإنجازات',
        title: 'الخبرات المهنية والتدريبات',
        items: [
          {
            tag: 'عمل تطوعي',
            title: 'متطوع – برنامج الأمم المتحدة للمستوطنات البشرية (UN-Habitat)',
            desc: 'المشاركة الفعالة في الأنشطة التطوعية وتنظيم الفعاليات.'
          },
          {
            tag: 'تدريب تقني',
            title: 'تعلم الآلة وتحليل البيانات – المعهد القومي للاتصالات (NTI)',
            desc: 'إتمام تدريب متخصص في تعلم الآلة وتحليل البيانات.'
          },
          {
            tag: 'تدريب ويب',
            title: 'تطوير الويب – معهد تكنولوجيا المعلومات (ITI)',
            desc: 'إتمام دورة تدريبية في تطوير مواقع وتطبيقات الويب.'
          },
          {
            tag: 'تدريب برمجي',
            title: 'البرمجة بلغة C++ – هواوي (Huawei)',
            desc: 'إتمام التدريب المتخصص في البرمجة بلغة C++.'
          },
          {
            tag: 'تدريب جامعي',
            title: 'البرمجة بلغة Python – الجامعة المصرية الروسية (ERU)',
            desc: 'إتمام التدريب العملي في البرمجة بلغة بايثون.'
          },
          {
            tag: 'ورشة عمل',
            title: 'حضور ورشة عمل – مركز بحوث الشرطة',
            desc: 'حضور ورشة عمل بعنوان «دور مؤسسات الدولة في مواجهة مخططات إسقاط الدول».'
          }
        ]
      },
      skills: {
        eyebrow: 'القدرات والمهارات',
        title: 'مهاراتي',
        tabAll: 'كل المهارات',
        tabTech: 'المهارات التقنية',
        tabSoft: 'المهارات الشخصية',
        technicalTitle: 'المهارات التقنية',
        softTitle: 'المهارات الشخصية',
        tech: [
          'الذكاء الاصطناعي (AI)',
          'تعلم الآلة (Machine Learning)',
          'تحليل البيانات',
          'البرمجة بلغة Python',
          'البرمجة بلغة C++',
          'تطوير الويب',
          'حل المشكلات'
        ],
        soft: [
          'العمل الجماعي والتعاون',
          'مهارات التواصل',
          'تنظيم الفعاليات',
          'المرونة والتكيف',
          'القيادة',
          'إدارة الوقت'
        ]
      },
      projects: {
        eyebrow: 'أعمال مختارة',
        title: 'المشاريع المميزة',
        featuredBadge: 'مشروع ذكاء اصطناعي مميز',
        featuresTitle: 'أبرز المميزات',
        githubBtn: 'مستودع GitHub',
        demoBtn: 'معاينة حية',
        p1: {
          title: 'AutoWorth AI – المفاوض الذكي للأسعار',
          desc: 'نظام ذكي للتنبؤ بأسعار السيارات المستعملة مدعوم بالذكاء الاصطناعي لمساعدة المشترين على اتخاذ قرارات شراء أكثر ذكاءً. يستخدم المشروع تعلم الآلة وخوارزمية XGBoost لتقدير القيمة السوقية العادلة للسيارة بناءً على الماركة والموديل وسنة الصنع والمسافة المقطوعة ومواصفات المحرك ونوع الوقود وغيرها. كما يقارن السعر المتوقع بسعر البائع، ويصنف الصفقة إلى سعر مرتفع أو سعر عادل أو صفقة ممتازة، ويقترح نطاقاً ذكياً للتفاوض.',
          features: [
            'التنبؤ بأسعار السيارات المستعملة باستخدام XGBoost.',
            'تقييم وتحسين أداء نماذج تعلم الآلة.',
            'تصنيف تلقائي لعدالة السعر.',
            'توصيات ذكية لنطاق التفاوض.',
            'لوحة تحكم تفاعلية مبنية باستخدام Streamlit.',
            'تصور بصري للبيانات ومؤشرات أداء النموذج.'
          ]
        }
      },
      services: {
        eyebrow: 'ما أقدمه',
        title: 'خدماتي',
        items: [
          {
            title: 'تطوير الواجهات الأمامية',
            desc: 'بناء واجهات ويب سريعة ومتجاوبة وسهلة الوصول وفق أحدث المعايير.'
          },
          {
            title: 'تعلم الآلة',
            desc: 'تصميم النماذج التنبؤية وخطوط معالجة البيانات والحلول الذكية.'
          },
          {
            title: 'التطوير بلغة Python',
            desc: 'كتابة سكربتات الأتمتة وتحليل البيانات وتطبيقات Streamlit التفاعلية.'
          },
          {
            title: 'تصميم واجهات وتجربة المستخدم (UI/UX)',
            desc: 'ابتكار مسارات استخدام سلسة وتصاميم عصرية جذابة ومتناسقة.'
          },
          {
            title: 'التطوير بلغة JavaScript',
            desc: 'إضافة التفاعلية والوظائف الديناميكية الحديثة لتجربة تصفح متميزة.'
          },
          {
            title: 'البرمجة بلغة C++',
            desc: 'تنفيذ الخوارزميات وهياكل البيانات بكفاءة وأداء عالٍ.'
          },
          {
            title: 'تطوير HTML و CSS',
            desc: 'بناء هياكل ويب دلالية وتنسيقات متجاوبة بدقة عالية.'
          }
        ]
      },
      testimonials: {
        eyebrow: 'التقييمات والانطباعات',
        title: 'آراء العملاء والزملاء',
        prevAria: 'الرأي السابق',
        nextAria: 'الرأي التالي',
        formTitle: 'شاركنا رأيك',
        formSubtitle: 'هل تعاونت معي أو اطلعت على مشاريعي؟ يسعدني سماع تجربتك أدناه.',
        ratingLabel: 'التقييم',
        messageLabel: 'رأيك أو رسالتك',
        messagePlaceholder: 'اكتب رأيك هنا...',
        submitBtn: 'إرسال التقييم',
        successToast: 'شكراً لك يا {name}! تم إرسال تقييمك بنجاح.',
        visitorMeta: 'زائر للموقع'
      },
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'أدخل اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        errors: {
          nameRequired: 'يرجى إدخال الاسم.',
          emailRequired: 'يرجى إدخال البريد الإلكتروني.',
          emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
          messageRequired: 'يرجى كتابة الرسالة.',
          messageMin: 'يجب أن لا تقل الرسالة عن 10 أحرف.'
        }
      },
      certificates: {
        eyebrow: 'الاعتمادات',
        title: 'الشهادات',
        viewBtn: 'عرض الشهادة',
        subtitle: 'شهادة تدريب وإنجاز موثقة',
        items: [
          'شهادة UN-Habitat',
          'شهادة Python',
          'شهادة ITI',
          'شهادة C++',
          'شهادة العمل الحر (Freelance)',
          'شهادة Cisco'
        ]
      },
      cv: {
        eyebrow: 'السيرة الذاتية',
        title: 'معاينة وتحميل السيرة الذاتية',
        desc: 'يمكنك تحميل سيرتي الذاتية مباشرة أو اختيار ملف سيرة ذاتية محلي (.pdf, .doc, .docx) لاختبار أزرار التحميل فوراً في المتصفح.',
        prodNote:
          'ملف السيرة الذاتية المعتمد: assets/cv/Zeiad_Ahmed_Soliman CV.pdf.',
        downloadBtn: 'تحميل السيرة الذاتية',
        uploadBtn: 'رفع / معاينة السيرة الذاتية',
        defaultStatus: 'الملف الافتراضي: assets/cv/Zeiad_Ahmed_Soliman CV.pdf',
        customStatus: 'جاري معاينة الملف المحلي: {filename}',
        invalidFile: 'يرجى اختيار ملف بصيغة .pdf أو .doc أو .docx فقط.'
      },
      contact: {
        eyebrow: 'لنتواصل معاً',
        title: 'تواصل معي',
        whatsappTitle: 'واتساب',
        whatsappCta: 'تحدث عبر واتساب ←',
        whatsappAria: 'تواصل عبر واتساب',
        emailTitle: 'البريد الإلكتروني',
        emailCta: 'إرسال بريد إلكتروني ←',
        locationTitle: 'الموقع',
        locationValue: 'مصر • عمل عن بُعد وميداني',
        locationCta: 'متاح لمشاريع الذكاء الاصطناعي والويب',
        formTitle: 'أرسل رسالة',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'أخبرني عن مشروعك أو استفسارك...',
        submitBtn: 'إرسال الرسالة',
        successToast: 'شكراً لك يا {name}! تم إرسال رسالتك بنجاح.'
      },
      footer: {
        tagline: 'مهندس ذكاء اصطناعي • محلل بيانات • مطور واجهات أمامية',
        copyright: '© 2026 زياد سليمان. جميع الحقوق محفوظة.'
      }
    }
  };

  /**
   * Resolve a dot-separated translation key (e.g. "experience.items.0.title")
   */
  function getTranslation(lang, key) {
    const dict = translations[lang] || translations.en;
    const parts = key.split('.');
    let current = dict;
    for (let i = 0; i < parts.length; i += 1) {
      if (current === undefined || current === null) return undefined;
      current = current[parts[i]];
    }
    return current;
  }

  /**
   * Apply translations to all [data-i18n], [data-i18n-placeholder], and [data-i18n-aria-label] elements
   */
  function applyTranslations(lang) {
    const safeLang = lang === 'ar' ? 'ar' : 'en';
    const dict = translations[safeLang];

    document.documentElement.setAttribute('lang', safeLang);
    document.documentElement.setAttribute('dir', safeLang === 'ar' ? 'rtl' : 'ltr');
    document.title = dict.pageTitle;

    const langLabel = document.getElementById('lang-label');
    if (langLabel) {
      langLabel.textContent = dict.controls.nextLangLabel;
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n'));
      if (typeof value === 'string') {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n-placeholder'));
      if (typeof value === 'string') {
        el.setAttribute('placeholder', value);
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const value = getTranslation(safeLang, el.getAttribute('data-i18n-aria-label'));
      if (typeof value === 'string') {
        el.setAttribute('aria-label', value);
      }
    });
  }

  global.PortfolioI18n = {
    translations,
    getTranslation,
    applyTranslations
  };
})(window);
