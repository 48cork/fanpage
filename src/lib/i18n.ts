export type Language = 'pt' | 'en';

export interface Translations {
  header: {
    logo: string;
    nav: {
      home: string;
      about: string;
      gallery: string;
      contact: string;
    };
  };
  hero: {
    title: string;
    subtitle: string;
  };
  about: {
    title: string;
    heading: string;
    paragraphs: string[];
  };
  gallery: {
    title: string;
  };
  contact: {
    title: string;
    form: {
      name: string;
      email: string;
      subject: string;
      message: string;
      submit: string;
      success: string;
    };
  };
  footer: {
    tagline: string;
    social: string;
    quickLinks: string;
    copyright: string;
  };
}

const translations: Record<Language, Translations> = {
  pt: {
    header: {
      logo: 'FanPage',
      nav: {
        home: 'Início',
        about: 'Sobre',
        gallery: 'Galeria',
        contact: 'Contato',
      },
    },
    hero: {
      title: 'Bem-vindo à FanPage',
      subtitle: 'Uma homenagem especial',
    },
    about: {
      title: 'Sobre',
      heading: 'História e Biografia',
      paragraphs: [
        'Esta é uma fanpage dedicada a compartilhar momentos especiais e celebrar uma jornada única. Aqui você encontrará informações, fotos e uma forma de entrar em contato.',
        'Nossa missão é criar um espaço onde fãs possam se conectar, compartilhar experiências e celebrar juntos os melhores momentos. Esta página foi criada com carinho e dedicação.',
        'Explore nossa galeria de fotos, conheça mais sobre nossa história e não deixe de entrar em contato conosco através do formulário abaixo.',
      ],
    },
    gallery: {
      title: 'Galeria de Fotos',
    },
    contact: {
      title: 'Entre em Contato',
      form: {
        name: 'Nome',
        email: 'E-mail',
        subject: 'Assunto',
        message: 'Mensagem',
        submit: 'Enviar Mensagem',
        success: 'Mensagem enviada com sucesso! Entraremos em contato em breve.',
      },
    },
    footer: {
      tagline: 'Sua página de fã favorita',
      social: 'Redes Sociais',
      quickLinks: 'Links Rápidos',
      copyright: 'Todos os direitos reservados.',
    },
  },
  en: {
    header: {
      logo: 'FanPage',
      nav: {
        home: 'Home',
        about: 'About',
        gallery: 'Gallery',
        contact: 'Contact',
      },
    },
    hero: {
      title: 'Welcome to FanPage',
      subtitle: 'A special tribute',
    },
    about: {
      title: 'About',
      heading: 'History and Biography',
      paragraphs: [
        'This is a fanpage dedicated to sharing special moments and celebrating a unique journey. Here you will find information, photos, and a way to get in touch.',
        'Our mission is to create a space where fans can connect, share experiences, and celebrate the best moments together. This page was created with care and dedication.',
        'Explore our photo gallery, learn more about our history, and don\'t forget to contact us through the form below.',
      ],
    },
    gallery: {
      title: 'Photo Gallery',
    },
    contact: {
      title: 'Get in Touch',
      form: {
        name: 'Name',
        email: 'Email',
        subject: 'Subject',
        message: 'Message',
        submit: 'Send Message',
        success: 'Message sent successfully! We will contact you soon.',
      },
    },
    footer: {
      tagline: 'Your favorite fan page',
      social: 'Social Media',
      quickLinks: 'Quick Links',
      copyright: 'All rights reserved.',
    },
  },
};

let currentLanguage: Language = 'pt';

export const setLanguage = (lang: Language) => {
  currentLanguage = lang;
  localStorage.setItem('language', lang);
};

export const getLanguage = (): Language => {
  const saved = localStorage.getItem('language') as Language;
  return saved && (saved === 'pt' || saved === 'en') ? saved : 'pt';
};

export const t = (): Translations => {
  return translations[currentLanguage];
};

// Initialize language from localStorage
if (typeof window !== 'undefined') {
  currentLanguage = getLanguage();
}
