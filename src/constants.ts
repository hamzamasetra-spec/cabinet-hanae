import { 
  Brain, 
  UserCircle, 
  Users, 
  Baby, 
  Palette, 
  HeartPulse, 
  Home, 
  Activity, 
  ClipboardCheck 
} from 'lucide-react';

export const COLORS = {
  primary: '#1D9E75',
  secondary: '#F8FAFC',
  text: '#1E293B',
  textLight: '#64748B',
};

export const CONTENT = {
  fr: {
    name: "Cabinet de Psychologie Psycho-Essence",
    psychologist: "Hanae Tiar",
    titles: "Psychologue clinicienne – Psychothérapeute – Neuropsychologue",
    tagline: "Un espace d'écoute et de soin pour votre équilibre psychologique.",
    cta: "Prendre RDV",
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Services",
      contact: "Contact"
    },
    about: {
      title: "À propos de Hanae Tiar",
      description: "Hanae Tiar est une psychologue clinicienne, psychothérapeute et neuropsychologue passionnée par l'accompagnement humain. Son cabinet, Psycho-Essence, offre un cadre bienveillant et professionnel pour aider chacun à surmonter ses difficultés et à s'épanouir."
    },
    services: {
      title: "Nos Services",
      list: [
        {
          title: "Bilans neuropsychologiques & gériatriques",
          desc: "WISC, NEPSY et autres outils d'évaluation cognitive.",
          icon: ClipboardCheck
        },
        {
          title: "Psychothérapie",
          desc: "TCC, thérapie des schémas, thérapie systémique.",
          icon: UserCircle
        },
        {
          title: "Remédiation cognitive",
          desc: "Accompagnement des enfants (TDA-H, TSA, troubles DYS).",
          icon: Brain
        },
        {
          title: "Art-thérapie",
          desc: "Ateliers de développement personnel par la création.",
          icon: Palette
        },
        {
          title: "Soutien psychologique",
          desc: "Anxiété, stress, dépression, estime de soi, deuil.",
          icon: HeartPulse
        },
        {
          title: "Guidance parentale",
          desc: "Accompagnement familial et soutien aux parents.",
          icon: Home
        },
        {
          title: "Autisme",
          desc: "Bilan, prise en charge et accompagnement des enfants autistes.",
          icon: Users
        },
        {
          title: "Neurofeedback",
          desc: "Technique de régulation cérébrale non médicamenteuse.",
          icon: Activity
        },
        {
          title: "Tests projectifs",
          desc: "Rorschach, TAT et évaluation de la personnalité.",
          icon: ClipboardCheck
        }
      ]
    },
    audience: {
      title: "Public",
      items: ["Enfants", "Adolescents", "Adultes"]
    },
    contact: {
      title: "Contact",
      address: "Appartement n°10, 4ème étage, Résidence Nourhan, Avenue Moulay Rachid, Tanger",
      phone: "05 39 43 47 09 / +212 6 63 35 05 18",
      email: "Hanaetiar.psy@gmail.com",
      instagram: "@Hanae.tiar"
    }
  },
  ar: {
    name: "عيادة علم النفس PSYCHO-ESSENCE",
    psychologist: "هناء الطيار",
    titles: "أخصائية علم النفس الإكلينيكي – معالجة نفسية",
    tagline: "فضاء للإنصات والرعاية من أجل توازنكم النفسي.",
    cta: "احجز موعدك",
    nav: {
      home: "الرئيسية",
      about: "عن العيادة",
      services: "الخدمات",
      contact: "اتصل بنا"
    },
    about: {
      title: "عن هناء الطيار",
      description: "هناء الطيار أخصائية في علم النفس الإكلينيكي، معالجة نفسية وأخصائية في علم النفس العصبي. تقدم عيادتها 'Psycho-Essence' إطاراً مهنياً وودوداً لمساعدة الجميع على تجاوز صعوباتهم وتحقيق ذواتهم."
    },
    services: {
      title: "خدماتنا",
      list: [
        {
          title: "التحقيقات النفسية العصبية",
          desc: "WISC ،NEPSY وأدوات التقييم المعرفي الأخرى.",
          icon: ClipboardCheck
        },
        {
          title: "العلاج النفسي",
          desc: "العلاج المعرفي السلوكي، علاج المخططات، العلاج النسقي.",
          icon: UserCircle
        },
        {
          title: "إعادة التأهيل المعرفي",
          desc: "مواكبة الأطفال (TDA-H، TSA، اضطرابات DYS).",
          icon: Brain
        },
        {
          title: "العلاج بالفن",
          desc: "ورشات التطوير الذاتي من خلال الإبداع.",
          icon: Palette
        },
        {
          title: "الدعم النفسي",
          desc: "القلق، التوتر، الاكتئاب، تقدير الذات، الفقد.",
          icon: HeartPulse
        },
        {
          title: "الإرشاد الأسري",
          desc: "المواكبة العائلية ودعم الوالدين.",
          icon: Home
        },
        {
          title: "التوحد",
          desc: "تشخيص، رعاية ومواكبة الأطفال التوحديين.",
          icon: Users
        },
        {
          title: "نيوروفيدباك",
          desc: "تقنية تنظيم الدماغ غير الدوائية.",
          icon: Activity
        },
        {
          title: "الاختبارات الإسقاطية",
          desc: "Rorschach، TAT وأدوات تقييم الشخصية.",
          icon: ClipboardCheck
        }
      ]
    },
    audience: {
      title: "الفئات المستهدفة",
      items: ["طفل", "مراهق", "بالغ"]
    },
    contact: {
      title: "اتصل بنا",
      address: "شقة رقم 10، الطابق الرابع، إقامة نورهان، شارع مولاي رشيد، طنجة",
      phone: "05 39 43 47 09 / +212 6 63 35 05 18",
      email: "Hanaetiar.psy@gmail.com",
      instagram: "@Hanae.tiar"
    }
  }
};
