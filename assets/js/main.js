document.addEventListener('DOMContentLoaded',function(){
  // set current year
  const y = new Date().getFullYear();
  document.querySelectorAll('#year').forEach(el=>el.textContent = y);

  // mobile nav toggle
  const btn = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');
  if(btn && nav){
    btn.addEventListener('click', ()=>{
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('active');
      btn.textContent = !open ? '✕' : 'Menu';
    });
    
    // Close nav when clicking a link
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        btn.setAttribute('aria-expanded', 'false');
        btn.textContent = 'Menu';
      });
    });
  }

  // simple contact form handler (no backend) - show a friendly message
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const name = form.elements['name'].value || 'Friend';
      alert('Thanks, '+name+"! Your message has been received (demo). We'll contact you soon.");
      form.reset();
    });
  }

  // Slideshow functionality
  let slideIndex = 1;
  let slideInterval;

  // Initialize slideshow
  showSlide(slideIndex);
  startAutoSlide();

  // Next/previous controls
  window.changeSlide = function(n) {
    stopAutoSlide();
    showSlide(slideIndex += n);
    startAutoSlide();
  }

  // Dot controls
  window.currentSlide = function(n) {
    stopAutoSlide();
    showSlide(slideIndex = n);
    startAutoSlide();
  }

  function showSlide(n) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides.length > 0) {
      slides[slideIndex - 1].classList.add('active');
    }
    if (dots.length > 0) {
      dots[slideIndex - 1].classList.add('active');
    }
  }

  function startAutoSlide() {
    slideInterval = setInterval(() => {
      slideIndex++;
      showSlide(slideIndex);
    }, 5000); // Change slide every 5 seconds
  }

  function stopAutoSlide() {
    clearInterval(slideInterval);
  }

  // Pause auto-slide on hover
  const slideshowContainer = document.querySelector('.slideshow-container');
  if (slideshowContainer) {
    slideshowContainer.addEventListener('mouseenter', stopAutoSlide);
    slideshowContainer.addEventListener('mouseleave', startAutoSlide);
  }

  // Gallery filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  if (filterButtons.length > 0 && galleryItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        // Filter gallery items
        galleryItems.forEach(item => {
          if (filterValue === 'all') {
            item.style.display = 'block';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 10);
          } else {
            const itemCategory = item.getAttribute('data-category');
            if (itemCategory === filterValue) {
              item.style.display = 'block';
              setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              }, 10);
            } else {
              item.style.opacity = '0';
              item.style.transform = 'scale(0.8)';
              setTimeout(() => {
                item.style.display = 'none';
              }, 300);
            }
          }
        });
      });
    });

    // Set initial opacity and transform for smooth transitions
    galleryItems.forEach(item => {
      item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      item.style.opacity = '1';
      item.style.transform = 'scale(1)';
    });
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#' && href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  // Add animation on scroll for elements
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Observe elements with fade-in animation
  const animatedElements = document.querySelectorAll('.highlight-card, .program-card, .news-item, .partner-card, .event-card');
  animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Active navigation highlighting based on current page
  const currentLocation = window.location.pathname;
  const navLinks = document.querySelectorAll('.site-nav a');
  
  navLinks.forEach(link => {
    const linkPath = new URL(link.href).pathname;
    if (currentLocation.endsWith(linkPath) || 
        (currentLocation.endsWith('/') && linkPath.endsWith('index.html'))) {
      link.classList.add('active');
    }
  });
});
