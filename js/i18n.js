/**
 * Karen Kardasha Website - Internationalization (i18n)
 * Supports English (en) and Brazilian Portuguese (pt-BR)
 */

const translations = {
  en: {
    // Nav
    "nav.home": "Home",
    "nav.about": "About",
    "nav.influence": "Influence",
    "nav.music": "Music",
    "nav.shop": "Shop",
    "nav.contact": "Contact",

    // Hero
    "hero.title": "Karen Kardasha",
    "hero.subtitle1": "Don't look for romance. Look for business.",
    "hero.subtitle2": "Ex-fool turned millionaire",
    "hero.subtitle3": "Empowerment through humor",
    "hero.subtitle4": "Welcome to the Universe",

    // About
    "about.title": "About",
    "about.subtitle1": "The queen of empowerment, humor, and unapologetic confidence.",
    "about.subtitle2": "Created by actor Renato Shippee, Karen Kardasha is Brazil's most iconic digital personality.",
    "about.quote": "Don't look for romance. Look for business. Life is too short to be a fool.",
    "about.heading": "From Hollywood to Social Media Empire",
    "about.p1": "Karen Kardasha was born in October 2020 on Instagram, created by Brazilian-American actor Renato Shippee (born December 3, 1988 in Bauru, Brazil, and based in Los Angeles since 2017). She went viral during the pandemic with sharp, sarcastic relationship advice that resonated with millions. What started as comedic content quickly became a cultural movement.",
    "about.p2": "Behind the humor about \"landing a millionaire\" lies genuine empowerment \u2014 helping people recognize toxic relationships, build self-worth, and pursue financial independence. Today, Karen Kardasha commands over 6 million Instagram followers, is a recording artist with chart-topping singles, and the founder of the Universo Kardasha brand.",
    "about.p2.link": "Universo Kardasha",
    "about.skills": "Influence Reach",
    "about.skill1": "Instagram",
    "about.skill2": "TikTok",
    "about.skill3": "YouTube",
    "about.skill4": "Music",

    // Facts
    "facts.followers": "M+ Instagram Followers",
    "facts.subscribers": "K+ YouTube Subscribers",
    "facts.tiktok": "M+ TikTok Followers",
    "facts.views": "M+ Total Views",

    // Influence
    "influence.title": "Influence",
    "influence.subtitle1": "Empowering millions through content, music, and brand partnerships.",
    "influence.subtitle2": "From viral videos to chart-topping music.",
    "influence.card1.title": "Content Creation",
    "influence.card1.desc": "Viral comedy, relationship advice, and empowerment content reaching millions across Instagram, TikTok, and YouTube.",
    "influence.card2.title": "Music",
    "influence.card2.desc": "Chart-topping singles including 'Amiga N\u00e3o Julga' with Tati Zaqui and 'Daddy Noel'. Available on Spotify, Apple Music, and all platforms.",
    "influence.card3.title": "Universo Kardasha",
    "influence.card3.desc": "Exclusive merchandise line featuring hoodies, joggers, accessories, and more. Premium quality for the modern queen.",
    "influence.card4.title": "Brand Partnerships",
    "influence.card4.desc": "Collaborations with leading brands. Authentic partnerships that resonate with millions of engaged followers.",
    "influence.stat1": "Combined Followers",
    "influence.stat2": "Total Views",
    "influence.stat3": "Music Streams",
    "influence.card5.title": "Media & Press",
    "influence.card5.desc": "Featured in Metrópoles, Jornal de Brasília, Portal Pop Mais, and the Inteligência Ltda. podcast. A cultural phenomenon covered by Brazil's top media outlets.",
    "influence.card6.title": "Global Reach",
    "influence.card6.desc": "From Bauru, Brazil to Los Angeles — content in Portuguese and English reaching audiences worldwide. A truly global digital personality.",

    // Works
    "works.title": "Music & Content",
    "works.subtitle1": "Hits, humor, and heart.",
    "works.subtitle2": "Explore Karen Kardasha's creative universe.",
    "works.caption1": "Amiga N\u00e3o Julga \u2014 ft. Tati Zaqui",
    "works.caption2": "Daddy Noel \u2014 Single",
    "works.caption3": "Content That Empowers",
    "works.caption4": "Behind the Scenes",

    // Streaming
    "streaming.title": "Listen Now",
    "streaming.subtitle1": "Stream Karen Kardasha & Renato Shippee on all platforms.",
    "streaming.subtitle2": "Music that empowers, entertains, and inspires.",

    // Testimonials
    "testimonials.q1": "Karen Kardasha taught me that I don't need anyone to be happy. Thank you for existing!",
    "testimonials.s1": "@follower_sp",
    "testimonials.q2": "Every video makes me laugh and think at the same time. That's real talent.",
    "testimonials.s2": "@fan_usa",
    "testimonials.q3": "The best thing the internet gave us. Karen is the voice every woman needed.",
    "testimonials.s3": "@seguidora_rj",
    "testimonials.q4": "From Brazil to the world. Karen Kardasha is a cultural phenomenon.",
    "testimonials.s4": "@press_review",

    // Shop
    "shop.title": "Shop",
    "shop.subtitle1": "Universo Kardasha Collection",
    "shop.subtitle2": "Premium merchandise for the modern queen.",
    "shop.item1.badge": "Best Seller",
    "shop.item1.title": "Classic Pullover Hoodie",
    "shop.item1.desc": "Premium comfort meets Kardasha style. Unisex fit. $41.99",
    "shop.item2.badge": "New Arrival",
    "shop.item2.title": "iPhone Case",
    "shop.item2.desc": "Protect your phone with Kardasha energy. $21.99",
    "shop.item3.badge": "Fan Favorite",
    "shop.item3.title": "Bucket Hat",
    "shop.item3.desc": "Complete your look with the iconic KK bucket hat. $29.99",
    "shop.item4.badge": "Limited",
    "shop.item4.title": "Wine Tumbler",
    "shop.item4.desc": "Sip in style. The perfect gift. $24.99",
    "shop.item5.badge": "Trending",
    "shop.item5.title": "Leggings",
    "shop.item6.badge": "Fan Favorite",
    "shop.item6.title": "Bucket Hat",
    "shop.item7.badge": "Gift Idea",
    "shop.item7.title": "Wine Tumbler",
    "shop.item8.badge": "Classic",
    "shop.item8.title": "Crewneck Sweatshirt",
    "shop.item9.badge": "Hot",
    "shop.item9.title": "Women's Crop Hoodie",
    "shop.item10.badge": "New",
    "shop.item10.title": "Coffee Mug",
    "shop.buyNow": "Shop Now",
    "shop.viewAll": "View Full Store",

    // Contact
    "contact.title": "Contact",
    "contact.subtitle1": "Business inquiries, collaborations, and press.",
    "contact.subtitle2": "Let's create something amazing together.",
    "contact.address.label": "Address:",
    "contact.address.value": "Based in Los Angeles, USA & Brazil",
    "contact.bookings.label": "Bookings:",
    "contact.email.label": "Email:",
    "contact.form.name": "Name",
    "contact.form.email": "Email",
    "contact.form.subject": "Subject",
    "contact.form.message": "Message",
    "contact.form.submit": "Submit",

    // Footer
    "footer.copy": "All rights reserved. \u00a9 2026 Universo Kardasha",

    // Language toggle
    "lang.toggle": "PT-BR"
  },
  "pt-BR": {
    // Nav
    "nav.home": "In\u00edcio",
    "nav.about": "Sobre",
    "nav.influence": "Influ\u00eancia",
    "nav.music": "M\u00fasica",
    "nav.shop": "Loja",
    "nav.contact": "Contato",

    // Hero
    "hero.title": "Karen Kardasha",
    "hero.subtitle1": "N\u00e3o busque romance. Busque neg\u00f3cios.",
    "hero.subtitle2": "Ex-trouxa que virou milion\u00e1ria",
    "hero.subtitle3": "Empoderamento atrav\u00e9s do humor",
    "hero.subtitle4": "Bem-vinda ao Universo",

    // About
    "about.title": "Sobre",
    "about.subtitle1": "A rainha do empoderamento, humor e confian\u00e7a inabal\u00e1vel.",
    "about.subtitle2": "Criada pelo ator Renato Shippee, Karen Kardasha \u00e9 a personalidade digital mais ic\u00f4nica do Brasil.",
    "about.quote": "N\u00e3o busque romance. Busque neg\u00f3cios. A vida \u00e9 muito curta para ser trouxa.",
    "about.heading": "De Hollywood ao Imp\u00e9rio das Redes Sociais",
    "about.p1": "Karen Kardasha nasceu em outubro de 2020 no Instagram, criada pelo ator brasileiro-americano Renato Shippee (nascido em 3 de dezembro de 1988 em Bauru, Brasil, morando em Los Angeles desde 2017). Ela viralizou durante a pandemia com conselhos afiados e sarc\u00e1sticos sobre relacionamentos que ressoaram com milh\u00f5es. O que come\u00e7ou como conte\u00fado c\u00f4mico rapidamente se tornou um movimento cultural.",
    "about.p2": "Por tr\u00e1s do humor sobre \"fisgar um milion\u00e1rio\" h\u00e1 um empoderamento genu\u00edno \u2014 ajudando as pessoas a reconhecerem relacionamentos t\u00f3xicos, constru\u00edrem autoestima e buscarem independ\u00eancia financeira. Hoje, Karen Kardasha comanda mais de 6 milh\u00f5es de seguidores no Instagram, \u00e9 artista musical com singles de sucesso e fundadora da marca Universo Kardasha.",
    "about.p2.link": "Universo Kardasha",
    "about.skills": "Alcance de Influ\u00eancia",
    "about.skill1": "Instagram",
    "about.skill2": "TikTok",
    "about.skill3": "YouTube",
    "about.skill4": "M\u00fasica",

    // Facts
    "facts.followers": "M+ Seguidores no Instagram",
    "facts.subscribers": "K+ Inscritos no YouTube",
    "facts.tiktok": "M+ Seguidores no TikTok",
    "facts.views": "M+ Visualiza\u00e7\u00f5es Totais",

    // Influence
    "influence.title": "Influ\u00eancia",
    "influence.subtitle1": "Empoderando milh\u00f5es atrav\u00e9s de conte\u00fado, m\u00fasica e parcerias de marca.",
    "influence.subtitle2": "De v\u00eddeos virais a m\u00fasicas de sucesso.",
    "influence.card1.title": "Cria\u00e7\u00e3o de Conte\u00fado",
    "influence.card1.desc": "Com\u00e9dia viral, conselhos sobre relacionamentos e conte\u00fado de empoderamento alcan\u00e7ando milh\u00f5es no Instagram, TikTok e YouTube.",
    "influence.card2.title": "M\u00fasica",
    "influence.card2.desc": "Singles de sucesso incluindo 'Amiga N\u00e3o Julga' com Tati Zaqui e 'Daddy Noel'. Dispon\u00edvel no Spotify, Apple Music e todas as plataformas.",
    "influence.card3.title": "Universo Kardasha",
    "influence.card3.desc": "Linha exclusiva de produtos com moletons, cal\u00e7as, acess\u00f3rios e muito mais. Qualidade premium para a rainha moderna.",
    "influence.card4.title": "Parcerias de Marca",
    "influence.card4.desc": "Colabora\u00e7\u00f5es com marcas l\u00edderes. Parcerias aut\u00eanticas que ressoam com milh\u00f5es de seguidores engajados.",
    "influence.stat1": "Seguidores Combinados",
    "influence.stat2": "Visualiza\u00e7\u00f5es Totais",
    "influence.stat3": "Streams de M\u00fasica",
    "influence.card5.title": "M\u00eddia & Imprensa",
    "influence.card5.desc": "Destaque no Metr\u00f3poles, Jornal de Bras\u00edlia, Portal Pop Mais e no podcast Intelig\u00eancia Ltda. Um fen\u00f4meno cultural coberto pela m\u00eddia brasileira.",
    "influence.card6.title": "Alcance Global",
    "influence.card6.desc": "De Bauru, Brasil a Los Angeles \u2014 conte\u00fado em portugu\u00eas e ingl\u00eas alcan\u00e7ando p\u00fablicos no mundo todo. Uma personalidade digital verdadeiramente global.",

    // Works
    "works.title": "M\u00fasica & Conte\u00fado",
    "works.subtitle1": "Hits, humor e cora\u00e7\u00e3o.",
    "works.subtitle2": "Explore o universo criativo de Karen Kardasha.",
    "works.caption1": "Amiga N\u00e3o Julga \u2014 ft. Tati Zaqui",
    "works.caption2": "Daddy Noel \u2014 Single",
    "works.caption3": "Conte\u00fado que Empodera",
    "works.caption4": "Bastidores",

    // Streaming
    "streaming.title": "Ou\u00e7a Agora",
    "streaming.subtitle1": "Ou\u00e7a Karen Kardasha & Renato Shippee em todas as plataformas.",
    "streaming.subtitle2": "M\u00fasica que empodera, diverte e inspira.",

    // Testimonials
    "testimonials.q1": "Karen Kardasha me ensinou que eu n\u00e3o preciso de ningu\u00e9m para ser feliz. Obrigada por existir!",
    "testimonials.s1": "@follower_sp",
    "testimonials.q2": "Cada v\u00eddeo me faz rir e pensar ao mesmo tempo. Isso \u00e9 talento de verdade.",
    "testimonials.s2": "@fan_usa",
    "testimonials.q3": "A melhor coisa que a internet nos deu. Karen \u00e9 a voz que toda mulher precisava.",
    "testimonials.s3": "@seguidora_rj",
    "testimonials.q4": "Do Brasil para o mundo. Karen Kardasha \u00e9 um fen\u00f4meno cultural.",
    "testimonials.s4": "@press_review",

    // Shop
    "shop.title": "Loja",
    "shop.subtitle1": "Cole\u00e7\u00e3o Universo Kardasha",
    "shop.subtitle2": "Produtos premium para a rainha moderna.",
    "shop.item1.badge": "Mais Vendido",
    "shop.item1.title": "Moletom Cl\u00e1ssico",
    "shop.item1.desc": "Conforto premium com estilo Kardasha. Unissex. $41.99",
    "shop.item2.badge": "Novidade",
    "shop.item2.title": "Capinha de iPhone",
    "shop.item2.desc": "Proteja seu celular com a energia Kardasha. $21.99",
    "shop.item3.badge": "Favorito dos F\u00e3s",
    "shop.item3.title": "Bucket Hat",
    "shop.item3.desc": "Complete seu visual com o ic\u00f4nico bucket hat KK. $29.99",
    "shop.item4.badge": "Limitado",
    "shop.item4.title": "Copo T\u00e9rmico",
    "shop.item4.desc": "Beba com estilo, trouxa. O presente perfeito. $24.99",
    "shop.item5.badge": "Em Alta",
    "shop.item5.title": "Leggings",
    "shop.item6.badge": "Favorito dos Fãs",
    "shop.item6.title": "Bucket Hat",
    "shop.item7.badge": "Ideia de Presente",
    "shop.item7.title": "Copo Térmico",
    "shop.item8.badge": "Clássico",
    "shop.item8.title": "Moletom Gola Redonda",
    "shop.item9.badge": "Quente",
    "shop.item9.title": "Cropped Feminino",
    "shop.item10.badge": "Novo",
    "shop.item10.title": "Caneca",
    "shop.buyNow": "Comprar",
    "shop.viewAll": "Ver Loja Completa",

    // Contact
    "contact.title": "Contato",
    "contact.subtitle1": "Consultas comerciais, colabora\u00e7\u00f5es e imprensa.",
    "contact.subtitle2": "Vamos criar algo incr\u00edvel juntos.",
    "contact.address.label": "Endere\u00e7o:",
    "contact.address.value": "Sediada em Los Angeles, EUA & Brasil",
    "contact.bookings.label": "Reservas:",
    "contact.email.label": "Email:",
    "contact.form.name": "Nome",
    "contact.form.email": "Email",
    "contact.form.subject": "Assunto",
    "contact.form.message": "Mensagem",
    "contact.form.submit": "Enviar",

    // Footer
    "footer.copy": "Todos os direitos reservados. \u00a9 2026 Universo Kardasha",

    // Language toggle
    "lang.toggle": "EN"
  }
};

/**
 * Apply translations to all elements with data-i18n and data-i18n-placeholder attributes
 */
function applyTranslations(lang) {
  var t = translations[lang];
  if (!t) return;

  // Translate elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      // Check if element has data-i18n-direct attribute — set textContent directly
      if (el.hasAttribute('data-i18n-direct')) {
        el.textContent = t[key];
      } else {
        // Check for anchor child
        var anchor = el.querySelector('a');
        if (anchor) {
          anchor.textContent = t[key];
        } else {
          el.textContent = t[key];
        }
      }
    }
  });

  // Translate placeholder attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function(el) {
    var key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) {
      el.placeholder = t[key];
    }
  });

  // Update html lang attribute
  document.documentElement.lang = lang === 'pt-BR' ? 'pt-BR' : 'en';

  // Update both toggle buttons
  var toggleBtn = document.getElementById('lang-toggle');
  var fixedBtn = document.getElementById('lang-toggle-fixed');
  var label = t['lang.toggle'];
  if (toggleBtn) toggleBtn.textContent = label;
  if (fixedBtn) fixedBtn.textContent = label;
}

// Determine initial language
var currentLang = localStorage.getItem('kk-lang') ||
  (navigator.language && navigator.language.startsWith('pt') ? 'pt-BR' : 'en');

/**
 * Toggle between English and Portuguese, save preference, re-apply translations
 */
function toggleLanguage() {
  currentLang = currentLang === 'en' ? 'pt-BR' : 'en';
  localStorage.setItem('kk-lang', currentLang);
  applyTranslations(currentLang);
}

// Expose globally
window.toggleLanguage = toggleLanguage;

// Apply on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  applyTranslations(currentLang);
});
