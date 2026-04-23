// ---------- GLOBAL MODAL FUNCTIONS ----------
window.openModal = function(id) { document.getElementById(id).classList.add('active'); };
window.closeModal = function(id) { document.getElementById(id).classList.remove('active'); };
window.checkModalPrice = function() {
  const crop = document.getElementById('modalPriceCrop').value.trim();
  const resDiv = document.getElementById('modalPriceResult');
  if (!crop) { alert('Enter crop name'); return; }
  resDiv.innerHTML = '<p>Fetching...</p>';
  setTimeout(() => {
    const prices = { tomato: '₹28-42/kg', wheat: '₹2,350-2,520/quintal', rice: '₹2,800-3,200/quintal' };
    const price = prices[crop.toLowerCase()] || '₹25-40/kg (estimated)';
    resDiv.innerHTML = `<p><strong>${crop}:</strong> ${price} <br><small>Source: AGMARKNET</small></p>`;
  }, 500);
};

(function(){
  "use strict";

  // ---------- SPLASH SCREEN ----------
  const splash = document.getElementById('splashScreen');
  window.addEventListener('load', () => {
    setTimeout(() => { splash.style.opacity = '0'; setTimeout(() => splash.style.display = 'none', 800); }, 2500);
  });

  // ---------- TRANSLATIONS ----------
  const translations = {
    en: { home: "Home", farmer_dash: "Farmer Dashboard", buyer_dash: "Buyer Dashboard", my_profile: "My Profile", language: "Language", logout: "Logout", login_tab: "Login", signup_tab: "Sign Up", username: "Username", password: "Password", login_btn: "Login", new_here: "New here?", create_account: "Create Account", full_name: "Full Name", farmer_role: "Farmer", buyer_role: "Buyer", signup_btn: "Sign Up", already_account: "Already have an account?", login_here: "Login here", landing_title: "Fresh from Farm to Fork", govt_badge: "Govt. Supported Initiative", search_placeholder: "Search crops...", search_btn: "Search", govt_footer: "Connecting Farmers Directly to Consumers", welcome: "Welcome", add_crop: "Add New Crop", crop_name: "Crop Name", price_kg: "Price per kg", volume: "Volume", location: "Farm Location", get_location: "Get Current Location", add_crop_btn: "Add Crop", my_crops: "My Crops", messages: "Messages", no_crops: "No crops added.", remove: "Remove", reply: "Reply", send: "Send", cancel: "Cancel", buyer_search: "Search crops...", map_title: "AI Map - Nearest Farmers", all_crops: "All Available Crops", my_messages: "My Messages", contact: "Contact", edit_profile: "Edit Profile", save_changes: "Save Changes", profile_updated: "Profile updated!", login_required: "Please login", only_buyer: "Only buyers can search", invalid_creds: "Invalid credentials", fill_fields: "Fill all fields", crop_added: "Crop added", message_sent: "Message sent!", reply_sent: "Reply sent", account_created: "Account created! Please login.", username_exists: "Username exists", all_fields: "All fields required", location_denied: "Location access denied", getting_location: "Getting location...", location_off: "Location off", no_results: "No results", nearest: "Nearest", no_messages: "No messages.", from: "From:", to: "To:", you: "You", login_as_farmer: "Login as farmer", login_as_buyer: "Login as buyer", chat: "Chat", payment: "Pay Now", govt_dash: "Government Dashboard", total_farmers: "Total Farmers", total_buyers: "Total Buyers", total_crops: "Total Crops Listed", recent_activity: "Recent Activity", market_price: "Live Market Prices", ai_price: "AI Market Price" },
    hi: { home: "होम", farmer_dash: "किसान डैशबोर्ड", buyer_dash: "खरीदार डैशबोर्ड", my_profile: "मेरी प्रोफाइल", language: "भाषा", logout: "लॉग आउट", login_tab: "लॉगिन", signup_tab: "साइन अप", username: "यूज़रनेम", password: "पासवर्ड", login_btn: "लॉगिन", new_here: "नए हैं?", create_account: "खाता बनाएं", full_name: "पूरा नाम", farmer_role: "किसान", buyer_role: "खरीदार", signup_btn: "साइन अप", already_account: "पहले से खाता है?", login_here: "यहां लॉगिन करें", landing_title: "खेत से सीधा आपकी थाली तक", govt_badge: "सरकार समर्थित पहल", search_placeholder: "फसल खोजें...", search_btn: "खोजें", govt_footer: "किसानों को सीधे उपभोक्ताओं से जोड़ना", welcome: "स्वागत है", add_crop: "नई फसल जोड़ें", crop_name: "फसल का नाम", price_kg: "प्रति किलो मूल्य", volume: "मात्रा", location: "स्थान", get_location: "स्थान प्राप्त करें", add_crop_btn: "फसल जोड़ें", my_crops: "मेरी फसलें", messages: "संदेश", no_crops: "कोई फसल नहीं", remove: "हटाएं", reply: "जवाब दें", send: "भेजें", cancel: "रद्द करें", buyer_search: "फसलें खोजें...", map_title: "नक्शा", all_crops: "सभी फसलें", my_messages: "मेरे संदेश", contact: "संपर्क करें", edit_profile: "प्रोफाइल संपादित करें", save_changes: "सहेजें", profile_updated: "प्रोफाइल अपडेट किया गया!", login_required: "कृपया लॉगिन करें", only_buyer: "केवल खरीदार खोज सकते हैं", invalid_creds: "अमान्य क्रेडेंशियल", fill_fields: "सभी फ़ील्ड भरें", crop_added: "फसल जोड़ी गई", message_sent: "संदेश भेजा गया!", reply_sent: "जवाब भेजा गया", account_created: "खाता बनाया गया!", username_exists: "यूज़रनेम मौजूद है", all_fields: "सभी फ़ील्ड आवश्यक", location_denied: "स्थान अनुमति नहीं", getting_location: "स्थान प्राप्त कर रहा है...", location_off: "स्थान बंद", no_results: "कोई परिणाम नहीं", nearest: "निकटतम", no_messages: "कोई संदेश नहीं", from: "प्रेषक:", to: "प्रति:", you: "आप", login_as_farmer: "किसान लॉगिन", login_as_buyer: "खरीदार लॉगिन", chat: "चैट", payment: "भुगतान करें", govt_dash: "सरकारी डैशबोर्ड", total_farmers: "कुल किसान", total_buyers: "कुल खरीदार", total_crops: "कुल फसलें", recent_activity: "हाल की गतिविधि", market_price: "लाइव मार्केट प्राइस", ai_price: "एआई मार्केट प्राइस" },
    mr: { home: "होम", farmer_dash: "शेतकरी डॅशबोर्ड", buyer_dash: "खरेदीदार डॅशबोर्ड", my_profile: "माझे प्रोफाइल", language: "भाषा", logout: "लॉग आउट", login_tab: "लॉगिन", signup_tab: "साइन अप", username: "वापरकर्तानाव", password: "पासवर्ड", login_btn: "लॉगिन", new_here: "नवीन आहात?", create_account: "खाते तयार करा", full_name: "पूर्ण नाव", farmer_role: "शेतकरी", buyer_role: "खरेदीदार", signup_btn: "साइन अप", already_account: "आधीच खाते आहे?", login_here: "इथे लॉगिन करा", landing_title: "शेतातून थेट तुमच्या ताटात", govt_badge: "सरकार समर्थित उपक्रम", search_placeholder: "पीक शोधा...", search_btn: "शोधा", govt_footer: "शेतकऱ्यांना थेट ग्राहकांशी जोडणे", welcome: "स्वागत आहे", add_crop: "नवीन पीक जोडा", crop_name: "पिकाचे नाव", price_kg: "प्रति किलो किंमत", volume: "प्रमाण", location: "ठिकाण", get_location: "स्थान मिळवा", add_crop_btn: "पीक जोडा", my_crops: "माझी पिके", messages: "संदेश", no_crops: "पीक नाही", remove: "काढा", reply: "उत्तर द्या", send: "पाठवा", cancel: "रद्द करा", buyer_search: "पिके शोधा...", map_title: "नकाशा", all_crops: "सर्व पिके", my_messages: "माझे संदेश", contact: "संपर्क साधा", edit_profile: "प्रोफाइल संपादित करा", save_changes: "जतन करा", profile_updated: "प्रोफाइल अपडेट केले!", login_required: "कृपया लॉगिन करा", only_buyer: "फक्त खरेदीदार शोधू शकतात", invalid_creds: "अवैध क्रेडेन्शियल्स", fill_fields: "सर्व फील्ड भरा", crop_added: "पीक जोडले", message_sent: "संदेश पाठवला!", reply_sent: "उत्तर पाठवले", account_created: "खाते तयार झाले!", username_exists: "वापरकर्तानाव अस्तित्वात आहे", all_fields: "सर्व फील्ड आवश्यक", location_denied: "स्थान परवानगी नाकारली", getting_location: "स्थान मिळवत आहे...", location_off: "स्थान बंद", no_results: "परिणाम नाहीत", nearest: "जवळचे", no_messages: "संदेश नाहीत", from: "प्रेषक:", to: "प्रति:", you: "तुम्ही", login_as_farmer: "शेतकरी लॉगिन", login_as_buyer: "खरेदीदार लॉगिन", chat: "गप्पा", payment: "पैसे द्या", govt_dash: "शासकीय डॅशबोर्ड", total_farmers: "एकूण शेतकरी", total_buyers: "एकूण खरेदीदार", total_crops: "एकूण पिके", recent_activity: "अलीकडील क्रियाकलाप", market_price: "लाइव्ह मार्केट प्राईस", ai_price: "एआय मार्केट प्राईस" }
  };

  let currentLang = localStorage.getItem('lang') || 'en';
  const langSelect = document.getElementById('langSelect');
  langSelect.value = currentLang;

  function t(key) { return translations[currentLang][key] || key; }

  function applyTranslations() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (el.tagName === 'INPUT' && el.type === 'button') el.value = t(key);
      else if (!(el.tagName === 'INPUT' || el.tagName === 'TEXTAREA')) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.placeholder = t(el.getAttribute('data-i18n-placeholder'));
    });
    if (currentUser) updateHeaderUser();
    else profileIconBtn.innerHTML = `<i class="fas fa-user-circle"></i><span>${t('login_tab')}</span>`;
  }

  langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    localStorage.setItem('lang', currentLang);
    applyTranslations();
    if (currentView === 'landing') renderLandingPage();
    else if (currentView === 'farmer') renderFarmerDashboard();
    else if (currentView === 'buyer') renderBuyerDashboard();
    else if (currentView === 'govt') renderGovtDashboard();
    else if (currentView === 'profile') showProfileSection();
  });

  let currentView = 'landing';

  // ---------- DATA ----------
  let users = JSON.parse(localStorage.getItem('users')) || [];
  let crops = JSON.parse(localStorage.getItem('crops')) || [];
  let messages = JSON.parse(localStorage.getItem('messages')) || [];
  let currentUser = null;
  let mapInstance = null;
  let buyerLocation = null;

  let govtUsers = JSON.parse(localStorage.getItem('govtUsers')) || [{ id: "GOVT001", password: "admin123", name: "Kisan Kendra" }];
  function saveGovtUsers() { localStorage.setItem('govtUsers', JSON.stringify(govtUsers)); }

  function saveUsers() { localStorage.setItem('users', JSON.stringify(users)); }
  function saveCrops() { localStorage.setItem('crops', JSON.stringify(crops)); }
  function saveMessages() { localStorage.setItem('messages', JSON.stringify(messages)); }
  function getUserDisplayName(username) {
    const u = users.find(u => u.username === username);
    return u && u.fullName ? u.fullName : username;
  }

  function seedData() {
    if(users.length === 0) {
      users.push({ username: "ram_farmer", password: "ram123", role: "farmer", fullName: "Ram Singh", phone: "9876543210", email: "ram@farm.com", address: "Nasik, Maharashtra", profilePic: "" });
      users.push({ username: "buyer1", password: "buy123", role: "buyer", fullName: "Amit Sharma", phone: "9988776655", email: "amit@example.com", address: "Mumbai, Maharashtra", profilePic: "" });
      saveUsers();
    }
    if(crops.length === 0) {
      crops.push({ id: 101, name: "Tomato", price: 45, volume: "500 kg", seller: "ram_farmer", location: "Nasik", lat: 19.9975, lng: 73.7898, imageData: null });
      crops.push({ id: 102, name: "Wheat", price: 28, volume: "2 quintal", seller: "ram_farmer", location: "Nasik", lat: 19.9975, lng: 73.7898, imageData: null });
      crops.push({ id: 103, name: "Apple", price: 120, volume: "200 kg", seller: "ram_farmer", location: "Nasik", lat: 19.9975, lng: 73.7898, imageData: null });
      saveCrops();
    }
    if(govtUsers.length === 0) {
      govtUsers.push({ id: "GOVT001", password: "admin123", name: "Kisan Kendra" });
      saveGovtUsers();
    }
  }
  seedData();

  const dynamicDiv = document.getElementById('dynamicContent');
  const profileIconBtn = document.getElementById('profileIconBtn');
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const loginPopup = document.getElementById('loginPopup');
  const govtLoginPopup = document.getElementById('govtLoginPopup');
  const closePopupBtn = document.getElementById('closePopup');
  const closeGovtPopup = document.getElementById('closeGovtPopup');
  const loginTab = document.querySelector('.tab-btn[data-tab="login"]');
  const signupTab = document.querySelector('.tab-btn[data-tab="signup"]');
  const loginDiv = document.getElementById('loginForm');
  const signupDiv = document.getElementById('signupForm');
  const switchToSignup = document.getElementById('switchToSignup');
  const switchToLogin = document.getElementById('switchToLogin');

  function openLoginPopup() { loginPopup.classList.add('open'); }
  function closeLoginPopup() { loginPopup.classList.remove('open'); }
  closePopupBtn.onclick = closeLoginPopup;
  function setActiveTab(tab) {
    loginTab.classList.toggle('active', tab === 'login');
    signupTab.classList.toggle('active', tab === 'signup');
    loginDiv.classList.toggle('hidden', tab !== 'login');
    signupDiv.classList.toggle('hidden', tab !== 'signup');
  }
  loginTab.onclick = () => setActiveTab('login');
  signupTab.onclick = () => setActiveTab('signup');
  switchToSignup.onclick = () => setActiveTab('signup');
  switchToLogin.onclick = () => setActiveTab('login');

  function openGovtLoginPopup() { govtLoginPopup.classList.add('open'); }
  function closeGovtLoginPopup() { govtLoginPopup.classList.remove('open'); }
  closeGovtPopup.onclick = closeGovtLoginPopup;
  document.getElementById('govtLoginBtn').onclick = openGovtLoginPopup;

  function openSidebar() { sidebar.classList.add('open'); overlay.classList.add('active'); }
  function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('active'); }
  document.getElementById('menuBtn').onclick = openSidebar;
  document.getElementById('closeSidebar').onclick = closeSidebar;
  overlay.onclick = closeSidebar;

  profileIconBtn.onclick = () => {
    if (currentUser) { currentView = 'profile'; showProfileSection(); }
    else openLoginPopup();
  };

  function updateHeaderUser() {
    if (currentUser) {
      const shortName = currentUser.fullName?.split(' ')[0] || currentUser.username || currentUser.name || 'User';
      const picHtml = currentUser.profilePic 
        ? `<img src="${currentUser.profilePic}" class="profile-pic-small" alt="profile">`
        : `<i class="fas fa-user-circle"></i>`;
      profileIconBtn.innerHTML = `${picHtml}<span>${shortName}</span>`;
    } else {
      profileIconBtn.innerHTML = `<i class="fas fa-user-circle"></i><span>${t('login_tab')}</span>`;
    }
  }

  const popularCrops = [
    { name: "Tomato", icon: "🍅" }, { name: "Wheat", icon: "🌾" }, { name: "Rice", icon: "🍚" },
    { name: "Onion", icon: "🧅" }, { name: "Potato", icon: "🥔" }, { name: "Carrot", icon: "🥕" }
  ];

  function renderLandingPage() {
    currentView = 'landing';
    dynamicDiv.innerHTML = `
      <div class="landing-hero">
        <div class="hero-content">
          <div class="landing-logo">
            <svg width="180" height="180" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="95" fill="#FEF3D6" stroke="#2e7d32" stroke-width="6"/>
              <ellipse cx="100" cy="170" rx="70" ry="18" fill="#7CB342" opacity="0.8"/>
              <rect x="72" y="105" width="56" height="52" rx="10" fill="#5D4037"/>
              <circle cx="100" cy="88" r="30" fill="#D4A373"/>
              <path d="M82 96 Q92 105 100 100 Q108 105 118 96" stroke="#5D3A1A" stroke-width="4" fill="none"/>
              <circle cx="92" cy="86" r="3" fill="#2C1A0E"/>
              <circle cx="108" cy="86" r="3" fill="#2C1A0E"/>
              <path d="M94 98 Q100 106 106 98" stroke="#6B3E1A" stroke-width="2.5" fill="none"/>
              <path d="M68 74 Q70 54 100 52 Q130 54 132 74 Q120 66 100 68 Q80 66 68 74Z" fill="#E67E22"/>
              <path d="M130 118 L152 108 L155 114 L133 124 Z" fill="#6D4C41"/>
              <line x1="160" y1="88" x2="160" y2="106" stroke="#F39C12" stroke-width="3"/>
              <ellipse cx="160" cy="86" rx="4" ry="7" fill="#F4D03F"/>
              <path d="M52 110 Q42 104 44 116 Q48 122 56 114" fill="#4CAF50"/>
              <path d="M148 112 Q158 104 156 116 Q152 122 144 114" fill="#4CAF50" transform="scale(-1,1) translate(-200,0)"/>
              <text x="100" y="50" text-anchor="middle" fill="#1e4a1a" font-weight="bold" font-size="20" font-family="Segoe UI">किसान बाजार</text>
            </svg>
          </div>
          <h1 class="hero-main-title">
            <i class="fas fa-leaf" style="color: #2e7d32; margin-right: 10px;"></i>
            किसान बाजार
          </h1>
          <div class="hero-subtitle">
            <span>${t('landing_title')}</span>
            <span class="govt-badge"><i class="fas fa-landmark"></i> ${t('govt_badge')}</span>
          </div>
          
         <!-- AGMARKNET Style Banner -->
<div class="agmarknet-banner">
  <img src="https://agmarknet.gov.in/Images/HeaderImg.jpg" 
       alt="Government Agricultural Marketing" 
       onerror="this.style.display='none';this.nextElementSibling.style.display='block';">
  <!-- Fallback CSS banner if the image fails to load (optional but safe) -->
  <div class="fallback-banner" style="display:none;">
    <div style="background:linear-gradient(135deg, #aa9a8a 33%, #FFFFFF 33%, #FFFFFF 66%, #38b6f1 66%); height:250px; display:flex; align-items:center; justify-content:center; border-radius:32px;">
      <span style="font-family:'Merriweather', serif; font-size:2rem; color:#000080; background:white; padding:1rem 2rem; border-radius:40px;">🌾 किसान बाजार · सरकार समर्थित</span>
    </div>
  </div>
</div>
          <div class="search-section">
            <input type="text" id="landingSearchInput" placeholder="${t('search_placeholder')}">
            <button id="landingSearchBtn"><i class="fas fa-search"></i> ${t('search_btn')}</button>
          </div>
          <div class="category-filters">
            <button class="filter-btn" data-category="vegetables"><i class="fas fa-carrot"></i> Vegetables</button>
            <button class="filter-btn" data-category="crops"><i class="fas fa-seedling"></i> Crops</button>
            <button class="filter-btn" data-category="fruits"><i class="fas fa-apple-alt"></i> Fruits</button>
            <button class="filter-btn location-btn" id="locationFilterBtn"><i class="fas fa-map-marker-alt"></i> Near Me</button>
          </div>
          <div class="crop-grid" id="cropGrid"></div>
          <div class="govt-footer-note">
            <i class="fas fa-check-circle"></i> ${t('govt_footer')}
          </div>
        </div>
      </div>
      <div class="info-cards-section">
        <div class="info-cards-container">
          <div class="info-card" onclick="openModal('marketPriceModal')">
            <div class="info-card-logo">
              <img src="https://cdn-icons-png.flaticon.com/512/2936/2936886.png" alt="Market Analysis" style="width:60px;">
            </div>
            <h3>AI Market Price</h3>
            <p>Get real-time mandi prices and AI-powered insights for any crop.</p>
            <button class="card-btn">Check Prices →</button>
          </div>
          <div class="info-card" onclick="openModal('govtSchemesModal')">
            <div class="info-card-logo">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Government of India" style="width:60px;">
            </div>
            <h3>Government Schemes</h3>
            <p>Know about PM-KISAN, e-NAM, crop insurance, and more.</p>
            <button class="card-btn">View Schemes →</button>
          </div>
          <div class="info-card" onclick="openModal('fertilizerModal')">
            <div class="info-card-logo">
              <img src="https://cdn-icons-png.flaticon.com/512/3198/3198506.png" alt="Fertilizer" style="width:60px;">
            </div>
            <h3>Fertilizer Knowledge</h3>
            <p>Learn about urea, DAP, MOP, and best application practices.</p>
            <button class="card-btn">Learn More →</button>
          </div>
        </div>
      </div>
      <div id="landingSearchResults" style="max-width:1200px; margin:0 auto; padding:0 1.5rem;"></div>
      <!-- Government Footer -->
      <footer class="govt-footer">
        <div class="footer-content">
          <div class="footer-col">
            <h4><i class="fas fa-phone-alt"></i> Helpline</h4>
            <p>📞 1800-180-1551 (Kisan Call Center)</p>
            <p>📧 farmlink-support@gov.in</p>
            <p>🕒 24x7 Support</p>
          </div>
          <div class="footer-col">
            <h4><i class="fas fa-landmark"></i> Government Initiatives</h4>
            <p>• PM-KISAN Samman Nidhi</p>
            <p>• Ayushman Bharat Yojana</p>
            <p>• e-NAM Mandi Integration</p>
            <p>• Soil Health Card Scheme</p>
          </div>
          <div class="footer-col">
            <h4><i class="fas fa-balance-scale"></i> सत्यमेव जयते</h4>
            <div class="footer-emblem">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1200px-Emblem_of_India.svg.png" alt="Emblem of India">
              <span>भारत सरकार<br>Government of India</span>
            </div>
            <p style="margin-top:10px;">Ministry of Agriculture & Farmers Welfare</p>
          </div>
        </div>
        <div class="footer-bottom">
          © 2025 FarmLink – किसान बाजार. All rights reserved. | A Government of India Undertaking
        </div>
      </footer>
    `;
    
    // Initialize Carousel
    const slides = document.querySelectorAll('.carousel-slide');
    const slidesContainer = document.getElementById('carouselSlides');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    let currentSlide = 0;
    const totalSlides = slides.length;
    
    function updateCarousel() {
      slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
      document.querySelectorAll('.carousel-dot').forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentSlide);
      });
    }
    
    
    // Create dots
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.classList.add('carousel-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => {
        currentSlide = i;
        updateCarousel();
      });
      dotsContainer.appendChild(dot);
    }
    
    prevBtn.addEventListener('click', () => {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateCarousel();
    });
    
    nextBtn.addEventListener('click', () => {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel();
    });
    
    // Auto-advance every 5 seconds
    setInterval(() => {
      if (currentView === 'landing') {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
      }
    }, 5000);
    
    const grid = document.getElementById('cropGrid');
    popularCrops.forEach(crop => {
      const div = document.createElement('div');
      div.className = 'crop-card-item';
      div.innerHTML = `<div class="crop-icon">${crop.icon}</div><span>${crop.name}</span>`;
      div.onclick = () => {
        document.getElementById('landingSearchInput').value = crop.name;
        performLandingSearch(crop.name);
      };
      grid.appendChild(div);
    });
    
    document.getElementById('landingSearchBtn').onclick = () => performLandingSearch(document.getElementById('landingSearchInput').value.trim());
    document.getElementById('landingSearchInput').addEventListener('keypress', (e) => { if(e.key === 'Enter') performLandingSearch(e.target.value.trim()); });
    
    document.querySelectorAll('.filter-btn[data-category]').forEach(btn => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.category;
        if (!currentUser) { alert(t('login_required')); openLoginPopup(); return; }
        if (currentUser.role !== 'buyer') { alert(t('only_buyer')); return; }
        currentView = 'buyer';
        renderBuyerDashboard();
        setTimeout(() => {
          const buyerSearch = document.getElementById('buyerSearchInput');
          if (buyerSearch) { buyerSearch.value = category; triggerBuyerSearch(); }
        }, 150);
      });
    });
    
    document.getElementById('locationFilterBtn').addEventListener('click', () => {
      if (!currentUser) { alert(t('login_required')); openLoginPopup(); return; }
      if (currentUser.role !== 'buyer') { alert(t('only_buyer')); return; }
      currentView = 'buyer';
      renderBuyerDashboard();
      setTimeout(() => {
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(pos => {
            buyerLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            const buyerSearch = document.getElementById('buyerSearchInput');
            if (buyerSearch) buyerSearch.value = '';
            triggerBuyerSearch();
          }, () => alert(t('location_denied')));
        }
      }, 150);
    });
    
    applyTranslations();
  }

  function performLandingSearch(query) {
    if (!query) { alert(t('search_placeholder')); return; }
    if (!currentUser) { alert(t('login_required')); openLoginPopup(); return; }
    if (currentUser.role !== 'buyer') { alert(t('only_buyer')); return; }
    currentView = 'buyer';
    renderBuyerDashboard();
    setTimeout(() => {
      const buyerSearch = document.getElementById('buyerSearchInput');
      if (buyerSearch) { buyerSearch.value = query; triggerBuyerSearch(); }
    }, 150);
  }

  // ---------- FARMER DASHBOARD ----------
  function renderFarmerDashboard() {
    if (!currentUser || currentUser.role !== 'farmer') { alert(t('login_as_farmer')); openLoginPopup(); return; }
    currentView = 'farmer';
    dynamicDiv.innerHTML = `
      <div class="dashboard-section">
        <h2><i class="fas fa-tractor"></i> ${t('farmer_dash')} - ${currentUser.fullName || currentUser.username}</h2>
        <div class="card">
          <h3>🌾 ${t('add_crop')}</h3>
          <input id="cropName" placeholder="${t('crop_name')}">
          <input id="cropPrice" type="number" placeholder="${t('price_kg')}">
          <input id="cropVolume" placeholder="${t('volume')}">
          <input id="cropLocation" placeholder="${t('location')}">
          <div class="coord-row">
            <input id="cropLat" placeholder="Latitude">
            <input id="cropLng" placeholder="Longitude">
          </div>
          <button id="getLocationBtn" class="btn-primary">📍 ${t('get_location')}</button>
          <input type="file" id="cropImage" accept="image/*">
          <button id="addCropBtn" class="btn-primary">➕ ${t('add_crop_btn')}</button>
        </div>
        <div class="card"><h3>📋 ${t('my_crops')}</h3><div id="myCropsList"></div></div>
        <div class="card"><h3>💬 ${t('messages')}</h3><div id="farmerMessagesList"></div><div id="farmerReplyBox"></div></div>
      </div>`;
    loadMyCrops(); loadFarmerMessages();
    document.getElementById('getLocationBtn').onclick = () => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(p => {
          document.getElementById('cropLat').value = p.coords.latitude;
          document.getElementById('cropLng').value = p.coords.longitude;
        }, () => alert(t('location_denied')));
      }
    };
    document.getElementById('addCropBtn').onclick = () => {
      const name = document.getElementById('cropName').value.trim();
      const price = document.getElementById('cropPrice').value;
      const volume = document.getElementById('cropVolume').value.trim();
      const location = document.getElementById('cropLocation').value.trim();
      const lat = parseFloat(document.getElementById('cropLat').value);
      const lng = parseFloat(document.getElementById('cropLng').value);
      if (!name || !price || !volume || !location || isNaN(lat) || isNaN(lng)) { alert(t('fill_fields')); return; }
      const file = document.getElementById('cropImage').files[0];
      const process = (img) => {
        crops.push({ id: Date.now(), name, price: +price, volume, seller: currentUser.username, location, lat, lng, imageData: img || null });
        saveCrops(); loadMyCrops(); alert(t('crop_added'));
      };
      if (file) {
        const reader = new FileReader();
        reader.onload = e => process(e.target.result);
        reader.readAsDataURL(file);
      } else process(null);
    };
    applyTranslations();
  }

  function loadMyCrops() {
    const cont = document.getElementById('myCropsList');
    if (!cont) return;
    const my = crops.filter(c => c.seller === currentUser?.username);
    cont.innerHTML = my.length ? my.map(c => `
      <div class="card"><b>${c.name}</b> - ₹${c.price}/kg | 📦 ${c.volume}<br>📍 ${c.location}
      <button class="contact-btn" style="background:#b33;" onclick="deleteCrop(${c.id})">${t('remove')}</button></div>`).join('') : `<p>${t('no_crops')}</p>`;
  }
  window.deleteCrop = (id) => {
    if (confirm(t('remove') + '?')) {
      crops = crops.filter(c => c.id !== id);
      saveCrops(); loadMyCrops();
      if (window.refreshBuyerCrops) window.refreshBuyerCrops();
    }
  };

  let replyTarget = null;
  function loadFarmerMessages() {
    const cont = document.getElementById('farmerMessagesList');
    const box = document.getElementById('farmerReplyBox');
    if (!cont) return;
    const msgs = messages.filter(m => m.to === currentUser?.username);
    cont.innerHTML = msgs.length ? msgs.map(m => `
      <div class="msg-bubble"><strong>${t('from')} ${getUserDisplayName(m.from)}</strong> (${m.cropName})<br>${m.message}
      <button class="btn-primary" onclick="replyToBuyer('${m.from}','${m.cropName}')">${t('reply')}</button></div>`).join('') : `<p>${t('no_messages')}</p>`;
    box.innerHTML = replyTarget ? `
      <textarea id="replyText" rows="2" placeholder="${t('reply')}..."></textarea>
      <button class="btn-primary" onclick="sendFarmerReply()">${t('send')}</button>
      <button onclick="cancelReply()">${t('cancel')}</button>` : '';
  }
  window.replyToBuyer = (buyer, crop) => { replyTarget = { buyer, crop }; loadFarmerMessages(); };
  window.cancelReply = () => { replyTarget = null; loadFarmerMessages(); };
  window.sendFarmerReply = () => {
    if (!replyTarget) return;
    const txt = document.getElementById('replyText')?.value.trim();
    if (!txt) return alert(t('fill_fields'));
    messages.push({ id: Date.now(), from: currentUser.username, to: replyTarget.buyer, cropName: replyTarget.crop, message: txt, timestamp: new Date().toISOString() });
    saveMessages(); replyTarget = null; loadFarmerMessages(); alert(t('reply_sent'));
  };

  // ---------- BUYER DASHBOARD ----------
  function renderBuyerDashboard() {
    if (!currentUser || currentUser.role !== 'buyer') { alert(t('login_as_buyer')); openLoginPopup(); return; }
    currentView = 'buyer';
    dynamicDiv.innerHTML = `
      <div class="dashboard-section">
        <h2><i class="fas fa-shopping-cart"></i> ${t('buyer_dash')} - ${currentUser.fullName}</h2>
        <div class="search-section" style="margin-bottom:1rem; background:white;"><input id="buyerSearchInput" placeholder="${t('buyer_search')}"><button id="buyerSearchBtn">🔎 ${t('search_btn')}</button></div>
        <div id="searchResultsArea"></div>
        <div class="card">
          <h3>📊 ${t('market_price')} <span style="font-size:0.8rem; color:#666;">(Powered by AGMARKNET)</span></h3>
          <div class="flex-row" style="gap:10px;">
            <input type="text" id="priceCheckCrop" placeholder="Enter crop name (e.g., Tomato, Wheat)" style="flex:1;">
            <button class="btn-primary" id="checkPriceBtn"><i class="fas fa-chart-line"></i> Check Price</button>
          </div>
          <div id="priceResult" style="margin-top:15px;"></div>
        </div>
        <div class="card"><h3>🗺️ ${t('map_title')}</h3><div id="buyerMap"></div></div>
        <div class="card"><h3>🌿 ${t('all_crops')}</h3><div id="farmerCardsContainer"></div></div>
        <div class="card"><h3>💬 ${t('my_messages')}</h3><div id="buyerMessagesList"></div></div>
      </div>`;
    initBuyerMap(); loadFarmerCards(); loadBuyerMessages();
    document.getElementById('buyerSearchBtn').onclick = triggerBuyerSearch;
    document.getElementById('buyerSearchInput').addEventListener('keypress', e => { if(e.key==='Enter') triggerBuyerSearch(); });
    document.getElementById('checkPriceBtn').addEventListener('click', () => {
      const crop = document.getElementById('priceCheckCrop').value.trim();
      if (!crop) { alert('Please enter a crop name'); return; }
      checkMarketPrice(crop);
    });
    window.refreshBuyerCrops = loadFarmerCards;
    applyTranslations();
  }

  async function checkMarketPrice(crop) {
    const resultDiv = document.getElementById('priceResult');
    resultDiv.innerHTML = '<p><i class="fas fa-spinner fa-spin"></i> Fetching latest mandi prices...</p>';
    setTimeout(() => {
      const priceData = {
        'tomato': { price: '₹28 - ₹42/kg', mandi: 'Azadpur Mandi, Delhi', trend: 'up' },
        'wheat': { price: '₹2,350 - ₹2,520/quintal', mandi: 'Khanna Mandi, Punjab', trend: 'stable' },
        'rice': { price: '₹2,800 - ₹3,200/quintal', mandi: 'Karnal Mandi, Haryana', trend: 'up' },
        'onion': { price: '₹18 - ₹25/kg', mandi: 'Lasalgaon Mandi, Maharashtra', trend: 'down' },
        'potato': { price: '₹16 - ₹22/kg', mandi: 'Agra Mandi, UP', trend: 'stable' }
      };
      const cropLower = crop.toLowerCase();
      const data = priceData[cropLower] || { price: '₹25 - ₹40/kg', mandi: 'Local Mandi (estimated)', trend: 'stable' };
      const trendIcon = data.trend === 'up' ? '📈' : data.trend === 'down' ? '📉' : '📊';
      resultDiv.innerHTML = `
        <div style="background:#f0f7ed; padding:15px; border-radius:16px;">
          <h4 style="color:#1e4a1a;">${crop} - Current Market Price</h4>
          <p style="font-size:1.5rem; font-weight:bold; color:#2e7d32;">${data.price} ${trendIcon}</p>
          <p><i class="fas fa-store"></i> ${data.mandi}</p>
          <p style="font-size:0.85rem; color:#666;">Source: AGMARKNET / e-NAM | Updated: ${new Date().toLocaleDateString()}</p>
          <hr style="margin:10px 0;">
          <p><i class="fas fa-robot"></i> <strong>AI Insight:</strong> ${data.trend === 'up' ? 'Prices are rising due to seasonal demand. Consider selling now.' : data.trend === 'down' ? 'Prices are softening. If you can store, wait 2-3 weeks.' : 'Market is stable. Good time for both buying and selling.'}</p>
        </div>
      `;
    }, 1000);
  }

  function loadFarmerCards() {
    const container = document.getElementById('farmerCardsContainer');
    if (!container) return;
    const cropsBySeller = {};
    crops.forEach(crop => { if (!cropsBySeller[crop.seller]) cropsBySeller[crop.seller] = []; cropsBySeller[crop.seller].push(crop); });
    if (Object.keys(cropsBySeller).length === 0) { container.innerHTML = `<p>${t('no_crops')}</p>`; return; }
    let html = '';
    for (const seller in cropsBySeller) {
      const sellerCrops = cropsBySeller[seller];
      const farmer = users.find(u => u.username === seller) || { fullName: seller, profilePic: '', phone: 'N/A', address: sellerCrops[0]?.location || '' };
      html += `<div class="farmer-card"><div class="farmer-header"><div class="farmer-avatar">${farmer.profilePic ? `<img src="${farmer.profilePic}" alt="${farmer.fullName}">` : '<i class="fas fa-user"></i>'}</div><div class="farmer-info"><h3>${farmer.fullName}</h3><p><i class="fas fa-map-marker-alt"></i> ${farmer.address || sellerCrops[0]?.location}</p><p><i class="fas fa-phone"></i> ${farmer.phone}</p></div></div><div class="crop-list">`;
      sellerCrops.forEach(crop => { html += `<div class="crop-item"><div class="crop-item-img">${crop.imageData ? `<img src="${crop.imageData}" alt="${crop.name}">` : '<i class="fas fa-seedling"></i>'}</div><div class="crop-item-details"><strong>${crop.name}</strong><br>₹${crop.price}/kg | ${crop.volume}</div></div>`; });
      html += `</div><div class="action-buttons"><button class="action-btn" onclick="contactFarmer('${seller}', '${sellerCrops[0]?.name}')"><i class="fas fa-comment"></i> ${t('chat')}</button><button class="action-btn payment-btn" onclick="simulatePayment('${seller}')"><i class="fas fa-rupee-sign"></i> ${t('payment')}</button><button class="action-btn" onclick="contactFarmer('${seller}', '${sellerCrops[0]?.name}')"><i class="fas fa-phone"></i> ${t('contact')}</button></div></div>`;
    }
    container.innerHTML = html;
  }
  window.simulatePayment = (farmer) => { alert(`Payment simulation to ${getUserDisplayName(farmer)}.`); };

  function getDistance(lat1,lng1,lat2,lng2) { if (!lat2||!lng2) return 9999; const R=6371, dLat=(lat2-lat1)*Math.PI/180, dLng=(lng2-lng1)*Math.PI/180; const a=Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2; return R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a)); }
  function triggerBuyerSearch() {
    const query = document.getElementById('buyerSearchInput').value.trim().toLowerCase();
    const resDiv = document.getElementById('searchResultsArea');
    if (!query && !buyerLocation) { resDiv.innerHTML=''; return; }
    if (!buyerLocation) {
      resDiv.innerHTML=`<p>${t('getting_location')}</p>`;
      navigator.geolocation.getCurrentPosition(pos => { buyerLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude }; triggerBuyerSearch(); }, () => { resDiv.innerHTML=`<p>${t('location_off')}</p>`; showUnsorted(query,resDiv); });
      return;
    }
    let matched = query ? crops.filter(c => c.name.toLowerCase().includes(query)) : [...crops];
    if (!matched.length) { resDiv.innerHTML=`<p>${t('no_results')} "${query}"</p>`; return; }
    matched = matched.map(c => ({...c, dist: getDistance(buyerLocation.lat, buyerLocation.lng, c.lat, c.lng)})).sort((a,b)=>a.dist-b.dist);
    resDiv.innerHTML = `<h4>🔍 ${t('nearest')}</h4>` + matched.map(c => `<div class="card"><b>${c.name}</b> - ₹${c.price}/kg | 📦 ${c.volume}<br>👨‍🌾 ${getUserDisplayName(c.seller)}<br>📍 ${c.location}<br>📏 ${c.dist.toFixed(1)} km <button class="contact-btn" onclick="contactFarmer('${c.seller}','${c.name}')">${t('contact')}</button></div>`).join('');
  }
  function showUnsorted(query,div) { let matched = query ? crops.filter(c => c.name.toLowerCase().includes(query)) : [...crops]; div.innerHTML = matched.length ? matched.map(c => `<div class="card"><b>${c.name}</b> - ₹${c.price}/kg | ${c.volume}<br>${getUserDisplayName(c.seller)}<br>📍 ${c.location} <button class="contact-btn" onclick="contactFarmer('${c.seller}','${c.name}')">${t('contact')}</button></div>`).join('') : `<p>${t('no_results')}</p>`; }
  function initBuyerMap() {
    const mapDiv = document.getElementById('buyerMap'); if (!mapDiv) return; if (mapInstance) mapInstance.remove();
    mapInstance = L.map('buyerMap').setView([20.5937,78.9629],5); L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png').addTo(mapInstance);
    if (navigator.geolocation) { navigator.geolocation.getCurrentPosition(pos => { buyerLocation = { lat: pos.coords.latitude, lng: pos.coords.longitude }; L.marker([buyerLocation.lat, buyerLocation.lng]).bindPopup(`📍 ${t('you')}`).addTo(mapInstance); mapInstance.setView([buyerLocation.lat, buyerLocation.lng], 10); const farmers = [...new Map(crops.map(c => [c.seller, c])).values()]; farmers.forEach(f => { const dist = getDistance(buyerLocation.lat, buyerLocation.lng, f.lat, f.lng); L.marker([f.lat, f.lng]).bindPopup(`<b>${getUserDisplayName(f.seller)}</b><br>${f.location}<br>📏 ${dist.toFixed(1)} km`).addTo(mapInstance); }); }); }
  }
  function loadBuyerMessages() { const cont = document.getElementById('buyerMessagesList'); if (!cont) return; const rel = messages.filter(m => m.to === currentUser?.username || m.from === currentUser?.username); cont.innerHTML = rel.length ? rel.map(m => `<div class="msg-bubble"><strong>${m.from===currentUser.username ? `${t('to')} ${getUserDisplayName(m.to)}` : `${t('from')} ${getUserDisplayName(m.from)}`}</strong> (${m.cropName})<br>${m.message}</div>`).join('') : `<p>${t('no_messages')}</p>`; }
  window.contactFarmer = (farmerUser, cropName) => { if (!currentUser) { alert(t('login_required')); openLoginPopup(); return; } const msg = prompt(`${t('contact')} ${getUserDisplayName(farmerUser)} ${cropName}:`); if (msg?.trim()) { messages.push({ id: Date.now(), from: currentUser.username, to: farmerUser, cropName, message: msg.trim(), timestamp: new Date().toISOString() }); saveMessages(); alert(t('message_sent')); loadBuyerMessages(); } };

  // ---------- GOVERNMENT DASHBOARD ----------
  function renderGovtDashboard() {
    if (!currentUser || currentUser.role !== 'govt') { alert('Unauthorized'); renderLandingPage(); return; }
    currentView = 'govt';
    const totalFarmers = users.filter(u => u.role === 'farmer').length;
    const totalBuyers = users.filter(u => u.role === 'buyer').length;
    const totalCrops = crops.length;
    dynamicDiv.innerHTML = `
      <div class="dashboard-section">
        <h2><i class="fas fa-landmark"></i> ${t('govt_dash')} - ${currentUser.name || 'Officer'}</h2>
        <div class="stats-grid">
          <div class="stat-card"><i class="fas fa-tractor"></i><h3>${totalFarmers}</h3><p>${t('total_farmers')}</p></div>
          <div class="stat-card"><i class="fas fa-shopping-cart"></i><h3>${totalBuyers}</h3><p>${t('total_buyers')}</p></div>
          <div class="stat-card"><i class="fas fa-seedling"></i><h3>${totalCrops}</h3><p>${t('total_crops')}</p></div>
        </div>
        <div class="card"><h3>👨‍🌾 All Farmers & Crops</h3><div id="govtFarmerList"></div></div>
        <div class="card"><h3>📊 ${t('recent_activity')}</h3><div id="govtActivityList"></div></div>
      </div>
    `;
    const farmerContainer = document.getElementById('govtFarmerList');
    const farmers = users.filter(u => u.role === 'farmer');
    let farmerHtml = '';
    farmers.forEach(f => {
      const farmerCrops = crops.filter(c => c.seller === f.username);
      farmerHtml += `<div class="farmer-card"><div class="farmer-header"><div class="farmer-avatar"><i class="fas fa-user"></i></div><div class="farmer-info"><h3>${f.fullName}</h3><p><i class="fas fa-phone"></i> ${f.phone} | ${f.email}</p><p><i class="fas fa-map-marker-alt"></i> ${f.address}</p></div></div><div class="crop-list">`;
      farmerCrops.forEach(c => { farmerHtml += `<div class="crop-item"><div class="crop-item-img"><i class="fas fa-seedling"></i></div><div class="crop-item-details"><strong>${c.name}</strong><br>₹${c.price}/kg | ${c.volume}</div></div>`; });
      farmerHtml += `</div></div>`;
    });
    farmerContainer.innerHTML = farmerHtml || '<p>No farmers registered.</p>';
    const activityDiv = document.getElementById('govtActivityList');
    const recentMessages = messages.slice(-5).reverse();
    activityDiv.innerHTML = recentMessages.length ? recentMessages.map(m => `<div class="msg-bubble"><strong>${getUserDisplayName(m.from)} → ${getUserDisplayName(m.to)}</strong> (${m.cropName})<br>${m.message}</div>`).join('') : '<p>No recent activity.</p>';
    applyTranslations();
  }

  // ---------- PROFILE SECTION ----------
  function showProfileSection() {
    if (!currentUser) { openLoginPopup(); return; }
    currentView = 'profile';
    dynamicDiv.innerHTML = `
      <div class="dashboard-section">
        <h2><i class="fas fa-user-edit"></i> ${t('edit_profile')}</h2>
        <div style="text-align:center;">
          <img id="profilePreview" src="${currentUser.profilePic || ''}" class="profile-pic-large" style="${currentUser.profilePic ? '' : 'display:none;'}">
          <div id="profilePlaceholder" class="profile-pic-large" style="display:${currentUser.profilePic ? 'none' : 'flex'};align-items:center;justify-content:center;background:#eef2eb;"><i class="fas fa-user-circle" style="font-size:4rem;color:#2e7d32;"></i></div>
          <input type="file" id="profilePicInput" accept="image/*" style="margin:10px 0;">
        </div>
        <div class="card">
          <div class="form-group"><i class="fas fa-user"></i><input id="editFullName" placeholder="${t('full_name')}" value="${currentUser.fullName || ''}"></div>
          <div class="form-group"><i class="fas fa-phone"></i><input id="editPhone" placeholder="${t('phone')}" value="${currentUser.phone || ''}"></div>
          <div class="form-group"><i class="fas fa-envelope"></i><input id="editEmail" placeholder="${t('email')}" value="${currentUser.email || ''}"></div>
          <div class="form-group"><i class="fas fa-map-marker-alt"></i><input id="editAddress" placeholder="${t('address')}" value="${currentUser.address || ''}"></div>
          <button class="btn-primary" id="saveProfileBtn"><i class="fas fa-save"></i> ${t('save_changes')}</button>
          <button class="btn-primary" style="background:#888;" id="cancelProfileBtn">${t('cancel')}</button>
        </div>
      </div>`;
    const picInput = document.getElementById('profilePicInput'); const preview = document.getElementById('profilePreview'); const placeholder = document.getElementById('profilePlaceholder');
    picInput.addEventListener('change', (e) => { const file = e.target.files[0]; if (file) { const reader = new FileReader(); reader.onload = (ev) => { preview.src = ev.target.result; preview.style.display = 'block'; placeholder.style.display = 'none'; }; reader.readAsDataURL(file); } else { preview.style.display = 'none'; placeholder.style.display = 'flex'; } });
    document.getElementById('saveProfileBtn').onclick = () => { currentUser.fullName = document.getElementById('editFullName').value.trim() || currentUser.fullName; currentUser.phone = document.getElementById('editPhone').value.trim(); currentUser.email = document.getElementById('editEmail').value.trim(); currentUser.address = document.getElementById('editAddress').value.trim(); const file = picInput.files[0]; if (file) { const reader = new FileReader(); reader.onload = (ev) => { currentUser.profilePic = ev.target.result; finalizeProfileUpdate(); }; reader.readAsDataURL(file); } else finalizeProfileUpdate(); };
    function finalizeProfileUpdate() { const idx = users.findIndex(u => u.username === currentUser.username); if (idx !== -1) { users[idx] = { ...currentUser }; saveUsers(); } updateHeaderUser(); alert(t('profile_updated')); renderLandingPage(); }
    document.getElementById('cancelProfileBtn').onclick = () => renderLandingPage();
    applyTranslations();
  }

  // Login / Signup
  document.getElementById('doLoginBtn').onclick = () => {
    const uname = document.getElementById('loginUsername').value.trim();
    const pwd = document.getElementById('loginPassword').value.trim();
    const user = users.find(u => u.username === uname && u.password === pwd);
    if (!user) { alert(t('invalid_creds')); return; }
    currentUser = user; updateHeaderUser(); closeLoginPopup(); renderLandingPage();
    alert(`${t('welcome')} ${currentUser.fullName || currentUser.username}`);
  };
  document.getElementById('doSignupBtn').onclick = () => {
    const full = document.getElementById('signupFullName').value.trim();
    const uname = document.getElementById('signupUsername').value.trim();
    const pwd = document.getElementById('signupPassword').value.trim();
    const role = document.getElementById('signupRole').value;
    if (!full || !uname || !pwd) { alert(t('all_fields')); return; }
    if (users.find(u => u.username === uname)) { alert(t('username_exists')); return; }
    users.push({ username: uname, password: pwd, role, fullName: full, phone: '', email: '', address: '', profilePic: '' });
    saveUsers(); alert(t('account_created')); setActiveTab('login');
    document.getElementById('loginUsername').value = uname; document.getElementById('loginPassword').value = '';
  };
  document.getElementById('doGovtLoginBtn').onclick = () => {
    const id = document.getElementById('govtId').value.trim();
    const pwd = document.getElementById('govtPassword').value.trim();
    const govtUser = govtUsers.find(g => g.id === id && g.password === pwd);
    if (!govtUser) { alert('Invalid Government ID or Security Code'); return; }
    currentUser = { ...govtUser, role: 'govt' };
    updateHeaderUser();
    closeGovtLoginPopup();
    renderGovtDashboard();
    alert(`Welcome, ${govtUser.name}`);
  };

  // ---------- CHATBOT ----------
  const chatWindow = document.getElementById('chatWindow');
  const toggleChatBtn = document.getElementById('toggleChatBtn');
  const closeChat = document.getElementById('closeChat');
  const chatMessages = document.getElementById('chatMessages');
  const chatInput = document.getElementById('chatInput');
  const sendChatBtn = document.getElementById('sendChatBtn');
  toggleChatBtn.addEventListener('click', () => { chatWindow.style.display = chatWindow.style.display === 'none' ? 'block' : 'none'; });
  closeChat.addEventListener('click', () => { chatWindow.style.display = 'none'; });
  const offlineResponses = {
    'pm-kisan': 'PM-KISAN provides ₹6,000 per year to eligible farmer families in three installments of ₹2,000 each.',
    'e-nam': 'e-NAM is a pan-India electronic trading portal connecting APMC mandis.',
    'scheme': 'Key schemes: PM-KISAN, e-NAM, PMFBY, KCC, Soil Health Card, PM-KUSUM.',
    'price': 'Check live mandi prices using the Market Price checker above.',
    'tomato': 'Tomato prices currently around ₹28-42/kg in major mandis.',
    'wheat': 'Wheat MSP is ₹2,425/quintal; market ₹2,350-2,520/quintal.',
    'default': 'I can help with crop prices, schemes, and farming tips!'
  };
  async function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;
    chatMessages.innerHTML += `<div style="text-align:right; margin:10px 0;"><span style="background:#2e7d32; color:white; padding:8px 15px; border-radius:20px; display:inline-block;">${message}</span></div>`;
    chatInput.value = '';
    chatMessages.innerHTML += `<div id="typingIndicator" style="color:#888; padding:5px;"><i class="fas fa-spinner fa-spin"></i> Kisan AI is typing...</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
    let response = '';
    const lowerMsg = message.toLowerCase();
    let matched = false;
    for (const [keyword, reply] of Object.entries(offlineResponses)) {
      if (lowerMsg.includes(keyword)) { response = reply; matched = true; break; }
    }
    if (!matched) response = offlineResponses.default;
    document.getElementById('typingIndicator')?.remove();
    chatMessages.innerHTML += `<div class="msg-bubble"><i class="fas fa-robot"></i> <strong>Kisan AI:</strong> ${response}</div>`;
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  sendChatBtn.addEventListener('click', sendChatMessage);
  chatInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') sendChatMessage(); });

  // Menu actions
  document.getElementById('menuHome').onclick = (e) => { e.preventDefault(); renderLandingPage(); closeSidebar(); };
  document.getElementById('menuFarmerDash').onclick = (e) => { e.preventDefault(); renderFarmerDashboard(); closeSidebar(); };
  document.getElementById('menuBuyerDash').onclick = (e) => { e.preventDefault(); renderBuyerDashboard(); closeSidebar(); };
  document.getElementById('menuProfile').onclick = (e) => { e.preventDefault(); showProfileSection(); closeSidebar(); };
  document.getElementById('menuLanguage').onclick = (e) => { e.preventDefault(); closeSidebar(); };
  document.getElementById('menuLogout').onclick = (e) => { e.preventDefault(); currentUser = null; updateHeaderUser(); renderLandingPage(); closeSidebar(); };
  document.getElementById('menuAIPrice').onclick = (e) => { 
    e.preventDefault(); 
    closeSidebar();
    if (currentView === 'landing') {
      document.querySelector('.info-cards-section')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      openModal('marketPriceModal');
    }
  };

  // API Service Layer
const API_BASE = 'http://localhost:5000/api';

const api = {
  // Auth
  async register(userData) {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },
  
  async login(username, password) {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return res.json();
  },
  
  async updateProfile(userData) {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    return res.json();
  },
  
  async govtLogin(govtId, password) {
    const res = await fetch(`${API_BASE}/auth/govt/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ govtId, password })
    });
    return res.json();
  },
  
  // Crops
  async getCrops() {
    const res = await fetch(`${API_BASE}/crops`);
    return res.json();
  },
  
  async addCrop(cropData) {
    const res = await fetch(`${API_BASE}/crops`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cropData)
    });
    return res.json();
  },
  
  async getFarmerCrops(farmerId) {
    const res = await fetch(`${API_BASE}/crops/farmer/${farmerId}`);
    return res.json();
  },
  
  async deleteCrop(cropId) {
    const res = await fetch(`${API_BASE}/crops/${cropId}`, {
      method: 'DELETE'
    });
    return res.json();
  },
  
  // Messages
  async sendMessage(messageData) {
    const res = await fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(messageData)
    });
    return res.json();
  },
  
  async getUserMessages(userId) {
    const res = await fetch(`${API_BASE}/messages/user/${userId}`);
    return res.json();
  },
  
  // Government
  async getGovtStats() {
    const res = await fetch(`${API_BASE}/govt/stats`);
    return res.json();
  },
  
  async getGovtFarmers() {
    const res = await fetch(`${API_BASE}/govt/farmers`);
    return res.json();
  },
  
  // Market
  async getMarketPrice(crop) {
    const res = await fetch(`${API_BASE}/market/price/${crop}`);
    return res.json();
  }
};

  // Initialize
  renderLandingPage();
  updateHeaderUser();
  applyTranslations();
})();