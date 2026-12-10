// Multi-language support (FR / EN / AR / ES). RTL auto for Arabic.
export const LANGS = ['fr', 'en', 'ar', 'es'];

const I18N = {
  fr: {
    'nav.home': 'Accueil', 'nav.hotels': 'Hôtels & Riads', 'nav.activities': 'Activités', 'nav.cafes': 'Cafés & Restos',
    'nav.messages': 'Messages', 'nav.trips': 'Mon Voyage', 'nav.login': 'Se connecter', 'nav.logout': 'Déconnexion',
    'hero.title': 'Explorez le Maroc avec', 'hero.title2': 'to you', 'hero.sub': 'Hôtels & Riads, Activités et Cafés & Restos vérifiés — réservez en un clic, gardez vos billets QR même hors-ligne.',
    'hero.cta1': 'Explorer les hébergements', 'hero.cta2': 'Idées d’activités',
    'home.featured': 'Sélection du moment', 'home.viewAll': 'Tout voir',
    'common.search': 'Rechercher…', 'common.city': 'Ville', 'common.budget': 'Budget max', 'common.category': 'Catégorie',
    'common.from': 'dès', 'common.book': 'Réserver', 'common.reviews': 'avis', 'common.verified': 'Vérifié',
    'common.perNight': '/ nuit', 'common.perPerson': '/ pers', 'common.free': 'Gratuit',
    'listing.about': 'À propos', 'listing.location': 'Localisation', 'listing.amenities': 'Équipements', 'listing.bookTitle': 'Réserver', 'listing.nights': 'Nuits',
    'listing.bookNow': 'Réserver maintenant', 'listing.addWish': '♡ Ajouter à ma liste', 'listing.qrTitle': 'Votre billet', 'listing.yourCode': 'Votre code',
    'listing.offlineNote': 'Billet sauvegardé hors-ligne — ouvrez “Mon Voyage” sans connexion.',
    'trips.title': 'Mon Voyage', 'trips.tickets': 'Billets (QR)', 'trips.wishlist': 'Ma liste', 'trips.itinerary': 'Itinéraire', 'trips.offline': 'Disponible hors-ligne (PWA)',
    'chat.title': 'Messages', 'chat.placeholder': 'Écrivez un message…', 'chat.ai': 'Assistant IA',
    'partner.title': 'Espace Partenaire', 'partner.offers': 'Mes offres', 'partner.newOffer': 'Nouvelle offre', 'partner.checkin': 'Validation check-in',
    'partner.stats': 'Statistiques', 'partner.scan': 'Scanner / saisir le code', 'partner.revenue': 'Revenus', 'partner.bookings': 'Réservations',
    'admin.title': 'Super Admin', 'admin.queue': 'Validation des partenaires', 'admin.toggles': 'Modules (Feature Toggles)', 'admin.analytics': 'Analytics globaux',
    'admin.approve': 'Approuver', 'admin.reject': 'Rejeter', 'admin.pending': 'En attente',
    'login.title': 'Connexion', 'login.demo': 'Comptes de démonstration', 'login.tourist': 'Touriste (démo)', 'login.partner': 'Partenaire (démo)', 'login.admin': 'Admin (démo)', 'login.email': 'Email', 'login.go': 'Se connecter',
    'chatbot.title': 'Assistant voyage 🇲🇦', 'chatbot.placeholder': 'Demandez-moi le Maroc…',
    'nav.companies': 'Entreprises & Hôtels', 'companies.title': 'Hôtels & Entreprises au Maroc', 'companies.sub': 'Découvrez les partenaires vérifiés de to you : hôtels, riads, activités et restos, leurs offres et leurs services.', 'companies.offers': 'offres', 'companies.abonnement': 'Abonnement', 'companies.commission': 'Commission', 'companies.viewOffers': 'Voir les offres', 'companies.empty': 'Aucun partenaire pour le moment.', 'footer.rights': 'Plateforme de démonstration — Maroc 🇲🇦'
  },
  en: {
    'nav.home': 'Home', 'nav.hotels': 'Hotels & Riads', 'nav.activities': 'Activities', 'nav.cafes': 'Cafés & Restos',
    'nav.messages': 'Messages', 'nav.trips': 'My Trip', 'nav.login': 'Log in', 'nav.logout': 'Log out',
    'hero.title': 'Explore Morocco with', 'hero.title2': 'to you', 'hero.sub': 'Verified Hotels & Riads, Activities and Cafés & Restos — book in one click, keep your QR tickets even offline.',
    'hero.cta1': 'Browse stays', 'hero.cta2': 'Activity ideas',
    'home.featured': 'Featured picks', 'home.viewAll': 'View all',
    'common.search': 'Search…', 'common.city': 'City', 'common.budget': 'Max budget', 'common.category': 'Category',
    'common.from': 'from', 'common.book': 'Book', 'common.reviews': 'reviews', 'common.verified': 'Verified',
    'common.perNight': '/ night', 'common.perPerson': '/ person', 'common.free': 'Free',
    'listing.about': 'About', 'listing.location': 'Location', 'listing.amenities': 'Amenities', 'listing.bookTitle': 'Book', 'listing.nights': 'Nights',
    'listing.bookNow': 'Book now', 'listing.addWish': '♡ Add to list', 'listing.qrTitle': 'Your ticket', 'listing.yourCode': 'Your code',
    'listing.offlineNote': 'Ticket saved offline — open “My Trip” without connection.',
    'trips.title': 'My Trip', 'trips.tickets': 'Tickets (QR)', 'trips.wishlist': 'My list', 'trips.itinerary': 'Itinerary', 'trips.offline': 'Available offline (PWA)',
    'chat.title': 'Messages', 'chat.placeholder': 'Write a message…', 'chat.ai': 'AI Assistant',
    'partner.title': 'Partner Space', 'partner.offers': 'My offers', 'partner.newOffer': 'New offer', 'partner.checkin': 'Check-in validation',
    'partner.stats': 'Statistics', 'partner.scan': 'Scan / enter code', 'partner.revenue': 'Revenue', 'partner.bookings': 'Bookings',
    'admin.title': 'Super Admin', 'admin.queue': 'Partner validation', 'admin.toggles': 'Modules (Feature Toggles)', 'admin.analytics': 'Global analytics',
    'admin.approve': 'Approve', 'admin.reject': 'Reject', 'admin.pending': 'Pending',
    'login.title': 'Login', 'login.demo': 'Demo accounts', 'login.tourist': 'Tourist (demo)', 'login.partner': 'Partner (demo)', 'login.admin': 'Admin (demo)', 'login.email': 'Email', 'login.go': 'Log in',
    'chatbot.title': 'Travel assistant 🇲🇦', 'chatbot.placeholder': 'Ask me about Morocco…',
    'nav.companies': 'Companies & Hotels', 'companies.title': 'Hotels & Companies in Morocco', 'companies.sub': 'Discover to you verified partners: hotels, riads, activities and restaurants, their offers and services.', 'companies.offers': 'offers', 'companies.abonnement': 'Subscription', 'companies.commission': 'Commission', 'companies.viewOffers': 'View offers', 'companies.empty': 'No partners yet.', 'footer.rights': 'Demo platform — Morocco 🇲🇦'
  },
  ar: {
    'nav.home': 'الرئيسية', 'nav.hotels': 'فنادق ورياض', 'nav.activities': 'أنشطة', 'nav.cafes': 'مقاهي ومطاعم',
    'nav.messages': 'الرسائل', 'nav.trips': 'رحلتي', 'nav.login': 'تسجيل الدخول', 'nav.logout': 'تسجيل الخروج',
    'hero.title': 'اكتشف المغرب مع', 'hero.title2': 'to you', 'hero.sub': 'فنادق ورياض وأنشطة ومقاهي ومطاعم موثوقة — احجز بضغطة، واحتفظ بتذاكر QR حتى بدون أنترنت.',
    'hero.cta1': 'تصفّح الإقامات', 'hero.cta2': 'أفكار أنشطة',
    'home.featured': 'مختاراتنا', 'home.viewAll': 'شوف الكل',
    'common.search': 'بحث…', 'common.city': 'المدينة', 'common.budget': 'الميزانية القصوى', 'common.category': 'الفئة',
    'common.from': 'ابتداءً من', 'common.book': 'احجز', 'common.reviews': 'تقييمات', 'common.verified': 'موثّق',
    'common.perNight': '/ ليلة', 'common.perPerson': '/ شخص', 'common.free': 'مجاني',
    'listing.about': 'حول', 'listing.location': 'الموقع', 'listing.amenities': 'التجهيزات', 'listing.bookTitle': 'حجز', 'listing.nights': 'ليالي',
    'listing.bookNow': 'احجز الآن', 'listing.addWish': '♡ زيد لليستة', 'listing.qrTitle': 'تذكرتك', 'listing.yourCode': 'الكود ديالك',
    'listing.offlineNote': 'التذكرة محفوظة بدون أنترنت — حل "رحلتي" بلا كونيكسيون.',
    'trips.title': 'رحلتي', 'trips.tickets': 'التذاكر (QR)', 'trips.wishlist': 'الليستة ديالي', 'trips.itinerary': 'البرنامج', 'trips.offline': 'كاين بدون أنترنت (PWA)',
    'chat.title': 'الرسائل', 'chat.placeholder': 'كتب رسالة…', 'chat.ai': 'مساعد الذكاء الاصطناعي',
    'partner.title': 'فضاء الشريك', 'partner.offers': 'العروض ديالي', 'partner.newOffer': 'عرض جديد', 'partner.checkin': 'تأكيد الدخول',
    'partner.stats': 'الإحصائيات', 'partner.scan': 'امسح أو اكتب الكود', 'partner.revenue': 'المداخيل', 'partner.bookings': 'الحجوزات',
    'admin.title': 'المشرف العام', 'admin.queue': 'تأكيد الشركاء', 'admin.toggles': 'الوحدات (Feature Toggles)', 'admin.analytics': 'إحصائيات عامة',
    'admin.approve': 'موافقة', 'admin.reject': 'رفض', 'admin.pending': 'فالانتظار',
    'login.title': 'تسجيل الدخول', 'login.demo': 'حسابات التجربة', 'login.tourist': 'سائح (تجربة)', 'login.partner': 'شريك (تجربة)', 'login.admin': 'مشرف (تجربة)', 'login.email': 'البريد', 'login.go': 'دخول',
    'chatbot.title': 'مساعد السفر 🇲🇦', 'chatbot.placeholder': 'اسألني على المغرب…',
    'nav.companies': 'المؤسسات والفنادق', 'companies.title': 'فنادق ومؤسسات المغرب', 'companies.sub': 'اكتشف شركاء to you الموثوقين: فنادق ورياض وأنشطة ومطاعم وعروضهم وخدماتهم.', 'companies.offers': 'عرض', 'companies.abonnement': 'اشتراك', 'companies.commission': 'عمولة', 'companies.viewOffers': 'شوف العروض', 'companies.empty': 'معندنا شركاء دابا.', 'footer.rights': 'منصة تجريبية — المغرب 🇲🇦'
  },
  es: {
    'nav.home': 'Inicio', 'nav.hotels': 'Hoteles y Riads', 'nav.activities': 'Actividades', 'nav.cafes': 'Cafés y Restos',
    'nav.messages': 'Mensajes', 'nav.trips': 'Mi Viaje', 'nav.login': 'Iniciar sesión', 'nav.logout': 'Cerrar sesión',
    'hero.title': 'Explora Marruecos con', 'hero.title2': 'to you', 'hero.sub': 'Hoteles y Riads, Actividades y Cafés y Restos verificados — reserva en un clic, guarda tus tickets QR incluso sin conexión.',
    'hero.cta1': 'Ver alojamientos', 'hero.cta2': 'Ideas de actividades',
    'home.featured': 'Selección del momento', 'home.viewAll': 'Ver todo',
    'common.search': 'Buscar…', 'common.city': 'Ciudad', 'common.budget': 'Presupuesto máx', 'common.category': 'Categoría',
    'common.from': 'desde', 'common.book': 'Reservar', 'common.reviews': 'reseñas', 'common.verified': 'Verificado',
    'common.perNight': '/ noche', 'common.perPerson': '/ pers', 'common.free': 'Gratis',
    'listing.about': 'Acerca de', 'listing.location': 'Ubicación', 'listing.amenities': 'Servicios', 'listing.bookTitle': 'Reservar', 'listing.nights': 'Noches',
    'listing.bookNow': 'Reservar ahora', 'listing.addWish': '♡ Añadir a mi lista', 'listing.qrTitle': 'Tu ticket', 'listing.yourCode': 'Tu código',
    'listing.offlineNote': 'Ticket guardado sin conexión — abre “Mi Viaje” sin internet.',
    'trips.title': 'Mi Viaje', 'trips.tickets': 'Tickets (QR)', 'trips.wishlist': 'Mi lista', 'trips.itinerary': 'Itinerario', 'trips.offline': 'Disponible sin conexión (PWA)',
    'chat.title': 'Mensajes', 'chat.placeholder': 'Escribe un mensaje…', 'chat.ai': 'Asistente IA',
    'partner.title': 'Espacio Socio', 'partner.offers': 'Mis ofertas', 'partner.newOffer': 'Nueva oferta', 'partner.checkin': 'Validación check-in',
    'partner.stats': 'Estadísticas', 'partner.scan': 'Escanear / ingresar código', 'partner.revenue': 'Ingresos', 'partner.bookings': 'Reservas',
    'admin.title': 'Super Admin', 'admin.queue': 'Validación de socios', 'admin.toggles': 'Módulos (Feature Toggles)', 'admin.analytics': 'Analítica global',
    'admin.approve': 'Aprobar', 'admin.reject': 'Rechazar', 'admin.pending': 'Pendiente',
    'login.title': 'Iniciar sesión', 'login.demo': 'Cuentas de demostración', 'login.tourist': 'Turista (demo)', 'login.partner': 'Socio (demo)', 'login.admin': 'Admin (demo)', 'login.email': 'Email', 'login.go': 'Entrar',
    'chatbot.title': 'Asistente de viaje 🇲🇦', 'chatbot.placeholder': 'Pregúntame sobre Marruecos…',
    'nav.companies': 'Empresas y Hoteles', 'companies.title': 'Hoteles y Empresas en Marruecos', 'companies.sub': 'Descubre los socios verificados de to you: hoteles, riads, actividades y restaurantes, sus ofertas y servicios.', 'companies.offers': 'ofertas', 'companies.abonnement': 'Suscripción', 'companies.commission': 'Comisión', 'companies.viewOffers': 'Ver ofertas', 'companies.empty': 'Aún no hay socios.', 'footer.rights': 'Plataforma de demostración — Marruecos 🇲🇦'
  }
};

export function getLang() {
  return localStorage.getItem('toyou_lang') || 'fr';
}
export function setLang(l) {
  localStorage.setItem('toyou_lang', l);
  document.documentElement.lang = l;
  document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
}
export function t(key) {
  const l = getLang();
  return (I18N[l] && I18N[l][key]) || (I18N.fr[key]) || key;
}
export function _t(l, key) {
  return (I18N[l] && I18N[l][key]) || (I18N.fr[key]) || key;
}
// Translate elements with [data-i18n] attribute.
export function applyI18n(root = document) {
  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
}
export const LANG_NAMES = { fr: 'FR', en: 'EN', ar: 'العربية', es: 'ES' };
