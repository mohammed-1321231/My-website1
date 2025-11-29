(function(){
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mainNav = document.getElementById('mainNav');
  const langBtn = document.getElementById('langBtn');

  let currentLang = 'ar';
  const text = {
    ar: {
      logo: 'شركة برج الجوري للمقاولات العامة',
      menu_about: 'من نحن',
      menu_services: 'خدماتنا',
      menu_materials: 'الحجر والرخام',
      menu_contact: 'التواصل',
      hero_title: 'نسلم مشروعك من الأساس حتى التسليم النهائي',
      hero_desc: 'تصميم هندسي، إشراف، تنفيذ، وتصميم داخلي وخارجي مع توريد أجود أنواع الحجر والرخام.',
      hero_button: 'استكشف خدماتنا',
      about_title: 'من نحن',
      about_text: 'شركة برج الجوري للمقاولات العامة رائدة في مجال البناء والمقاولات، نقدم مشاريع متكاملة من التصميم إلى التسليم النهائي مع أعلى معايير الجودة.',
      services_title: 'خدماتنا',
      service1_title: 'التصميم الهندسي',
      service1_desc: 'تصميمات دقيقة وعصرية لكل مشروع.',
      service2_title: 'الإشراف والتنفيذ',
      service2_desc: 'إشراف كامل على مراحل المشروع لضمان الجودة.',
      service3_title: 'التصميم الداخلي والخارجي',
      service3_desc: 'إبداع وتصميم متناسق للمساحات الداخلية والخارجية.',
      service4_title: 'الحجر والرخام',
      service4_desc: 'توريد أجود أنواع الحجر والرخام وتركيبها بدقة.',
      materials_title: 'معرض الحجر والرخام',
      contact_title: 'تواصل معنا',
      contact_desc: 'يسعدنا تواصلكم للاستفسار وطلب عروض الأسعار.',
      footer_text: '© 2025 جميع الحقوق محفوظة لشركة برج الجوري للمقاولات العامة'
    },
    en: {
      logo: 'Burj Al Jouri Contracting',
      menu_about: 'About',
      menu_services: 'Services',
      menu_materials: 'Marble & Stone',
      menu_contact: 'Contact',
      hero_title: 'We Deliver Your Project from Foundation to Completion',
      hero_desc: 'Engineering design, supervision, execution, interior & exterior design with premium marble & stone.',
      hero_button: 'Explore Our Services',
      about_title: 'About Us',
      about_text: 'Burj Al Jouri Contracting is a leading construction company providing integrated projects from design to final delivery with top quality standards.',
      services_title: 'Our Services',
      service1_title: 'Engineering Design',
      service1_desc: 'Accurate and modern designs for every project.',
      service2_title: 'Supervision & Execution',
      service2_desc: 'Full supervision through all project stages to ensure quality.',
      service3_title: 'Interior & Exterior Design',
      service3_desc: 'Creative and harmonious design for indoor and outdoor spaces.',
      service4_title: 'Marble & Stone',
      service4_desc: 'Supply and install premium marble and stone.',
      materials_title: 'Marble & Stone Gallery',
      contact_title: 'Contact Us',
      contact_desc: 'We welcome your inquiries and requests for quotes.',
      footer_text: '© 2025 All Rights Reserved to Burj Al Jouri Contracting'
    }
  };

  // Hamburger toggle
  hamburgerBtn.addEventListener('click', () => {
    mainNav.classList.toggle('open');
  });

  // Close menu on clicking outside
  document.addEventListener('click', e => {
    if(window.innerWidth <= 900){
      if(!mainNav.contains(e.target) && !hamburgerBtn.contains(e.target)){
        mainNav.classList.remove('open');
      }
    }
  });

  // Smooth scroll + close menu
  mainNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if(target){
        const headerOffset = document.querySelector('.header').offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerOffset - 8;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
      mainNav.classList.remove('open');
    });
  });

  // Language toggle
  langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    document.documentElement.lang = currentLang;
    document.body.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-text]').forEach(el => {
      const key = el.getAttribute('data-text');
      if(key && text[currentLang][key]) el.textContent = text[currentLang][key];
    });

    langBtn.textContent = currentLang === 'ar' ? 'English' : 'العربية';
  });

  // Initialize texts
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-text]').forEach(el => {
      const key = el.getAttribute('data-text');
      if(key && text[currentLang][key]) el.textContent = text[currentLang][key];
    });
  });
})();