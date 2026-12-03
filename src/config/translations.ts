export type Locale = "en" | "ru" | "uk" | "ka" | "es";

export const locales: { code: Locale; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" },
  { code: "uk", label: "UK" },
  { code: "ka", label: "KA" },
  { code: "es", label: "ES" },
];

const copy = {
  en: {
    nav: ["Work", "About", "Services", "Contact"], availability: "Available for new projects",
    headline: "I build websites that make businesses ", emphasis: "look better.",
    intro: "Independent web designer based in Batumi, Georgia. I create modern websites for restaurants, cafes, and local businesses.",
    workCta: "View my work", contactCta: "Contact me", workEyebrow: "Selected work", workTitle: "Recent concepts & websites", workNote: "Thoughtful digital experiences for hospitality and local businesses.",
    aboutEyebrow: "About me", about: "I'm Roman, an independent web designer based in Batumi. I help restaurants, cafes, and local businesses build a stronger online presence through thoughtful, modern websites.",
    servicesEyebrow: "Services", servicesTitle: "How I can help", services: [["Restaurant & Cafe Websites", "Atmosphere-led sites with clear menus, location details, and effortless mobile browsing."], ["Landing Pages", "Focused pages that present your offer clearly and turn visitors into guests or clients."], ["Website Redesign", "Outdated layouts, reshaped into clear, confident digital experiences."]],
    contactEyebrow: "Contact", contactTitle: "Have a project in mind?", contactText: "Let's build something great for your business.", telegram: "Message on Telegram", footerRole: "Independent Web Designer", viewProject: "View live project", categories: ["Restaurant website", "Restaurant website", "Winery & guest cottages"], descriptions: ["A modern breakfast cafe in the heart of Batumi.", "A contemporary Georgian cuisine concept in Tbilisi.", "A family winery, mountain wines, Georgian supra, and Nalia cottages in Adjara."],
  },
  ru: {
    nav: ["Работы", "Обо мне", "Услуги", "Контакт"], availability: "Открыт для новых проектов",
    headline: "Создаю сайты, которые помогают бизнесу ", emphasis: "выглядеть лучше.",
    intro: "Независимый веб-дизайнер из Батуми. Создаю современные сайты для ресторанов, кафе и местного бизнеса.",
    workCta: "Мои работы", contactCta: "Связаться", workEyebrow: "Избранные работы", workTitle: "Концепции и сайты", workNote: "Продуманные цифровые решения для гостеприимства и местного бизнеса.",
    aboutEyebrow: "Обо мне", about: "Я Роман, независимый веб-дизайнер из Батуми. Помогаю ресторанам, кафе и местному бизнесу увереннее выглядеть в интернете с помощью современных и продуманных сайтов.",
    servicesEyebrow: "Услуги", servicesTitle: "Чем могу помочь", services: [["Сайты ресторанов и кафе", "Атмосферные сайты с понятным меню, адресом и удобной мобильной версией."], ["Лендинги", "Страницы, которые ясно показывают предложение и приводят гостей и клиентов."], ["Редизайн сайтов", "Превращаю устаревшие страницы в ясный и современный цифровой опыт."]],
    contactEyebrow: "Контакт", contactTitle: "Есть идея для проекта?", contactText: "Давайте создадим отличный сайт для вашего бизнеса.", telegram: "Написать в Telegram", footerRole: "Веб-дизайнер", viewProject: "Открыть сайт", categories: ["Сайт кафе", "Сайт ресторана", "Винодельня и коттеджи"], descriptions: ["Современное кафе завтраков в центре Батуми.", "Концепция ресторана современной грузинской кухни в Тбилиси.", "Семейная винодельня, горные вина, грузинская супра и коттеджи Nalia в Аджарии."],
  },
  uk: {
    nav: ["Роботи", "Про мене", "Послуги", "Контакт"], availability: "Відкритий до нових проєктів",
    headline: "Створюю сайти, які допомагають бізнесу ", emphasis: "виглядати краще.",
    intro: "Незалежний вебдизайнер із Батумі. Створюю сучасні сайти для ресторанів, кав’ярень і місцевого бізнесу.",
    workCta: "Мої роботи", contactCta: "Зв’язатися", workEyebrow: "Вибрані роботи", workTitle: "Концепції та сайти", workNote: "Продумані цифрові рішення для гостинності й місцевого бізнесу.",
    aboutEyebrow: "Про мене", about: "Я Роман, незалежний вебдизайнер із Батумі. Допомагаю ресторанам, кав’ярням і місцевому бізнесу впевненіше виглядати онлайн завдяки сучасним і продуманим сайтам.",
    servicesEyebrow: "Послуги", servicesTitle: "Чим можу допомогти", services: [["Сайти ресторанів і кав’ярень", "Атмосферні сайти зі зрозумілим меню, адресою та зручною мобільною версією."], ["Лендінги", "Сторінки, що чітко презентують пропозицію та залучають гостей і клієнтів."], ["Редизайн сайтів", "Перетворюю застарілі сторінки на зрозумілий сучасний цифровий досвід."]],
    contactEyebrow: "Контакт", contactTitle: "Маєте ідею для проєкту?", contactText: "Створімо чудовий сайт для вашого бізнесу.", telegram: "Написати в Telegram", footerRole: "Вебдизайнер", viewProject: "Відкрити сайт", categories: ["Сайт кав’ярні", "Сайт ресторану", "Виноробня та котеджі"], descriptions: ["Сучасна кав’ярня зі сніданками в центрі Батумі.", "Концепція ресторану сучасної грузинської кухні в Тбілісі.", "Сімейна виноробня, гірські вина, грузинська супра та котеджі Nalia в Аджарії."],
  },
  ka: {
    nav: ["ნამუშევრები", "ჩემ შესახებ", "სერვისები", "კონტაქტი"], availability: "ახალი პროექტებისთვის მზად ვარ",
    headline: "ვქმნი ვებსაიტებს, რომლებიც ბიზნესს ეხმარება ", emphasis: "უკეთ გამოჩნდეს.",
    intro: "დამოუკიდებელი ვებდიზაინერი ბათუმიდან. ვქმნი თანამედროვე ვებსაიტებს რესტორნებისთვის, კაფეებისა და ადგილობრივი ბიზნესისთვის.",
    workCta: "ჩემი ნამუშევრები", contactCta: "დამიკავშირდით", workEyebrow: "რჩეული ნამუშევრები", workTitle: "კონცეფციები და ვებსაიტები", workNote: "გააზრებული ციფრული გამოცდილება სტუმარმასპინძლობისა და ადგილობრივი ბიზნესისთვის.",
    aboutEyebrow: "ჩემ შესახებ", about: "მე ვარ რომანი, დამოუკიდებელი ვებდიზაინერი ბათუმიდან. ვეხმარები რესტორნებს, კაფეებსა და ადგილობრივ ბიზნესს, შექმნან ძლიერი ონლაინწარმოდგენა გააზრებული, თანამედროვე ვებსაიტებით.",
    servicesEyebrow: "სერვისები", servicesTitle: "რით შემიძლია დაგეხმაროთ", services: [["რესტორნებისა და კაფეების ვებსაიტები", "ატმოსფერული საიტები მკაფიო მენიუთი, მისამართითა და მოსახერხებელი მობილური ვერსიით."], ["ლენდინგ გვერდები", "მიზანმიმართული გვერდები, რომლებიც ნათლად აჩვენებს შეთავაზებას და იზიდავს სტუმრებს."], ["ვებსაიტის განახლება", "მოძველებულ გვერდებს ვაქცევ მკაფიო და თანამედროვე ციფრულ გამოცდილებად."]],
    contactEyebrow: "კონტაქტი", contactTitle: "გაქვთ პროექტის იდეა?", contactText: "შევქმნათ შესანიშნავი ვებსაიტი თქვენი ბიზნესისთვის.", telegram: "მომწერეთ Telegram-ზე", footerRole: "ვებდიზაინერი", viewProject: "ვებსაიტის ნახვა", categories: ["კაფეს ვებსაიტი", "რესტორნის ვებსაიტი", "მარანი და კოტეჯები"], descriptions: ["თანამედროვე საუზმის კაფე ბათუმის ცენტრში.", "თანამედროვე ქართული სამზარეულოს რესტორნის კონცეფცია თბილისში.", "საოჯახო მარანი, მთის ღვინოები, ქართული სუფრა და Nalia-ს კოტეჯები აჭარაში."],
  },
  es: {
    nav: ["Proyectos", "Sobre mí", "Servicios", "Contacto"], availability: "Disponible para nuevos proyectos",
    headline: "Creo sitios web que ayudan a los negocios a ", emphasis: "destacar.",
    intro: "Diseñador web independiente en Batumi, Georgia. Creo sitios modernos para restaurantes, cafeterías y negocios locales.",
    workCta: "Ver proyectos", contactCta: "Contactar", workEyebrow: "Proyectos seleccionados", workTitle: "Conceptos y sitios web", workNote: "Experiencias digitales cuidadas para la hostelería y los negocios locales.",
    aboutEyebrow: "Sobre mí", about: "Soy Roman, diseñador web independiente en Batumi. Ayudo a restaurantes, cafeterías y negocios locales a fortalecer su presencia online con sitios web modernos y bien pensados.",
    servicesEyebrow: "Servicios", servicesTitle: "Cómo puedo ayudar", services: [["Webs para restaurantes y cafeterías", "Sitios con personalidad, menús claros, ubicación y una experiencia móvil sencilla."], ["Páginas de aterrizaje", "Páginas enfocadas que presentan tu oferta y convierten visitas en clientes."], ["Rediseño web", "Transformo páginas anticuadas en experiencias digitales claras y actuales."]],
    contactEyebrow: "Contacto", contactTitle: "¿Tienes un proyecto en mente?", contactText: "Creemos algo excelente para tu negocio.", telegram: "Escríbeme por Telegram", footerRole: "Diseñador web", viewProject: "Ver sitio web", categories: ["Web de cafetería", "Web de restaurante", "Bodega y cabañas"], descriptions: ["Una cafetería moderna de desayunos en el corazón de Batumi.", "Concepto de cocina georgiana contemporánea en Tiflis.", "Bodega familiar, vinos de montaña, mesa georgiana y cabañas Nalia en Adjara."],
  },
} as const;

export function getCopy(locale: Locale) {
  return copy[locale];
}
