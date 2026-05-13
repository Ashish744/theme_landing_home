const themeToggleBtn = document.getElementById('dark-mode-toggle');
const themeStorageKey = 'site-theme';

function updateToggleIcon(theme) {
  if (!themeToggleBtn) return;
  if (theme === 'dark') {
    themeToggleBtn.textContent = '☀️';
    themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
  } else {
    themeToggleBtn.textContent = '🌙';
    themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
  }
}

function applyTheme(theme) {
  const isLight = theme === 'light';
  document.documentElement.classList.toggle('light-theme', isLight);
  localStorage.setItem(themeStorageKey, theme);
  updateToggleIcon(theme);
}

function getInitialTheme() {
  const storedTheme = localStorage.getItem(themeStorageKey);
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

if (themeToggleBtn) {
  themeToggleBtn.type = 'button';
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.classList.contains('light-theme') ? 'light' : 'dark';
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
}

applyTheme(getInitialTheme());

// ===== HIDE SPLINE WATERMARK =====
function hideSplineWatermark() {
  const splineViewer = document.querySelector('spline-viewer');
  if (splineViewer && splineViewer.shadowRoot) {
    const watermark = splineViewer.shadowRoot.querySelector('[class*="watermark"], [class*="logo"], [class*="branding"]');
    if (watermark) {
      watermark.style.display = 'none';
    }
  }
  
  // Also try to hide via iframe or overlay
  const overlays = document.querySelectorAll('[class*="watermark"], [class*="spline-logo"], [class*="branding"]');
  overlays.forEach(el => {
    el.style.display = 'none !important';
    el.style.visibility = 'hidden !important';
    el.style.opacity = '0 !important';
  });
}

// Hide watermark on load and periodically
window.addEventListener('load', hideSplineWatermark);
setInterval(hideSplineWatermark, 2000);

// ===== HERO ROTATING WORD =====
const rotatingWordEl = document.querySelector('.rotating-word');
const rotatingWords = ['ambitious', 'innovative', 'visionary', 'strategic', 'bold', 'growth-driven'];
let rotatingWordIndex = 0;

function rotateHeroWord() {
  if (!rotatingWordEl) return;
  rotatingWordIndex = (rotatingWordIndex + 1) % rotatingWords.length;
  rotatingWordEl.classList.remove('word-change');
  void rotatingWordEl.offsetWidth;
  rotatingWordEl.textContent = rotatingWords[rotatingWordIndex];
  rotatingWordEl.classList.add('word-change');
}

setInterval(rotateHeroWord, 2000);

const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      if (entry.target.classList.contains('stat-card')) {
        animateStatNumbers(entry.target);
      }
    }
  });
}, observerOptions);

function animateStatNumbers(card) {
  const numberEl = card.querySelector('.stat-number');
  if (!numberEl || numberEl.dataset.animated) return;

  const targetValue = parseInt(numberEl.dataset.target, 10);
  const suffix = numberEl.dataset.suffix || '';
  if (isNaN(targetValue)) return;

  numberEl.dataset.animated = 'true';
  const duration = 1400;
  const startTime = performance.now();

  const step = (timestamp) => {
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const currentValue = Math.floor(progress * targetValue);
    numberEl.textContent = `${currentValue}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      numberEl.textContent = `${targetValue}${suffix}`;
    }
  };

  requestAnimationFrame(step);
}

// Observe elements
const animatedElements = document.querySelectorAll('.animate-on-scroll, .about-card');
animatedElements.forEach(element => {
  observer.observe(element);
});

// ===== MOBILE NAVIGATION =====
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navItems = document.getElementById('nav-items');

if (mobileMenuBtn && navItems) {
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = navItems.classList.toggle('active');
    mobileMenuBtn.classList.toggle('open', isOpen);
  });

  navItems.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navItems.classList.remove('active');
      mobileMenuBtn.classList.remove('open');
    });
  });
}

// ===== LOGIN PAGE FUNCTIONALITY =====
const signupModal = document.getElementById('signup-modal');
const openSignupBtn = document.getElementById('open-signup-modal');
const closeModalBtn = document.getElementById('close-modal');
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const forgotPasswordLinks = document.querySelectorAll('.forgot-password');

if (openSignupBtn) {
  openSignupBtn.addEventListener('click', () => {
    signupModal.classList.add('active');
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener('click', () => {
    signupModal.classList.remove('active');
  });
}

// Close modal when clicking outside
if (signupModal) {
  signupModal.addEventListener('click', (e) => {
    if (e.target === signupModal) {
      signupModal.classList.remove('active');
    }
  });
}

// Login form submission
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (email && password) {
      alert('Login successful! (Demo)');
      loginForm.reset();
    } else {
      alert('Please fill in all fields');
    }
  });
}

// Signup form submission
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    const terms = document.querySelector('input[name="terms"]').checked;

    if (!name || !email || !password || !confirm) {
      alert('Please fill in all fields');
      return;
    }

    if (password !== confirm) {
      alert('Passwords do not match');
      return;
    }

    if (!terms) {
      alert('Please agree to the Terms & Conditions');
      return;
    }

    alert('Account created successfully! (Demo)');
    signupForm.reset();
    signupModal.classList.remove('active');
  });
}

// Newsletter subscribe validation
const subscribeBtn = document.getElementById('subscribe-btn');
const newsletterEmailInput = document.getElementById('newsletter-email');
const subscribeFeedback = document.getElementById('subscribe-feedback');

if (subscribeBtn && newsletterEmailInput) {
  subscribeBtn.addEventListener('click', () => {
    const email = newsletterEmailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
      subscribeFeedback.textContent = 'Please enter your email address.';
      subscribeFeedback.style.color = '#f87171';
      newsletterEmailInput.focus();
      return;
    }

    if (!emailPattern.test(email)) {
      subscribeFeedback.textContent = 'Please enter a valid email address.';
      subscribeFeedback.style.color = '#f87171';
      newsletterEmailInput.focus();
      return;
    }

    subscribeFeedback.textContent = 'Thanks! Your email is valid and subscribed.';
    subscribeFeedback.style.color = '#22c55e';
    newsletterEmailInput.value = '';
  });
}

const contactForm = document.getElementById('contact-form');
const contactFeedback = document.getElementById('contact-feedback');

function containsNumeric(value) {
  return /\d/.test(value);
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const company = document.getElementById('contact-company').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !email || !company || !message) {
      if (contactFeedback) {
        contactFeedback.textContent = 'Please fill in all contact fields.';
        contactFeedback.style.color = '#f87171';
      }
      return;
    }

    if (containsNumeric(name) || containsNumeric(company) || containsNumeric(message)) {
      if (contactFeedback) {
        contactFeedback.textContent = 'Name, company, and message must not contain numbers.';
        contactFeedback.style.color = '#f87171';
      }
      return;
    }

    if (!emailPattern.test(email)) {
      if (contactFeedback) {
        contactFeedback.textContent = 'Please enter a valid email address.';
        contactFeedback.style.color = '#f87171';
      }
      return;
    }

    if (contactFeedback) {
      contactFeedback.textContent = 'Thank you! Your request has been submitted.';
      contactFeedback.style.color = '#22c55e';
    }
    contactForm.reset();
  });
}

// Forgot password handler
forgotPasswordLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Password reset link would be sent to your email');
  });
});
