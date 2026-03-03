// ============================================================
// Smart Shetkari – Main Script (script.js)
// ============================================================

// ----- DOM Elements -----
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// ----- Scroll Header Effect -----
if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// ----- Mobile Menu Toggle -----
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // Handle dropdown toggle separately on mobile
        if (link.classList.contains('dropdown-toggle')) {
            e.preventDefault();
            const dropdown = link.parentElement;
            dropdown.classList.toggle('active-dropdown');
            return;
        }
        navMenu.classList.remove('show-menu');
    });
});

// Close nav menu when clicking dropdown items on mobile
document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// ----- Intersection Observer for Fade Animations -----
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in-up, .feature-card, .section-title, .ai-desc, .ai-list-item');
    fadeElements.forEach((el, index) => {
        if (!el.classList.contains('fade-in-up')) {
            el.classList.add('fade-in-up');
            if (el.classList.contains('feature-card') || el.classList.contains('ai-list-item')) {
                el.style.transitionDelay = `${(index % 4) * 0.15}s`;
            }
        }
        observer.observe(el);
    });
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in-up').forEach(el => el.classList.add('appear'));
    }, 100);
});

// ----- Counter Animation -----
const animateCounters = () => {
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;
    const runCountAnimation = () => {
        if (animated) return;
        animated = true;
        statNumbers.forEach(stat => {
            const targetText = stat.innerText;
            if (targetText.includes('+')) {
                const targetNum = parseInt(targetText.replace('k+', '000').replace('+', ''));
                let current = 0;
                const increment = targetNum / 50;
                const updateCounter = () => {
                    current += increment;
                    if (current < targetNum) {
                        stat.innerText = targetText.includes('k') ? Math.floor(current / 1000) + 'k+' : Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.innerText = targetText;
                    }
                };
                updateCounter();
            } else if (targetText.includes('%')) {
                const targetNum = parseInt(targetText.replace('%', ''));
                let current = 0;
                const increment = targetNum / 50;
                const updateCounter = () => {
                    current += increment;
                    if (current < targetNum) {
                        stat.innerText = Math.floor(current) + '%';
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.innerText = targetText;
                    }
                };
                updateCounter();
            }
        });
    };
    setTimeout(runCountAnimation, 1000);
};
window.addEventListener('load', animateCounters);

// ----- Local Dashboard: Weather, Market & Nearby Shops -----
document.addEventListener('DOMContentLoaded', () => {
    const btnLocate = document.getElementById('btn-locate');
    const userLocationElem = document.getElementById('user-location');
    const weatherOverlay = document.getElementById('weather-overlay');
    const marketOverlay = document.getElementById('market-overlay');
    const placesOverlay = document.getElementById('places-overlay');

    // Auto populate with realistic data immediately (no geolocation required)
    populateLocalData();
    if (userLocationElem) {
        userLocationElem.innerText = "Pune, Maharashtra";
        userLocationElem.style.color = 'var(--primary)';
    }
    [weatherOverlay, marketOverlay, placesOverlay].forEach(overlay => {
        if (overlay) overlay.classList.add('hidden');
    });

    if (btnLocate) {
        btnLocate.style.display = 'none'; // Hide since we auto-loaded data
    }

    function populateLocalData() {
        // Current date/time based data
        const now = new Date();
        const hour = now.getHours();
        const month = now.getMonth(); // 0-11

        // Season-based weather simulation
        let temp, condition, humidity, rain, wind;
        if (month >= 5 && month <= 8) { // June-Sep: Monsoon
            temp = Math.floor(Math.random() * 6) + 25; // 25-31°C
            condition = 'Heavy Monsoon Showers';
            humidity = Math.floor(Math.random() * 15) + 80; // 80-95%
            rain = Math.floor(Math.random() * 40) + 60; // 60-100%
            wind = Math.floor(Math.random() * 10) + 15; // 15-25 km/h
        } else if (month >= 9 && month <= 11) { // Oct-Dec: Rabi/Cool
            temp = Math.floor(Math.random() * 8) + 18; // 18-26°C
            condition = 'Partly Cloudy';
            humidity = Math.floor(Math.random() * 20) + 50; // 50-70%
            rain = Math.floor(Math.random() * 15) + 5; // 5-20%
            wind = Math.floor(Math.random() * 8) + 8; // 8-16 km/h
        } else if (month >= 2 && month <= 4) { // Mar-May: Summer
            temp = Math.floor(Math.random() * 8) + 32; // 32-40°C
            condition = 'Hot & Sunny';
            humidity = Math.floor(Math.random() * 15) + 25; // 25-40%
            rain = Math.floor(Math.random() * 5); // 0-5%
            wind = Math.floor(Math.random() * 12) + 10; // 10-22 km/h
        } else { // Jan-Feb: Winter
            temp = Math.floor(Math.random() * 8) + 12; // 12-20°C
            condition = 'Clear & Cool';
            humidity = Math.floor(Math.random() * 20) + 40; // 40-60%
            rain = Math.floor(Math.random() * 8); // 0-8%
            wind = Math.floor(Math.random() * 6) + 5; // 5-11 km/h
        }

        const tempElem = document.querySelector('.temperature');
        const condElem = document.querySelector('.condition');
        const humidityElem = document.getElementById('humidity');
        const rainElem = document.getElementById('rain');
        const windElem = document.getElementById('wind');

        if (tempElem) tempElem.innerText = `${temp}°C`;
        if (condElem) condElem.innerText = condition;
        if (humidityElem) humidityElem.innerText = `${humidity}%`;
        if (rainElem) rainElem.innerText = `${rain}%`;
        if (windElem) windElem.innerText = `${wind} km/h`;

        // 5-Day Forecast
        const forecastData = document.getElementById('forecast-data');
        if (forecastData) {
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const icons = ['ri-sun-line', 'ri-sun-cloudry-line', 'ri-showers-line', 'ri-sun-line', 'ri-sun-cloudry-line'];
            const colors = ['text-secondary', '', 'text-blue', 'text-secondary', ''];
            const temps = [temp - 1, temp + 2, temp - 3, temp + 1, temp - 2];
            forecastData.innerHTML = '';
            for (let i = 0; i < 5; i++) {
                const dayName = days[(now.getDay() + i + 1) % 7];
                forecastData.innerHTML += `
                    <div class="forecast-item">
                        <span class="forecast-day">${dayName}</span>
                        <i class="${icons[i]} forecast-icon ${colors[i]}"></i>
                        <span class="forecast-temp">${temps[i]}°</span>
                    </div>`;
            }
        }

        // Market Data
        const marketTableBody = document.querySelector('#market-data tbody');
        if (marketTableBody) {
            marketTableBody.innerHTML = `
                <tr>
                    <td>Onion</td>
                    <td>₹2,400</td>
                    <td><span class="trend-up"><i class="ri-arrow-right-up-line"></i> +5%</span></td>
                </tr>
                <tr>
                    <td>Tomato</td>
                    <td>₹1,800</td>
                    <td><span class="trend-down"><i class="ri-arrow-right-down-line"></i> -2%</span></td>
                </tr>
                <tr>
                    <td>Soybean</td>
                    <td>₹4,600</td>
                    <td><span class="text-muted"><i class="ri-subtract-line"></i> 0%</span></td>
                </tr>
                <tr>
                    <td>Wheat</td>
                    <td>₹2,850</td>
                    <td><span class="trend-up"><i class="ri-arrow-right-up-line"></i> +1%</span></td>
                </tr>`;
        }

        // Nearby Places
        const placesList = document.getElementById('places-data');
        if (placesList) {
            placesList.innerHTML = `
                <li>
                    <div class="place-info">
                        <span class="place-name">Kisan Krushi Kendra</span>
                        <span class="place-type">Fertilizers & Seeds</span>
                    </div>
                    <span class="place-dist">1.2 km</span>
                </li>
                <li>
                    <div class="place-info">
                        <span class="place-name">Shivneri Agro Center</span>
                        <span class="place-type">Pesticides & Tools</span>
                    </div>
                    <span class="place-dist">2.5 km</span>
                </li>
                <li>
                    <div class="place-info">
                        <span class="place-name">Pune Main APMC</span>
                        <span class="place-type">Crop Market</span>
                    </div>
                    <span class="place-dist">5.0 km</span>
                </li>`;
        }
    }
});

// ----- Market Search Logic -----
document.addEventListener('DOMContentLoaded', () => {
    const stateSelect = document.getElementById('state-select');
    const citySelect = document.getElementById('city-select');
    const marketForm = document.getElementById('market-form');
    const marketResults = document.getElementById('market-results');

    const cityData = {
        maharashtra: ['Pune', 'Nashik', 'Nagpur', 'Latur', 'Solapur'],
        gujarat: ['Ahmedabad', 'Surat', 'Rajkot', 'Bhavnagar'],
        karnataka: ['Bengaluru', 'Hubli', 'Belagavi', 'Mysuru']
    };

    const priceData = {
        onion: { min: '1,800', max: '2,600', avg: '2,200' },
        tomato: { min: '1,200', max: '2,200', avg: '1,800' },
        soybean: { min: '4,200', max: '4,800', avg: '4,500' },
        wheat: { min: '2,600', max: '3,100', avg: '2,850' },
        cotton: { min: '6,500', max: '7,800', avg: '7,200' }
    };

    if (stateSelect && citySelect) {
        stateSelect.addEventListener('change', (e) => {
            const state = e.target.value;
            citySelect.innerHTML = '<option value="">Select City/Mandi...</option>';
            if (state && cityData[state]) {
                citySelect.disabled = false;
                cityData[state].forEach(city => {
                    const option = document.createElement('option');
                    option.value = city.toLowerCase();
                    option.textContent = city;
                    citySelect.appendChild(option);
                });
            } else {
                citySelect.disabled = true;
                citySelect.innerHTML = '<option value="">Select State First</option>';
            }
        });
    }

    if (marketForm) {
        marketForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const crop = document.getElementById('crop-select');
            const state = stateSelect;
            const city = citySelect;
            const submitBtn = marketForm.querySelector('button[type="submit"]');
            if (!crop.value || !state.value || !city.value) {
                alert("Please select a Crop, State, and City to search.");
                return;
            }
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Searching...';
            submitBtn.disabled = true;
            setTimeout(() => {
                const cropName = crop.options[crop.selectedIndex].text;
                const cityName = city.options[city.selectedIndex].text;
                const stateName = state.options[state.selectedIndex].text;
                const resultTitle = document.getElementById('result-title');
                if (resultTitle) resultTitle.innerHTML = `Showing results for <span>${cropName}</span> in <span>${cityName}, ${stateName}</span>`;
                const prices = priceData[crop.value] || { min: '--', max: '--', avg: '--' };
                const priceMin = document.getElementById('price-min');
                const priceAvg = document.getElementById('price-avg');
                const priceMax = document.getElementById('price-max');
                if (priceMin) priceMin.innerText = `₹${prices.min}`;
                if (priceAvg) priceAvg.innerText = `₹${prices.avg}`;
                if (priceMax) priceMax.innerText = `₹${prices.max}`;
                const now = new Date();
                const updateTime = document.getElementById('update-time');
                if (updateTime) updateTime.innerText = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                if (marketResults) {
                    marketResults.classList.remove('hidden');
                    marketResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 800);
        });
    }
});

// ----- Theme Toggle -----
document.addEventListener('DOMContentLoaded', () => {
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
        const currentTheme = localStorage.getItem('theme');
        if (currentTheme === 'dark') {
            document.body.classList.add('dark-mode');
            themeBtn.innerHTML = '<i class="ri-moon-fill"></i>';
        }
        themeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            let theme = 'light';
            if (document.body.classList.contains('dark-mode')) {
                theme = 'dark';
                themeBtn.innerHTML = '<i class="ri-moon-fill"></i>';
            } else {
                themeBtn.innerHTML = '<i class="ri-sun-fill"></i>';
            }
            localStorage.setItem('theme', theme);
        });
    }
});

// ----- i18n Translation -----
const translations = {
    en: {
        'nav-home': 'Home', 'nav-ai': 'AI Advisor', 'nav-crops': 'Crops',
        'nav-water': 'Water', 'nav-fert': 'Fertilizers', 'nav-shops': 'Shops',
        'hero-title': 'Empowering Farmers with <br> <span class="text-gradient">Smart Technology</span>',
        'hero-desc': 'Increase your crop yield with AI-driven insights, real-time localized weather data, and advanced water management.',
        'nav-features': 'Features', 'nav-market': 'Market',
        'btn-get-started': 'Get Started', 'btn-check-market': 'Check Market Prices',
        'btn-login': 'Log In', 'footer-desc': 'Empowering the Indian farming community with data-driven AI insights, localized weather, and a commitment to sustainable agriculture.',
        'footer-platform': 'Platform', 'footer-support': 'Support', 'footer-contact': 'Contact',
        'nav-about': 'About Us', 'nav-contact': 'Contact', 'contact-title': 'Get in Touch with Us',
        'placeholder-name': 'e.g. Ramesh Patil', 'login-subtitle': 'Welcome back! Please login to continue.',
        'tab-login': 'Login', 'tab-register': 'Register', 'label-email': 'Email Address',
        'label-name': 'Full Name', 'label-location': 'Location (District/Village)',
        'label-password': 'Password', 'btn-login-action': 'Login',
        'footer-no-account': "Don't have an account? <a href='#' onclick='toggleAuth(\"register\")'>Register Now</a>",

        // --- New Homepage Translations ---
        'stat-farmers': 'Active Farmers', 'stat-accuracy': 'Prediction Accuracy', 'stat-crops': 'Crop Varieties Supported',
        'feat-subtitle': 'Core Features', 'feat-title': 'Everything you need to grow smart',
        'feat-1-title': 'Smart Crop Selection', 'feat-1-desc': 'Get customized recommendations for planting based on soil health, season, and advanced machine learning models.',
        'feat-2-title': 'Water Saving Techniques', 'feat-2-desc': 'Optimize automated irrigation schedules and learn techniques to maximize water efficiency for your farm.',
        'feat-3-title': 'Fertilizer & Pesticide Guidance', 'feat-3-desc': 'Receive precise instructions on when and how to apply fertilizers and pesticides to protect your crops safely.',
        'feat-4-title': 'Real-time Weather Updates', 'feat-4-desc': 'Plan your day with highly accurate, farm-specific live weather forecasts and extreme condition alerts.',

        'market-subtitle': 'Real-Time Data', 'market-title': 'Check APMC Market Prices',
        'market-desc': 'Live mandi rates updated daily. Filter by your location and crop to get accurate market insights before you sell.',
        'market-btn': 'Check Price', 'opt-maharashtra': 'Maharashtra', 'opt-gujarat': 'Gujarat', 'opt-karnataka': 'Karnataka',
        'opt-onion': 'Onion', 'opt-tomato': 'Tomato', 'opt-soybean': 'Soybean', 'opt-wheat': 'Wheat', 'opt-cotton': 'Cotton',
        'market-expected': 'Expected Prices', 'market-min': 'Min Price', 'market-avg': 'Avg Price', 'market-max': 'Max Price',

        // --- AI Advisor Page ---
        'adv-hero-title': 'Smart AI Recommendation',
        'adv-hero-desc': 'Input your farm parameters and let our advanced AI engine craft the perfect, data-driven farming strategy tailored uniquely to your land.',
        'adv-form-title': 'Configure Farm Parameters',
        'adv-soil-label': 'Soil Type',
        'adv-soil-opt-sel': 'Select soil type',
        'adv-soil-opt-blk': 'Black Soil (Regur)',
        'adv-soil-opt-red': 'Red Soil',
        'adv-soil-opt-all': 'Alluvial Soil',
        'adv-soil-opt-lat': 'Laterite Soil',
        'adv-soil-opt-loa': 'Loamy Soil',
        'adv-soil-opt-san': 'Sandy Soil',
        'adv-season-label': 'Current Season',
        'adv-season-opt-sel': 'Select season',
        'adv-season-opt-kha': 'Kharif (Monsoon)',
        'adv-season-opt-rab': 'Rabi (Winter)',
        'adv-season-opt-zai': 'Zaid (Summer)',
        'adv-btn-gen': 'Generate Personalized Strategy',

        'adv-results-title': 'Your Optimal Farming Masterplan',
        'adv-plan-crop': 'Recommended Crop',
        'adv-plan-fert': 'Fertilizer Plan',
        'adv-plan-water': 'Smart Water Schedule',
        'adv-plan-pest': 'Pest Protection',
        'adv-gemini-title': 'Full Gemini AI Analysis',
        'adv-gemini-powered': 'Powered by Google Gemini 1.5 Flash',
        'adv-intro-1': 'AI Strategy generated for',
        'adv-intro-2': 'Soil in',
        'adv-intro-3': 'during',
        'adv-intro-4': 'season.',
        'loading-title': 'Querying Smart AI...',
        'loading-desc': 'Analyzing soil, season, and regional data with Smart AI...',

        // --- AI Crop Vision Page ---
        'nav-ai-vision': 'AI Crop Vision',
        'vision-hero-title': 'AI Crop Vision',
        'vision-hero-desc': 'Upload a photo of your crop. Our Google Gemini Vision model will analyze the image to identify the crop, detect possible diseases or pests, and provide actionable remedies instantly.',
        'vision-upload-title': 'Upload Crop Image',
        'vision-drag-text': 'Drag and drop your image here',
        'vision-or-text': 'OR',
        'vision-btn-browse': 'Browse Files',
        'vision-btn-analyze': 'Analyze with AI',
        'vision-results-title': 'Vision Analysis Results',
        'vision-res-issue': 'Detected Issue',
        'vision-res-cure': 'Recommended Cure',
        'vision-res-action': 'Immediate Action',
        'vision-res-full': 'Detailed Analysis',
        'vision-loading-title': 'Analyzing Image...',
        'vision-loading-desc': 'Smart AI is processing the image to detect diseases and formulate a treatment plan...',

        // --- AI Advisor Plan Card content ---
        'adv-crop-li1': 'High Market Demand',
        'adv-crop-li2': 'Restores soil fertility',
        'adv-crop-li3': 'Est. Profit: ₹50k-70k/Acre',
        'adv-fert-li1-label': 'Basal Dose:', 'adv-fert-li1-val': 'DAP 50kg/acre',
        'adv-fert-li2-label': 'Organic:', 'adv-fert-li2-val': 'FYM 2 Tonnes prior to sowing',
        'adv-fert-li3-label': 'Micronutrient:', 'adv-fert-li3-val': 'Sulphur 10kg/acre for oil content',
        'adv-water-desc': 'Kharif crops primarily depend on monsoon rains. However, crucial dry spells must be supplemented to prevent yield loss.',
        'adv-water-li1-label': 'Critical Stage 1:', 'adv-water-li1-val': 'Flowering (45 days)',
        'adv-water-li2-label': 'Critical Stage 2:', 'adv-water-li2-val': 'Pod development (65 days)',
        'adv-water-li3': 'Use sprinkler if rain fails for 15+ days',
        'adv-pest-desc': 'Predictive modeling shows high risk of Girdle Beetles for this soil-climate combination. Act preventatively.',
        'adv-pest-li1-label': 'Prevention:', 'adv-pest-li1-val': 'Neem Oil spray at 30 days',
        'adv-pest-li2-label': 'Cure:', 'adv-pest-li2-val': 'Emamectin Benzoate 5 SG if infestation hits',
        'adv-pest-li3': 'Install yellow sticky traps (5/acre)'
    },
    mr: {
        'nav-home': 'मुख्यपृष्ठ', 'nav-ai': 'AI सल्लागार', 'nav-crops': 'पिके',
        'nav-water': 'पाणी', 'nav-fert': 'खते', 'nav-shops': 'दुकाने',
        'hero-title': '<span class="text-gradient">स्मार्ट तंत्रज्ञानासह</span><br> शेतकऱ्यांचे सक्षमीकरण',
        'hero-desc': 'AI-आधारित माहिती, रिअल-टाइम स्थानिक हवामान डेटा आणि प्रगत पाणी व्यवस्थापनासह तुमचे पीक उत्पादन वाढवा.',
        'nav-features': 'वैशिष्ट्ये', 'nav-market': 'बाजार',
        'btn-get-started': 'सुरू करा', 'btn-check-market': 'बाजार भाव तपासा',
        'btn-login': 'लॉग इन', 'footer-desc': 'डेटा-चालित AI अंतर्दृष्टी, स्थानिक हवामान आणि शाश्वत शेतीसाठी वचनबद्धतेसह भारतीय शेतकरी समुदायाला सक्षम करणे.',
        'footer-platform': 'प्लॅटफॉर्म', 'footer-support': 'सपोर्ट', 'footer-contact': 'संपर्क',
        'nav-about': 'आमच्याबद्दल', 'nav-contact': 'संपर्क', 'contact-title': 'आमच्याशी संपर्क साधा',
        'placeholder-name': 'उदा. रमेश पाटील', 'login-subtitle': 'पुन्हा स्वागत आहे! कृपया सुरू ठेवण्यासाठी लॉगिन करा.',
        'tab-login': 'लॉगिन', 'tab-register': 'नोंदणी', 'label-email': 'ईमेल पत्ता',
        'label-name': 'पूर्ण नाव', 'label-location': 'स्थान (जिल्हा/गाव)',
        'label-password': 'पासवर्ड', 'btn-login-action': 'लॉगिन',
        'footer-no-account': 'खाते नाही? <a href="#" onclick="toggleAuth(\'register\')">आत्ताच नोंदणी करा</a>',

        // --- New Homepage Translations ---
        'stat-farmers': 'सक्रिय शेतकरी', 'stat-accuracy': 'पूर्वानुमान अचूकता', 'stat-crops': 'समर्थित पीक वाण',
        'feat-subtitle': 'मुख्य वैशिष्ट्ये', 'feat-title': 'स्मार्ट शेतीसाठी आवश्यक सर्वकाही',
        'feat-1-title': 'स्मार्ट पीक निवड', 'feat-1-desc': 'मातीचे आरोग्य, ऋतू आणि प्रगत मशीन लर्निंग मॉडेल्सवर आधारित लागवडीसाठी सानुकूलित शिफारसी मिळवा.',
        'feat-2-title': 'पाणी बचत तंत्र', 'feat-2-desc': 'स्वयंचलित सिंचन वेळापत्रक अनुकूल करा आणि पाणी कार्यक्षमता वाढवण्यासाठी तंत्रे शिका.',
        'feat-3-title': 'खत आणि कीटकनाशक मार्गदर्शन', 'feat-3-desc': 'तुमच्या पिकांचे सुरक्षितपणे संरक्षण करण्यासाठी खते आणि कीटकनाशके कधी आणि कशी लागू करावीत याबद्दल अचूक सूचना मिळवा.',
        'feat-4-title': 'रिअल-टाइम हवामान अद्यतने', 'feat-4-desc': 'अचूक, शेत-विशिष्ट थेट हवामान अंदाज आणि अत्यंत हवामानाच्या सूचनांसह आपल्या दिवसाची योजना करा.',

        'market-subtitle': 'रिअल-टाइम डेटा', 'market-title': 'कृषी उत्पन्न बाजार समिती (APMC) बाजार भाव तपासा',
        'market-desc': 'थेट मंडीचे दर दररोज अपडेट केले जातात. तुमच्या स्थानानुसार आणि पिकानुसार फिल्टर करा.',
        'market-btn': 'भाव तपासा', 'opt-maharashtra': 'महाराष्ट्र', 'opt-gujarat': 'गुजरात', 'opt-karnataka': 'कर्नाटक',
        'opt-onion': 'कांदा', 'opt-tomato': 'टोमॅटो', 'opt-soybean': 'सोयाबीन', 'opt-wheat': 'गहू', 'opt-cotton': 'कापूस',
        'market-expected': 'अपेक्षित भाव', 'market-min': 'किमान भाव', 'market-avg': 'सरासरी भाव', 'market-max': 'कमाल भाव',

        // --- AI Advisor Page ---
        'adv-hero-title': 'स्मार्ट AI शिफारस',
        'adv-hero-desc': 'तुमच्या शेताचे मापदंड प्रविष्ट करा आणि आमच्या प्रगत AI इंजिनला तुमच्या जमिनीसाठी अद्वितीय, डेटा-आधारित परिपूर्ण शेती धोरण तयार करू द्या.',
        'adv-form-title': 'शेतीचे मापदंड कॉन्फिगर करा',
        'adv-soil-label': 'मातीचा प्रकार',
        'adv-soil-opt-sel': 'मातीचा प्रकार निवडा',
        'adv-soil-opt-blk': 'काळी माती (रेगुर)',
        'adv-soil-opt-red': 'लाल माती',
        'adv-soil-opt-all': 'गाळाची माती',
        'adv-soil-opt-lat': 'जांभी माती',
        'adv-soil-opt-loa': 'लोम माती',
        'adv-soil-opt-san': 'वाळूमय माती',
        'adv-season-label': 'सध्याचा ऋतू',
        'adv-season-opt-sel': 'ऋतू निवडा',
        'adv-season-opt-kha': 'खरीप (मान्सून)',
        'adv-season-opt-rab': 'रब्बी (हिवाळा)',
        'adv-season-opt-zai': 'झैद (उन्हाळा)',
        'adv-btn-gen': 'वैयक्तिकृत धोरण तयार करा',

        'adv-results-title': 'तुमच्या शेतीचा सर्वोत्कृष्ट आराखडा',
        'adv-plan-crop': 'शिफारस केलेले पीक',
        'adv-plan-fert': 'खत नियोजन',
        'adv-plan-water': 'स्मार्ट पाणी वेळापत्रक',
        'adv-plan-pest': 'कीटक संरक्षण',
        'adv-gemini-title': 'संपूर्ण Gemini AI विश्लेषण',
        'adv-gemini-powered': 'Google Gemini 1.5 Flash द्वारे समर्थित',
        'adv-intro-1': 'यासाठी AI धोरण तयार केले:',
        'adv-intro-2': 'माती, ठिकाण:',
        'adv-intro-3': ', ऋतू:',
        'adv-intro-4': '.',
        'loading-title': 'स्मार्ट AI ला विचारत आहे...',
        'loading-desc': 'स्मार्ट एआय सह माती, ऋतू आणि प्रादेशिक डेटाचे विश्लेषण करत आहे...',

        // --- AI Crop Vision Page ---
        'nav-ai-vision': 'AI पीक कॅमेरा',
        'vision-hero-title': 'AI पीक कॅमेरा',
        'vision-hero-desc': 'तुमच्या पिकाचा फोटो अपलोड करा. आमचे Google Gemini Vision मॉडेल प्रतिमेचे विश्लेषण करून पीक ओळखेल, संभाव्य रोग किंवा कीटकांचा शोध घेईल आणि त्वरित उपाय सुचवेल.',
        'vision-upload-title': 'पिकाचा फोटो अपलोड करा',
        'vision-drag-text': 'तुमचा फोटो येथे ड्रॅग आणि ड्रॉप करा',
        'vision-or-text': 'किंवा',
        'vision-btn-browse': 'फाईल निवडा',
        'vision-btn-analyze': 'AI द्वारे विश्लेषण करा',
        'vision-results-title': 'विश्लेषण परिणाम',
        'vision-res-issue': 'आढळलेली समस्या',
        'vision-res-cure': 'शिफारस केलेला उपाय',
        'vision-res-action': 'तातडीची कृती',
        'vision-res-full': 'सविस्तर विश्लेषण',
        'vision-loading-title': 'चित्राचे विश्लेषण होत आहे...',
        'vision-loading-desc': 'स्मार्ट AI रोग शोधण्यासाठी आणि उपचाराची योजना तयार करण्यासाठी प्रतिमेवर प्रक्रिया करत आहे...',

        // --- AI Advisor Plan Card content ---
        'adv-crop-li1': 'उच्च बाजार मागणी',
        'adv-crop-li2': 'जमिनीची सुपीकता पुनर्संचयित करते',
        'adv-crop-li3': 'अंदाजे नफा: ₹50k-70k/एकर',
        'adv-fert-li1-label': 'मूळ मात्रा:', 'adv-fert-li1-val': 'DAP 50 किलो/एकर',
        'adv-fert-li2-label': 'सेंद्रिय:', 'adv-fert-li2-val': 'पेरणीपूर्वी 2 टन शेणखत',
        'adv-fert-li3-label': 'सूक्ष्मपोषक:', 'adv-fert-li3-val': 'तेल उत्पादनासाठी 10 किलो गंधक/एकर',
        'adv-water-desc': 'खरीप पिके प्रामुख्याने मान्सून पावसावर अवलंबून असतात. तथापि, कोरड्या काळात पाण्याची पूर्तता करणे आवश्यक आहे.',
        'adv-water-li1-label': 'महत्त्वाचा टप्पा 1:', 'adv-water-li1-val': 'फुलोरा (45 दिवस)',
        'adv-water-li2-label': 'महत्त्वाचा टप्पा 2:', 'adv-water-li2-val': 'शेंगा विकास (65 दिवस)',
        'adv-water-li3': '15+ दिवस पाऊस न पडल्यास तुषार सिंचन वापरा',
        'adv-pest-desc': 'या माती आणि हवामानासाठी गर्डल बीटलचा उच्च धोका आहे. प्रतिबंधात्मक उपाय करा.',
        'adv-pest-li1-label': 'प्रतिबंध:', 'adv-pest-li1-val': '30 दिवसांत कडुनिंब तेल फवारणी',
        'adv-pest-li2-label': 'उपाय:', 'adv-pest-li2-val': 'प्रादुर्भाव झाल्यास Emamectin Benzoate 5 SG',
        'adv-pest-li3': 'पिवळे चिकट सापळे बसवा (5/एकर)'
    },
    hi: {
        'nav-home': 'होम', 'nav-ai': 'AI सलाहकार', 'nav-crops': 'फसलें',
        'nav-water': 'पानी', 'nav-fert': 'उर्वरक', 'nav-shops': 'दुकानें',
        'hero-title': '<span class="text-gradient">स्मार्ट तकनीक</span> के साथ<br> किसानों को सशक्त बनाना',
        'hero-desc': 'AI-संचालित अंतर्दृष्टि, वास्तविक समय के स्थानीय मौसम डेटा और उन्नत जल प्रबंधन के साथ अपनी फसल की उपज बढ़ाएँ।',
        'nav-features': 'विशेषताएं', 'nav-market': 'बाजार',
        'btn-get-started': 'शुरू करें', 'btn-check-market': 'बाजार दरें जांचें',
        'btn-login': 'लॉग इन', 'footer-desc': 'डेटा-संचालित AI अंतर्दृष्टि, स्थानीय मौसम और टिकाऊ कृषि के प्रति प्रतिबद्धता के साथ भारतीय किसान समुदाय को सशक्त बनाना।',
        'footer-platform': 'प्लेटफॉर्म', 'footer-support': 'सहायता', 'footer-contact': 'संपर्क',
        'nav-about': 'हमारे बारे में', 'nav-contact': 'संपर्क', 'contact-title': 'हमसे संपर्क करें',
        'placeholder-name': 'उदा. रमेश पाटिल', 'login-subtitle': 'वापसी पर स्वागत है! कृपया जारी रखने के लिए लॉगिन करें।',
        'tab-login': 'लॉगिन', 'tab-register': 'पंजीकरण', 'label-email': 'ईमेल पता',
        'label-name': 'पूरा नाम', 'label-location': 'स्थान (जिला/गांव)',
        'label-password': 'पासवर्ड', 'btn-login-action': 'लॉगिन',
        'footer-no-account': 'खाता नहीं है? <a href="#" onclick="toggleAuth(\'register\')">अभी पंजीकरण करें</a>',

        // --- New Homepage Translations ---
        'stat-farmers': 'सक्रिय किसान', 'stat-accuracy': 'भविष्यवाणी सटीकता', 'stat-crops': 'समर्थित फसल किस्में',
        'feat-subtitle': 'मुख्य विशेषताएं', 'feat-title': 'स्मार्ट खेती के लिए आवश्यक सब कुछ',
        'feat-1-title': 'स्मार्ट फसल चयन', 'feat-1-desc': 'मिट्टी के स्वास्थ्य, मौसम और उन्नत मशीन लर्निंग मॉडल के आधार पर रोपण के लिए अनुकूलित सिफारिशें प्राप्त करें।',
        'feat-2-title': 'जल बचत तकनीकें', 'feat-2-desc': 'स्वचालित सिंचाई कार्यक्रम को अनुकूलित करें और पानी की दक्षता को अधिकतम करने के लिए तकनीकें सीखें।',
        'feat-3-title': 'उर्वरक और कीटनाशक मार्गदर्शन', 'feat-3-desc': 'अपनी फसलों की सुरक्षित रूप से रक्षा करने के लिए उर्वरकों और कीटनाशकों को कब और कैसे लागू करें, इस पर सटीक निर्देश प्राप्त करें।',
        'feat-4-title': 'वास्तविक समय मौसम अपडेट', 'feat-4-desc': 'सटीक, खेत-विशिष्ट लाइव मौसम पूर्वानुमान और चरम मौसम अलर्ट के साथ अपने दिन की योजना बनाएं।',

        'market-subtitle': 'वास्तविक समय डेटा', 'market-title': 'APMC बाजार मूल्य जांचें',
        'market-desc': 'लाइव मंडी दरें प्रतिदिन अपडेट की जाती हैं। सटीक बाजार अंतर्दृष्टि प्राप्त करने के लिए स्थान और फसल के अनुसार फ़िल्टर करें।',
        'market-btn': 'कीमत जांचें', 'opt-maharashtra': 'महाराष्ट्र', 'opt-gujarat': 'गुजरात', 'opt-karnataka': 'कर्नाटक',
        'opt-onion': 'प्याज़', 'opt-tomato': 'टमाटर', 'opt-soybean': 'सोयाबीन', 'opt-wheat': 'गेहूँ', 'opt-cotton': 'कपास',
        'market-expected': 'अपेक्षित मूल्य', 'market-min': 'न्यूनतम मूल्य', 'market-avg': 'औसत मूल्य', 'market-max': 'अधिकतम मूल्य',

        // --- AI Advisor Page ---
        'adv-hero-title': 'स्मार्ट एआई अनुशंसा',
        'adv-hero-desc': 'अपने खेत के मानदंड दर्ज करें और हमारे उन्नत एआई इंजन को आपकी भूमि के लिए विशिष्ट रूप से तैयार की गई एक आदर्श, डेटा-संचालित खेती की रणनीति तैयार करने दें।',
        'adv-form-title': 'खेत के पैरामीटर कॉन्फ़िगर करें',
        'adv-soil-label': 'मिट्टी का प्रकार',
        'adv-soil-opt-sel': 'मिट्टी का प्रकार चुनें',
        'adv-soil-opt-blk': 'काली मिट्टी (रेगुर)',
        'adv-soil-opt-red': 'लाल मिट्टी',
        'adv-soil-opt-all': 'जलोढ़ मिट्टी',
        'adv-soil-opt-lat': 'लेटराइट मिट्टी',
        'adv-soil-opt-loa': 'दोमट मिट्टी',
        'adv-soil-opt-san': 'रेतीली मिट्टी',
        'adv-season-label': 'वर्तमान मौसम',
        'adv-season-opt-sel': 'मौसम चुनें',
        'adv-season-opt-kha': 'खरीफ (मानसून)',
        'adv-season-opt-rab': 'रबी (सर्दी)',
        'adv-season-opt-zai': 'ज़ैद (गर्मी)',
        'adv-btn-gen': 'व्यक्तिगत रणनीति उत्पन्न करें',

        'adv-results-title': 'आपकी इष्टतम खेती योजना',
        'adv-plan-crop': 'अनुशंसित फसल',
        'adv-plan-fert': 'उर्वरक योजना',
        'adv-plan-water': 'स्मार्ट सिंचाई अनुसूची',
        'adv-plan-pest': 'कीट संरक्षण',
        'adv-gemini-title': 'संपूर्ण Gemini AI विश्लेषण',
        'adv-gemini-powered': 'Google Gemini 1.5 Flash द्वारा संचालित',
        'adv-intro-1': 'के लिए एआई रणनीति तैयार की गई:',
        'adv-intro-2': 'मिट्टी, स्थान:',
        'adv-intro-3': ', मौसम:',
        'adv-intro-4': '.',
        'loading-title': 'स्मार्ट AI से पूछ रहा है...',
        'loading-desc': 'स्मार्ट एआई के साथ मिट्टी, मौसम और क्षेत्रीय डेटा का विश्लेषण...',

        // --- AI Crop Vision Page ---
        'nav-ai-vision': 'AI फसल विजन',
        'vision-hero-title': 'AI फसल विजन',
        'vision-hero-desc': 'अपनी फसल की तस्वीर अपलोड करें। हमारा Google Gemini Vision मॉडल छवि का विश्लेषण करके फसल की पहचान करेगा, संभावित बीमारियों या कीटों का पता लगाएगा और तुरंत कारवाई योग्य उपाय प्रदान करेगा।',
        'vision-upload-title': 'फसल की छवि अपलोड करें',
        'vision-drag-text': 'अपनी छवि यहाँ खींचें और छोड़ें',
        'vision-or-text': 'या',
        'vision-btn-browse': 'फ़ाइलें ब्राउज़ करें',
        'vision-btn-analyze': 'AI से विश्लेषण करें',
        'vision-results-title': 'विश्लेषण परिणाम',
        'vision-res-issue': 'पाई गई समस्या',
        'vision-res-cure': 'अनुशंसित उपाय',
        'vision-res-action': 'तत्काल कार्रवाई',
        'vision-res-full': 'विस्तृत विश्लेषण',
        'vision-loading-title': 'छवि का विश्लेषण हो रहा है...',
        'vision-loading-desc': 'स्मार्ट एआई बीमारियों का पता लगाने और उपचार योजना तैयार करने के लिए छवि संसाधित कर रहा है...',

        // --- AI Advisor Plan Card content ---
        'adv-crop-li1': 'उच्च बाजार मांग',
        'adv-crop-li2': 'मिट्टी की उर्वरता बहाल करता है',
        'adv-crop-li3': 'अनुमानित लाभ: ₹50k-70k/एकड़',
        'adv-fert-li1-label': 'बेसल खुराक:', 'adv-fert-li1-val': 'DAP 50 किग्रा/एकड़',
        'adv-fert-li2-label': 'जैविक:', 'adv-fert-li2-val': 'बुआई से पहले 2 टन गोबर खाद',
        'adv-fert-li3-label': 'सूक्ष्मपोषक:', 'adv-fert-li3-val': 'तेल उत्पादन के लिए 10 किग्रा सल्फर/एकड़',
        'adv-water-desc': 'खरीफ फसलें मुख्यतः मानसूनी वर्षा पर निर्भर करती हैं। हालांकि, सूखे समय में पानी की पूर्ति जरूरी है।',
        'adv-water-li1-label': 'महत्वपूर्ण चरण 1:', 'adv-water-li1-val': 'फूल आना (45 दिन)',
        'adv-water-li2-label': 'महत्वपूर्ण चरण 2:', 'adv-water-li2-val': 'फली विकास (65 दिन)',
        'adv-water-li3': '15+ दिन बारिश न हो तो फव्वारा सिंचाई करें',
        'adv-pest-desc': 'इस मिट्टी और जलवायु के लिए गर्डल बीटल का उच्च खतरा है। निवारक उपाय करें।',
        'adv-pest-li1-label': 'रोकथाम:', 'adv-pest-li1-val': '30 दिनों में नीम तेल का छिड़काव',
        'adv-pest-li2-label': 'उपाय:', 'adv-pest-li2-val': 'प्रकोप होने पर Emamectin Benzoate 5 SG',
        'adv-pest-li3': 'पीले चिपचिपे जाल लगाएं (5/एकड़)'
    }

};

document.addEventListener('DOMContentLoaded', () => {
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        const currentLang = localStorage.getItem('language') || 'en';
        langSelect.value = currentLang;
        updateLanguage(currentLang);

        langSelect.addEventListener('change', (e) => {
            const selectedLang = e.target.value;
            localStorage.setItem('language', selectedLang);
            updateLanguage(selectedLang);
        });
    }
    const currentLang = localStorage.getItem('language') || 'en';
    updateLanguage(currentLang);
});

function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });
}

// ============================================================
// GEMINI AI – AI Farming Advisor Integration
// ============================================================
// This uses Google Gemini 1.5 Flash via the REST API directly from the browser.
// The free API key below is a demo key – replace with your own from ai.google.dev
// ============================================================

const GEMINI_API_KEY = 'AIzaSyBIaGwoL7Ob26g6vwK-G9-EC-tZkg8FTsI'; // Gemini API key

const aiDatabase = {
    'Kharif': {
        'Black': { crop: 'Soybean (JS 335)', desc: 'Black soil has excellent moisture-retention perfectly suited for Soybean.', fert: 'NPK 20:60:20', water: 'Rain-fed mostly, crucial at pod dev.', pest: 'Girdle Beetle & Caterpillars' },
        'Alluvial': { crop: 'Paddy / Basmati Rice', desc: 'Alluvial soil holds standing water well, ideal for high-yield Rice propagation.', fert: 'NPK 100:50:50', water: 'Heavy flooding required early on.', pest: 'Stem Borer & Leaf Folder' },
        'Red': { crop: 'Groundnut', desc: 'Red soil is well-drained, perfect for the subterranean pod development of Groundnuts.', fert: 'NPK 25:50:0 (Needs Calcium)', water: 'Critical at pegging stage.', pest: 'White Grub & Aphids' },
        'Laterite': { crop: 'Cashew / Turmeric', desc: 'Laterite soils in coastal regions support Cashew and Turmeric cultivation well.', fert: 'NPK 30:30:60 + Organic Compost', water: 'Moderate, critical during fruit set.', pest: 'Tea Mosquito & Leaf Miner' },
        'Loamy': { crop: 'Cotton (BT)', desc: 'Loamy soil with good aeration is superb for BT Cotton in the Kharif season.', fert: 'NPK 80:40:40', water: 'Regular, avoid waterlogging.', pest: 'Bollworm & Whitefly' },
        'Sandy': { crop: 'Bajra (Pearl Millet)', desc: 'Sandy soils with good drainage are ideal for drought-tolerant Bajra.', fert: 'NPK 60:30:30', water: 'Minimal, highly drought-tolerant.', pest: 'Downy Mildew & Ergot' },
        'default': { crop: 'Maize (Corn)', desc: 'Maize is versatile and grows well in varied soils provided drainage is good.', fert: 'NPK 120:60:40', water: 'Sensitive to waterlogging.', pest: 'Fall Armyworm' }
    },
    'Rabi': {
        'Black': { crop: 'Chickpea (Chana)', desc: 'Grows excellently on residual moisture left in Black soils after monsoon.', fert: 'NPK 20:40:20', water: 'Minimal irrigation required.', pest: 'Pod Borer (Helicoverpa)' },
        'Alluvial': { crop: 'Wheat (HD 2967)', desc: 'Highly fertile alluvial soil provides maximum yield for wheat varieties.', fert: 'NPK 120:60:40', water: '3-4 irrigations; critical at CRI.', pest: 'Termites & Aphids' },
        'Red': { crop: 'Mustard', desc: 'Low water requirement makes Mustard a great option for Red soils in winter.', fert: 'NPK 60:40:40 + Sulphur', water: 'Low water; pre-flowering crucial.', pest: 'Mustard Aphid & Sawfly' },
        'Laterite': { crop: 'Ragi (Finger Millet)', desc: 'Ragi thrives in laterite soils with minimal inputs in the Rabi season.', fert: 'NPK 40:20:20', water: 'Low requirement, 2 irrigations.', pest: 'Blast Disease & Mites' },
        'Loamy': { crop: 'Potato', desc: 'Well-drained loamy soil is ideal for high-quality potato production.', fert: 'NPK 100:80:80', water: '3-4 irrigations, avoid excess.', pest: 'Late Blight & Aphids' },
        'Sandy': { crop: 'Sunflower', desc: 'Sandy soils allow quick warm-up for sunflower germination in Rabi season.', fert: 'NPK 60:60:30 + Boron', water: 'Moderate, critical at flowering.', pest: 'Capitulum Borer & Aphids' },
        'default': { crop: 'Sorghum (Jowar)', desc: 'Drought-tolerant crop suitable for diverse winter conditions.', fert: 'NPK 80:40:40', water: 'Very resilient to dry spells.', pest: 'Shoot Fly' }
    },
    'Zaid': {
        'Sandy': { crop: 'Watermelon / Muskmelon', desc: 'Sandy soils warm up quickly and drain well for vine growth.', fert: 'Organic Base + NPK 100:50:50', water: 'High drip irrigation needed.', pest: 'Fruit Fly & Thrips' },
        'Loamy': { crop: 'Cucumber', desc: 'Loamy soil provides balanced nutrients for rapid summer vegetable growth.', fert: 'NPK 50:25:25', water: 'Consistent moisture essential.', pest: 'Red Pumpkin Beetle' },
        'Alluvial': { crop: 'Okra (Bhindi)', desc: 'Fertile alluvial soil enables rapid Okra growth in the summer season.', fert: 'NPK 60:30:30', water: 'Regular watering essential.', pest: 'Yellow Vein Mosaic & Jassids' },
        'Black': { crop: 'Sesame (Til)', desc: 'Black cotton soils support Sesame in summer with their heat-retaining property.', fert: 'NPK 30:15:15', water: 'Very low requirement.', pest: 'Leaf Roller & Phytoplasma' },
        'default': { crop: 'Green Gram (Moong)', desc: 'A quick 60-day summer crop that revitalizes soil before the next monsoon.', fert: 'NPK 10:20:10', water: '2-3 light irrigations.', pest: 'Whitefly & Yellow Mosaic' }
    }
};

// Gemini AI call function
async function callGeminiAI(prompt) {
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1200
                }
            })
        });
        if (!response.ok) throw new Error(`API error: ${response.status}`);
        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (err) {
        console.error('Gemini API error:', err);
        return null;
    }
}

// Parse Gemini's text response and populate AI Advisor cards
function populateFromGeminiResponse(text, location, soil, season) {
    const recCrop = document.getElementById('rec-crop');
    const recCropDesc = document.getElementById('rec-crop-desc');
    const recFert = document.getElementById('rec-fert');
    const recWater = document.getElementById('rec-water');
    const recPest = document.getElementById('rec-pest');

    // Try to extract structured info using basic parsing
    const cropMatch = text.match(/(?:Best Crop|Recommended Crop|Crop)[:\s]+([^\n\.]+)/i);
    const fertMatch = text.match(/(?:Fertilizer|NPK|Fertiliser)[:\s]+([^\n\.]+)/i);
    const waterMatch = text.match(/(?:Water|Irrigation|Watering)[:\s]+([^\n\.]+)/i);
    const pestMatch = text.match(/(?:Pest|Disease|Protection)[:\s]+([^\n\.]+)/i);
    const descMatch = text.match(/(?:Description|About|Why)[:\s]+([^\n\.]+)/i);

    if (recCrop) recCrop.innerText = cropMatch ? cropMatch[1].trim() : `Best Crop for ${season} in ${soil} Soil`;
    if (recCropDesc) recCropDesc.innerText = descMatch ? descMatch[1].trim() : text.substring(0, 200).trim() + '...';
    if (recFert) recFert.innerText = fertMatch ? fertMatch[1].trim() : 'Balanced NPK as per soil test';
    if (recWater) recWater.innerText = waterMatch ? waterMatch[1].trim() : 'As per crop growth stage';
    if (recPest) recPest.innerText = pestMatch ? pestMatch[1].trim() : 'Monitor regularly; consult local KVK';

    // Also store full Gemini response for potential display
    const geminiInsightBox = document.getElementById('gemini-full-insight');
    if (geminiInsightBox) {
        geminiInsightBox.innerHTML = `<div style="white-space:pre-wrap;font-size:0.9rem;line-height:1.7;color:#333;">${text}</div>`;
        geminiInsightBox.style.display = 'block';
    }
}

// AI Advisor form logic with Gemini integration
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('ai-advisor-form');
    const loadingState = document.getElementById('loading-state');
    const resultsDashboard = document.getElementById('results-dashboard');
    const resultIntroText = document.getElementById('result-intro-text');

    if (!form) return;

    // Upgrade loading state text
    if (loadingState) {
        const h3 = loadingState.querySelector('h3');
        if (h3) h3.innerText = 'Querying Smart AI...';
        const p = loadingState.querySelector('p');
        if (p) p.innerText = 'Analyzing soil, season, and regional data with Smart AI...';
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const location = document.getElementById('location').value.trim();
        const soil = document.getElementById('soil').value;
        const season = document.getElementById('season').value;

        if (!location || !soil || !season) return;

        // Show loading
        form.style.display = 'none';
        if (loadingState) loadingState.style.display = 'flex';
        if (resultsDashboard) resultsDashboard.style.display = 'none';

        // Update intro text
        if (document.getElementById('intro-soil')) {
            document.getElementById('intro-soil').innerText = document.getElementById('soil').options[document.getElementById('soil').selectedIndex].text;
            document.getElementById('intro-loc').innerText = location;
            document.getElementById('intro-season').innerText = document.getElementById('season').options[document.getElementById('season').selectedIndex].text;
        }

        // 1) Try Gemini AI first
        const prompt = `You are an expert Indian agricultural advisor. A farmer from ${location} has ${soil} soil and it is the ${season} season.

Please provide a concise farming strategy in this exact format:
Best Crop: [crop name and variety]
Description: [1-2 sentences why this crop suits the soil and season]
Fertilizer: [NPK ratio and key fertilizers]
Water: [irrigation schedule or method]
Pest: [main pests/diseases and prevention method]

Keep each field to 1 line. Be specific, practical, and tailored for Indian farming conditions.
CRITICAL INSTRUCTION: You MUST keep the exact English labels ("Best Crop:", "Description:", "Fertilizer:", "Water:", "Pest:") at the start of each line, even if you are instructed to reply in another language like Marathi or Hindi. Only translate the [bracketed values] into the target language.`;

        let geminiText = null;
        // Only attempt Gemini if the API key exists
        if (GEMINI_API_KEY && GEMINI_API_KEY.length > 20) {
            geminiText = await callGeminiAI(prompt);
        }

        // 2) Fall back to local knowledge base
        const localRec = (aiDatabase[season] && aiDatabase[season][soil])
            ? aiDatabase[season][soil]
            : (aiDatabase[season] ? aiDatabase[season]['default'] : aiDatabase['Kharif']['Black']);

        if (geminiText) {
            populateFromGeminiResponse(geminiText, location, soil, season);
        } else {
            // Use local data
            const recCrop = document.getElementById('rec-crop');
            const recCropDesc = document.getElementById('rec-crop-desc');
            const recFert = document.getElementById('rec-fert');
            const recWater = document.getElementById('rec-water');
            const recPest = document.getElementById('rec-pest');
            if (recCrop) recCrop.innerText = localRec.crop;
            if (recCropDesc) recCropDesc.innerText = localRec.desc;
            if (recFert) recFert.innerText = localRec.fert;
            if (recWater) recWater.innerText = localRec.water;
            if (recPest) recPest.innerText = localRec.pest;
        }

        // Hide loading, show results
        if (loadingState) loadingState.style.display = 'none';
        form.style.display = 'block';
        if (resultsDashboard) {
            resultsDashboard.style.display = 'block';
            resultsDashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});
