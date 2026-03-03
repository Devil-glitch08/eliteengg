// DOM Elements
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Scroll Header
window.addEventListener('scroll', () => {
    if (window.scrollY >= 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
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

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
});

// Intersection Observer for Flow Animations (Fade in up)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Select all elements with fade-in-up class
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in-up, .feature-card, .section-title, .ai-desc, .ai-list-item');
    fadeElements.forEach((el, index) => {
        if (!el.classList.contains('fade-in-up')) {
            el.classList.add('fade-in-up');
            // Stagger animations for lists or cards slightly
            if (el.classList.contains('feature-card') || el.classList.contains('ai-list-item')) {
                el.style.transitionDelay = `${(index % 4) * 0.15}s`;
            }
        }
        observer.observe(el);
    });

    // Trigger initial hero animations
    setTimeout(() => {
        document.querySelectorAll('.hero .fade-in-up').forEach(el => el.classList.add('appear'));
    }, 100);
});

// Counter Animation for stats
const animateCounters = () => {
    // ... animation code ...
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
                const increment = targetNum / 50; // frames

                const updateCounter = () => {
                    current += increment;
                    if (current < targetNum) {
                        stat.innerText = targetText.includes('k') ? Math.floor(current / 1000) + 'k+' : Math.floor(current) + '+';
                        requestAnimationFrame(updateCounter);
                    } else {
                        stat.innerText = targetText; // Restore original formatting at end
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

    // Run animation when hero section is visible
    setTimeout(runCountAnimation, 1000);
};

window.addEventListener('load', animateCounters);

// Local Dashboard Features
document.addEventListener('DOMContentLoaded', () => {
    const btnLocate = document.getElementById('btn-locate');
    const userLocationElem = document.getElementById('user-location');

    // Overlays
    const weatherOverlay = document.getElementById('weather-overlay');
    const marketOverlay = document.getElementById('market-overlay');
    const placesOverlay = document.getElementById('places-overlay');

    if (btnLocate) {
        btnLocate.addEventListener('click', () => {
            btnLocate.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Locating...';
            requestLocation();
        });
    }

    // Auto-detect location on load
    requestLocation(true);

    function requestLocation(isAuto = false) {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setTimeout(() => {
                        if (btnLocate) btnLocate.style.display = 'none';
                        if (userLocationElem) {
                            userLocationElem.innerText = "Pune, Maharashtra";
                            userLocationElem.style.color = 'var(--primary)';
                        }
                        [weatherOverlay, marketOverlay, placesOverlay].forEach(overlay => {
                            if (overlay) overlay.classList.add('hidden');
                        });
                        populateLocalData();
                    }, isAuto ? 500 : 1000);
                },
                (error) => {
                    if (!isAuto) {
                        btnLocate.innerHTML = '<i class="ri-error-warning-line"></i> Location Failed';
                        alert("Unable to retrieve your location. Please check your browser permissions.");
                        setTimeout(() => {
                            btnLocate.innerHTML = '<i class="ri-map-pin-line"></i> Detect My Location';
                        }, 3000);
                    }
                }
            );
        } else if (!isAuto) {
            alert("Geolocation is not supported by this browser.");
        }
    }

    function populateLocalData() {
        // Mock Weather
        document.querySelector('.temperature').innerText = '32°C';
        document.querySelector('.condition').innerText = 'Partly Cloudy';
        document.getElementById('humidity').innerText = '45%';
        document.getElementById('rain').innerText = '10%';
        document.getElementById('wind').innerText = '12 km/h';

        // Mock 5-Day Forecast
        const forecastData = document.getElementById('forecast-data');
        forecastData.innerHTML = `
            <div class="forecast-item">
                <span class="forecast-day">Mon</span>
                <i class="ri-sun-cloudry-line forecast-icon"></i>
                <span class="forecast-temp">32°</span>
            </div>
            <div class="forecast-item">
                <span class="forecast-day">Tue</span>
                <i class="ri-showers-line forecast-icon text-blue"></i>
                <span class="forecast-temp">28°</span>
            </div>
            <div class="forecast-item">
                <span class="forecast-day">Wed</span>
                <i class="ri-sun-line forecast-icon text-secondary"></i>
                <span class="forecast-temp">34°</span>
            </div>
            <div class="forecast-item">
                <span class="forecast-day">Thu</span>
                <i class="ri-sun-line forecast-icon text-secondary"></i>
                <span class="forecast-temp">35°</span>
            </div>
            <div class="forecast-item">
                <span class="forecast-day">Fri</span>
                <i class="ri-sun-cloudry-line forecast-icon"></i>
                <span class="forecast-temp">31°</span>
            </div>
        `;

        // Mock Market Data (Pune APMC)
        const marketTableBody = document.querySelector('#market-data tbody');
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
            </tr>
        `;

        // Mock Nearby Places
        const placesList = document.getElementById('places-data');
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
            </li>
        `;
    }
});

// Market Search Logic
document.addEventListener('DOMContentLoaded', () => {
    const stateSelect = document.getElementById('state-select');
    const citySelect = document.getElementById('city-select');
    const marketForm = document.getElementById('market-form');
    const marketResults = document.getElementById('market-results');

    // Mock Data for Cities
    const cityData = {
        maharashtra: ['Pune', 'Nashik', 'Nagpur', 'Latur', 'Solapur'],
        gujarat: ['Ahmedabad', 'Surat', 'Rajkot', 'Bhavnagar'],
        karnataka: ['Bengaluru', 'Hubli', 'Belagavi', 'Mysuru']
    };

    // Mock Data for Prices
    const priceData = {
        onion: { min: '1,800', max: '2,600', avg: '2,200' },
        tomato: { min: '1,200', max: '2,200', avg: '1,800' },
        soybean: { min: '4,200', max: '4,800', avg: '4,500' },
        wheat: { min: '2,600', max: '3,100', avg: '2,850' },
        cotton: { min: '6,500', max: '7,800', avg: '7,200' }
    };

    // Handle State Change
    if (stateSelect && citySelect) {
        stateSelect.addEventListener('change', (e) => {
            const state = e.target.value;

            // Reset City Select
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

    // Handle Form Submit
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

            // Loading state
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Searching...';
            submitBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                // Populate Results
                const cropName = crop.options[crop.selectedIndex].text;
                const cityName = city.options[city.selectedIndex].text;
                const stateName = state.options[state.selectedIndex].text;

                document.getElementById('result-title').innerHTML = `Showing results for <span>${cropName}</span> in <span>${cityName}, ${stateName}</span>`;

                const prices = priceData[crop.value] || { min: '--', max: '--', avg: '--' };
                document.getElementById('price-min').innerText = `₹${prices.min}`;
                document.getElementById('price-avg').innerText = `₹${prices.avg}`;
                document.getElementById('price-max').innerText = `₹${prices.max}`;

                // Set update time
                const now = new Date();
                const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                document.getElementById('update-time').innerText = timeString;

                // Show Results
                marketResults.classList.remove('hidden');

                // Reset Button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;

                marketResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 800);
        });
    }
});

// Theme Toggle Logic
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

// i18n Translation Dictionary
const translations = {
    en: {
        'nav-home': 'Home',
        'nav-ai': 'AI Advisor',
        'nav-crops': 'Crops',
        'nav-water': 'Water',
        'nav-fert': 'Fertilizers',
        'nav-shops': 'Shops',
        'hero-title': 'Empowering Farmers with <br> <span class="text-gradient">Smart Technology</span>',
        'hero-desc': 'Increase your crop yield with AI-driven insights, real-time localized weather data, and advanced water management.',
        'nav-features': 'Features',
        'nav-market': 'Market',
        'btn-get-started': 'Get Started',
        'btn-check-market': 'Check Market Prices',
        'btn-market': 'Check Market Prices',
        'btn-view-crops': 'View Crops',
        'btn-login': 'Log In',
        'footer-desc': 'Empowering the Indian farming community with data-driven AI insights, localized weather, and a commitment to sustainable agriculture.',
        'footer-platform': 'Platform',
        'footer-support': 'Support',
        'footer-contact': 'Contact',
        'nav-about': 'About Us',
        'nav-contact': 'Contact',
        'contact-title': 'Get in Touch with Us',
        'placeholder-name': 'e.g. Ramesh Patil',
        'login-subtitle': 'Welcome back! Please login to continue.',
        'tab-login': 'Login',
        'tab-register': 'Register',
        'label-email': 'Email Address',
        'label-name': 'Full Name',
        'label-location': 'Location (District/Village)',
        'label-password': 'Password',
        'btn-login-action': 'Login',
        'footer-no-account': "Don't have an account? <a href='#' onclick='toggleAuth(\"register\")'>Register Now</a>"
    },
    mr: {
        'nav-home': 'मुख्यपृष्ठ',
        'nav-ai': 'AI सल्लागार',
        'nav-crops': 'पिके',
        'nav-water': 'पाणी',
        'nav-fert': 'खते',
        'nav-shops': 'दुकाने',
        'hero-title': '<span class="text-gradient">स्मार्ट तंत्रज्ञानासह</span><br> शेतकऱ्यांचे सक्षमीकरण',
        'hero-desc': 'AI-आधारित माहिती, रिअल-टाइम स्थानिक हवामान डेटा आणि प्रगत पाणी व्यवस्थापनासह तुमचे पीक उत्पादन वाढवा.',
        'nav-features': 'वैशिष्ट्ये',
        'nav-market': 'बाजार',
        'btn-get-started': 'सुरू करा',
        'btn-check-market': 'बाजार भाव तपासा',
        'btn-market': 'बाजार भाव तपासा',
        'btn-view-crops': 'पिके पहा',
        'btn-login': 'लॉग इन',
        'footer-desc': 'डेटा-चालित AI अंतर्दृष्टी, स्थानिक हवामान आणि शाश्वत शेतीसाठी वचनबद्धतेसह भारतीय शेतकरी समुदायाला सक्षम करणे.',
        'footer-platform': 'प्लॅटफॉर्म',
        'footer-support': 'सपोर्ट',
        'footer-contact': 'संपर्क',
        'nav-about': 'आमच्याबद्दल',
        'nav-contact': 'संपर्क',
        'contact-title': 'आमच्याशी संपर्क साधा',
        'placeholder-name': 'उदा. रमेश पाटील',
        'login-subtitle': 'पुन्हा स्वागत आहे! कृपया सुरू ठेवण्यासाठी लॉगिन करा.',
        'tab-login': 'लॉगिन',
        'tab-register': 'नोंदणी',
        'label-email': 'ईमेल पत्ता',
        'label-name': 'पूर्ण नाव',
        'label-location': 'स्थान (जिल्हा/गाव)',
        'label-password': 'पासवर्ड',
        'btn-login-action': 'लॉगिन',
        'footer-no-account': 'खाते नाही? <a href="#" onclick="toggleAuth(\'register\')">आत्ताच नोंदणी करा</a>'
    },
    hi: {
        'nav-home': 'होम',
        'nav-ai': 'AI सलाहकार',
        'nav-crops': 'फसलें',
        'nav-water': 'पानी',
        'nav-fert': 'उर्वरक',
        'nav-shops': 'दुकानें',
        'hero-title': '<span class="text-gradient">स्मार्ट तकनीक</span> के साथ<br> किसानों को सशक्त बनाना',
        'hero-desc': 'AI-संचालित अंतर्दृष्टि, वास्तविक समय के स्थानीय मौसम डेटा और उन्नत जल प्रबंधन के साथ अपनी फसल की उपज बढ़ाएँ।',
        'nav-features': 'विशेषताएं',
        'nav-market': 'बाजार',
        'btn-get-started': 'शुरू करें',
        'btn-check-market': 'बाजार दरें जांचें',
        'btn-market': 'बाजार दरें जांचें',
        'btn-view-crops': 'फसलें देखें',
        'btn-login': 'लॉग इन',
        'footer-desc': 'डेटा-संचालित AI अंतर्दृष्टि, स्थानीय मौसम और टिकाऊ कृषि के प्रति प्रतिबद्धता के साथ भारतीय किसान समुदाय को सशक्त बनाना।',
        'footer-platform': 'प्लेटफॉर्म',
        'footer-support': 'सहायता',
        'footer-contact': 'संपर्क',
        'nav-about': 'हमारे बारे में',
        'nav-contact': 'संपर्क',
        'contact-title': 'हमसे संपर्क करें',
        'placeholder-name': 'उदा. रमेश पाटिल',
        'login-subtitle': 'वापसी पर स्वागत है! कृपया जारी रखने के लिए लॉगिन करें।',
        'tab-login': 'लॉगिन',
        'tab-register': 'पंजीकरण',
        'label-email': 'ईमेल पता',
        'label-name': 'पूरा नाम',
        'label-location': 'स्थान (जिला/गांव)',
        'label-password': 'पासवर्ड',
        'btn-login-action': 'लॉगिन',
        'footer-no-account': 'खाता नहीं है? <a href="#" onclick="toggleAuth(\'register\')">अभी पंजीकरण करें</a>'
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
});

function updateLanguage(lang) {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang] && translations[lang][key]) {
            // Check if it's an input/button or regular text
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[lang][key];
            } else {
                el.innerHTML = translations[lang][key];
            }
        }
    });
}

// Initial call to set language
document.addEventListener('DOMContentLoaded', () => {
    const currentLang = localStorage.getItem('language') || 'en';
    updateLanguage(currentLang);
});

/* Voice Assistant Logic */
class VoiceAssistant {
    constructor() {
        this.recognition = null;
        this.isListening = false;
        this.lang = localStorage.getItem('language') || 'en';
        this.init();
    }

    init() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            console.error("Speech Recognition not supported");
            return;
        }
        this.recognition = new SpeechRecognition();
        this.recognition.continuous = false;
        this.recognition.interimResults = false;

        this.setLanguage(this.lang);

        this.recognition.onstart = () => {
            this.isListening = true;
            const fab = document.querySelector('.voice-assistant-fab');
            const overlay = document.querySelector('.listening-overlay');
            if (fab) fab.classList.add('listening');
            if (overlay) {
                overlay.classList.add('show');
                const trans = overlay.querySelector('.transcription');
                if (trans) trans.innerText = this.lang === 'en' ? 'Listening...' : (this.lang === 'mr' ? 'ऐकत आहे...' : 'सुन रहा हूँ...');
            }
        };

        this.recognition.onend = () => {
            this.isListening = false;
            const fab = document.querySelector('.voice-assistant-fab');
            const overlay = document.querySelector('.listening-overlay');
            if (fab) fab.classList.remove('listening');
            setTimeout(() => {
                if (overlay) overlay.classList.remove('show');
            }, 2000);
        };

        this.recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript.toLowerCase();
            const trans = document.querySelector('.transcription');
            if (trans) trans.innerText = `"${transcript}"`;
            this.handleCommand(transcript);
        };

        this.recognition.onerror = (event) => {
            console.error("Speech Recognition Error", event.error);
            this.stop();
        };
    }

    setLanguage(lang) {
        this.lang = lang;
        if (this.recognition) {
            this.recognition.lang = lang === 'en' ? 'en-US' : (lang === 'mr' ? 'mr-IN' : 'hi-IN');
        }
    }

    start() {
        if (this.recognition && !this.isListening) {
            try {
                this.recognition.start();
            } catch (e) {
                console.error("Start error", e);
            }
        }
    }

    stop() {
        if (this.recognition && this.isListening) {
            this.recognition.stop();
        }
    }

    handleCommand(cmd) {
        // Navigation Commands
        const commands = {
            home: ['home', 'मुख्यपृष्ठ', 'होम', 'main page'],
            ai: ['ai advisor', 'advisor', 'सल्लागार', 'सलाहकार', 'chat'],
            crops: ['crops', 'पिके', 'फसलें', 'crop guide', 'plant'],
            water: ['water', 'पाणी', 'पानी', 'irrigation', 'management'],
            fertilizer: ['fertilizer', 'खते', 'खाद', 'pesticide', 'guidance'],
            market: ['market', 'बाजार', 'मंडी', 'price']
        };

        if (commands.home.some(c => cmd.includes(c))) window.location.href = 'index.html';
        else if (commands.ai.some(c => cmd.includes(c))) window.location.href = 'ai-advisor.html';
        else if (commands.crops.some(c => cmd.includes(c))) window.location.href = 'crops.html';
        else if (commands.water.some(c => cmd.includes(c))) window.location.href = 'water-management.html';
        else if (commands.fertilizer.some(c => cmd.includes(c))) window.location.href = 'fertilizers.html';
        else if (commands.market.some(c => cmd.includes(c))) {
            const marketEl = document.getElementById('market');
            if (marketEl) {
                marketEl.scrollIntoView({ behavior: 'smooth' });
            } else {
                window.location.href = 'index.html#market';
            }
        }
    }
}

// Global instance
let assistant;
document.addEventListener('DOMContentLoaded', () => {
    assistant = new VoiceAssistant();

    // Delegate click to voice FAB
    document.addEventListener('click', (e) => {
        const fab = e.target.closest('.voice-assistant-fab');
        if (fab) {
            assistant.start();
        }
    });

    // Sync language with assistant
    const langSelect = document.getElementById('lang-select');
    if (langSelect) {
        langSelect.addEventListener('change', (e) => {
            if (assistant) assistant.setLanguage(e.target.value);
        });
    }
});
