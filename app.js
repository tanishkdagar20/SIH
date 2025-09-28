// FarmQuest - Enhanced Gamified Sustainable Farming Platform
class FarmQuest {
    constructor() {
        this.currentLanguage = 'english';
        this.currentView = 'dashboard';
        this.userData = {
            name: { english: 'Tanishk Dagar', hindi: 'तनिष्क डागर' },
            location: { english: 'Kottayam, Kerala', hindi: 'कोट्टयम, केरल' },
            points: 650,
            level: 6,
            levelName: 'Expert',
            streak: 7,
            missionsCompleted: 12,
            xpToNext: 350,
            maxXP: 1000
        };

        this.gameSettings = {
            soundEnabled: true,
            animationsEnabled: true,
            celebrationEffects: true,
            particleEffects: true
        };

        this.translations = {
            english: {
                welcomeTitle: "Welcome to FarmQuest",
                welcomeSubtitle: "Transform your farming journey with sustainable practices",
                getStarted: "Get Started",
                chooseLanguage: "Choose Language / भाषा चुनें",
                dashboard: "Dashboard",
                missions: "Missions", 
                community: "Community",
                rewards: "Rewards",
                chat: "Chat",
                weather: "Weather",
                farmStats: "Farm Stats",
                iotSensors: "Krishi Vigyan Kendras Lab Reports",
                quickActions: "Quick Actions",
                progressOverview: "Progress Overview",
                farmerName: "Tanishk Dagar",
                farmerLocation: "Kottayam, Kerala",
                partlyCloudy: "Partly Cloudy",
                rainAlert: "Rain expected tomorrow - delay irrigation",
                farmSize: "Farm Size",
                cropType: "Crop Type",
                rice: "Cash Crops",
                currentStreak: "Current Streak",
                soilMoisture: "Soil Moisture",
                needsIrrigation: "Needs irrigation",
                soilPH: "Soil pH",
                perfectForRice: "Perfect for Cash Crops",
                newMission: "New Mission",
                askAI: "Ask AI",
                nextLevel: "Next Level",
                viewAll: "View All",
                expert: "Expert",
                all: "All",
                inProgress: "In Progress",
                completed: "Completed",
                new: "New",
                installDripIrrigation: "Install Drip Irrigation System",
                dripDescription: "Set up water-efficient drip irrigation to save 40% water usage",
                createCompost: "Create Organic Compost Pit",
                compostDescription: "Build a compost pit using kitchen waste and farm residue",
                biologicalPestControl: "Plant Nitrogen-Fixing Cover Crops",
                pestControlDescription: "Grow legumes between main crops to improve soil fertility",
                intermediate: "Intermediate",
                beginner: "Beginner",
                viewDetails: "View Details",
                uploadProof: "Upload Proof",
                startMission: "Start Mission",
                createPost: "Create Post",
                feed: "Feed",
                leaderboard: "Leaderboard",
                priyaName: "Priya Nair",
                waterConservation: "Water Conservation",
                dripIrrigationSuccess: "My Drip Irrigation Success",
                waterSavingStory: "Saved 50% water using drip irrigation. Rice yield increased by 20%!",
                imagePlaceholder: "Success photo would appear here",
                availablePoints: "Available Points",
                achievements: "Achievements",
                marketplace: "Marketplace",
                firstSteps: "First Steps",
                firstStepsDesc: "Completed your first mission",
                waterSaver: "Water Saver",
                waterSaverDesc: "Saved 1000L of water through efficient irrigation",
                expertFarmer: "Expert Farmer",
                expertFarmerDesc: "Complete 20 missions successfully",
                organicSeedsPack: "Organic Seeds Pack",
                organicSeedsDesc: "10% discount on certified organic vegetable seeds",
                irrigationConsultation: "Irrigation Consultation",
                irrigationConsultationDesc: "Free 1-hour consultation with irrigation expert",
                redeem: "Redeem",
                aiAssistant: "AI Assistant",
                aiOnline: "AI Online",
                aiWelcome: "Hello! I'm your farming assistant. Ask me anything about sustainable agriculture, crop management, or farming techniques.",
                quickQuestions: "Quick Questions",
                waterManagement: "Water Management",
                pestControl: "Pest Control", 
                soilHealth: "Soil Health",
                cropRotation: "Crop Rotation",
                askQuestion: "Ask your farming question...",
                loading: "Loading...",
                uploadPhoto: "Click to upload photo or drag and drop",
                cancel: "Cancel",
                submit: "Submit",
                levelUp: "Level Up!",
                congratulations: "Congratulations! You've reached a new level!",
                awesome: "Awesome!",
                questCompleted: "Quest Completed!",
                xpEarned: "XP Earned!",
                streakBonus: "Streak Bonus!",
                missionStarted: "Mission Started!",
                pointsEarned: "Points Earned!"
            },
            hindi: {
                welcomeTitle: "FarmQuest में आपका स्वागत है",
                welcomeSubtitle: "टिकाऊ प्रथाओं के साथ अपनी कृषि यात्रा को बदलें",
                getStarted: "शुरू करें",
                chooseLanguage: "भाषा चुनें / Choose Language",
                dashboard: "डैशबोर्ड",
                missions: "मिशन",
                community: "समुदाय", 
                rewards: "पुरस्कार",
                chat: "चैट",
                weather: "मौसम",
                farmStats: "खेत आंकड़े",
                iotSensors: "कृषि विज्ञान केन्द्र Lab Reports",
                quickActions: "त्वरित कार्य",
                progressOverview: "प्रगति अवलोकन",
                farmerName: "अमन सरीन",
                farmerLocation: "कोट्टयम, केरल",
                partlyCloudy: "आंशिक बादल",
                rainAlert: "कल बारिश की उम्मीद - सिंचाई में देरी करें",
                farmSize: "खेत का आकार", 
                cropType: "फसल प्रकार",
                rice: "धान",
                currentStreak: "वर्तमान श्रृंखला",
                soilMoisture: "मिट्टी की नमी",
                needsIrrigation: "सिंचाई की आवश्यकता",
                soilPH: "मिट्टी का pH",
                perfectForRice: "धान के लिए उत्तम",
                newMission: "नया मिशन",
                askAI: "AI से पूछें",
                nextLevel: "अगला स्तर",
                viewAll: "सभी देखें",
                expert: "विशेषज्ञ",
                all: "सभी",
                inProgress: "प्रगति में",
                completed: "पूर्ण",
                new: "नया",
                installDripIrrigation: "ड्रिप सिंचाई प्रणाली स्थापित करें",
                dripDescription: "पानी की खपत 40% बचाने के लिए पानी-कुशल ड्रिप सिंचाई स्थापित करें",
                createCompost: "जैविक खाद का गड्ढा बनाएं",
                compostDescription: "रसोई के कचरे और खेत के अवशेषों का उपयोग करके खाद का गड्ढा बनाएं",
                biologicalPestControl: "नाइट्रोजन-फिक्सिंग कवर फसलें लगाएं",
                pestControlDescription: "मिट्टी की उर्वरता बढ़ाने के लिए मुख्य फसलों के बीच दलहन उगाएं",
                intermediate: "मध्यम",
                beginner: "शुरुआती", 
                viewDetails: "विवरण देखें",
                uploadProof: "प्रमाण अपलोड करें",
                startMission: "मिशन शुरू करें",
                createPost: "पोस्ट बनाएं",
                feed: "फ़ीड",
                leaderboard: "लीडरबोर्ड",
                priyaName: "प्रिया नायर",
                waterConservation: "जल संरक्षण",
                dripIrrigationSuccess: "मेरी ड्रिप सिंचाई सफलता",
                waterSavingStory: "ड्रिप सिंचाई का उपयोग करके 50% पानी बचाया। धान की उपज 20% बढ़ी!",
                imagePlaceholder: "सफलता की तस्वीर यहाँ दिखेगी",
                availablePoints: "उपलब्ध अंक",
                achievements: "उपलब्धियाँ",
                marketplace: "बाज़ार",
                firstSteps: "पहले कदम",
                firstStepsDesc: "अपना पहला मिशन पूरा किया",
                waterSaver: "जल संरक्षक",
                waterSaverDesc: "कुशल सिंचाई से 1000L पानी बचाया",
                expertFarmer: "विशेषज्ञ किसान",
                expertFarmerDesc: "20 मिशन सफलतापूर्वक पूरे करें",
                organicSeedsPack: "जैविक बीज पैक",
                organicSeedsDesc: "प्रमाणित जैविक सब्जी के बीजों पर 10% छूट",
                irrigationConsultation: "सिंचाई परामर्श",
                irrigationConsultationDesc: "सिंचाई विशेषज्ञ के साथ मुफ्त 1-घंटे का परामर्श",
                redeem: "रिडीम करें",
                aiAssistant: "AI सहायक",
                aiOnline: "AI ऑनलाइन",
                aiWelcome: "नमस्ते! मैं आपका कृषि सहायक हूँ। टिकाऊ कृषि, फसल प्रबंधन, या खेती तकनीकों के बारे में कुछ भी पूछें।",
                quickQuestions: "त्वरित प्रश्न",
                waterManagement: "जल प्रबंधन",
                pestControl: "कीट नियंत्रण",
                soilHealth: "मिट्टी का स्वास्थ्य", 
                cropRotation: "फसल चक्र",
                askQuestion: "अपना कृषि प्रश्न पूछें...",
                loading: "लोड हो रहा है...",
                uploadPhoto: "फोटो अपलोड करने के लिए क्लिक करें या ड्रैग एंड ड्रॉप करें",
                cancel: "रद्द करें",
                submit: "जमा करें",
                levelUp: "स्तर बढ़ा!",
                congratulations: "बधाई हो! आप एक नए स्तर पर पहुंच गए हैं!",
                awesome: "शानदार!",
                questCompleted: "क्वेस्ट पूरा!",
                xpEarned: "XP अर्जित!",
                streakBonus: "स्ट्रीक बोनस!",
                missionStarted: "मिशन शुरू!",
                pointsEarned: "अंक अर्जित!"
            }
        };

        this.missions = [
            { id: 1, status: 'completed', progress: 100, points: 100 },
            { id: 2, status: 'in_progress', progress: 80, points: 75 },
            { id: 3, status: 'new', progress: 0, points: 60 }
        ];

        this.sensorData = {
            moisture: 30,
            ph: 6.8,
            temperature: 28
        };

        this.chatMessages = [];
        this.currentMissionForUpload = null;
        this.particleSystem = null;
        this.animationQueue = [];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateTranslations();
        this.startRealTimeUpdates();
        this.initializeChatMessages();
        this.initializeParticleSystem();
        this.setupGameAnimations();
        this.updateGameHUD();
        
        // Ensure proper initial state
        this.showView('dashboard');
    }

    // Game Enhancement Methods
    initializeParticleSystem() {
        this.particleSystem = {
            particles: [],
            container: document.getElementById('particleContainer'),
            maxParticles: 50
        };
    }

    setupGameAnimations() {
        // Add CSS for dynamic animations
        if (!document.getElementById('game-animations')) {
            const style = document.createElement('style');
            style.id = 'game-animations';
            style.textContent = `
                .floating-points {
                    position: fixed;
                    font-size: 24px;
                    font-weight: bold;
                    color: #FFD700;
                    pointer-events: none;
                    z-index: 1000;
                    text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
                    animation: floatUp 2s ease-out forwards;
                }
                
                @keyframes floatUp {
                    0% { opacity: 1; transform: translateY(0) scale(1); }
                    50% { opacity: 1; transform: translateY(-30px) scale(1.2); }
                    100% { opacity: 0; transform: translateY(-60px) scale(0.8); }
                }
                
                .confetti-piece {
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    pointer-events: none;
                    z-index: 999;
                    animation: confettiFall 3s ease-out forwards;
                }
                
                @keyframes confettiFall {
                    0% { transform: translateY(-100vh) rotate(0deg); opacity: 1; }
                    100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
                }
                
                .level-up-explosion {
                    position: fixed;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    font-size: 80px;
                    color: #FFD700;
                    pointer-events: none;
                    z-index: 1002;
                    animation: levelUpExplosion 2s ease-out forwards;
                }
                
                @keyframes levelUpExplosion {
                    0% { opacity: 0; transform: translate(-50%, -50%) scale(0); }
                    20% { opacity: 1; transform: translate(-50%, -50%) scale(1.5); }
                    40% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
                    100% { opacity: 0; transform: translate(-50%, -50%) scale(1); }
                }
                
                .xp-gain-animation {
                    animation: xpPulse 0.8s ease-out;
                }
                
                @keyframes xpPulse {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.1); box-shadow: 0 0 20px rgba(33, 128, 141, 0.8); }
                    100% { transform: scale(1); }
                }
                
                .streak-flame-burst {
                    animation: flameBurst 1s ease-out;
                }
                
                @keyframes flameBurst {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.3); filter: brightness(1.5); }
                    100% { transform: scale(1); }
                }
                
                .mission-complete-glow {
                    position: relative;
                    overflow: visible;
                }
                
                .mission-complete-glow::after {
                    content: '';
                    position: absolute;
                    top: -5px;
                    left: -5px;
                    right: -5px;
                    bottom: -5px;
                    background: linear-gradient(45deg, #FFD700, #32CD32, #FFD700);
                    z-index: -1;
                    border-radius: inherit;
                    animation: glowRotate 2s linear infinite;
                }
                
                @keyframes glowRotate {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                
                .button-ripple {
                    position: relative;
                    overflow: hidden;
                }
                
                .ripple-effect {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    pointer-events: none;
                }
                
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                
                .coin-bounce {
                    animation: coinBounce 0.6s ease-out;
                }
                
                @keyframes coinBounce {
                    0%, 100% { transform: translateY(0) rotateY(0deg); }
                    25% { transform: translateY(-15px) rotateY(90deg); }
                    50% { transform: translateY(-20px) rotateY(180deg); }
                    75% { transform: translateY(-10px) rotateY(270deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    updateGameHUD() {
        // Update XP bar
        const xpProgress = (this.userData.points / this.userData.maxXP) * 100;
        const xpBars = document.querySelectorAll('.xp-fill, #levelProgress, #headerXpBar');
        xpBars.forEach(bar => {
            bar.style.width = `${Math.min(xpProgress, 100)}%`;
        });

        // Update level display
        const levelTexts = document.querySelectorAll('.xp-text');
        levelTexts.forEach(text => {
            text.textContent = `LV ${this.userData.level}`;
        });

        // Update streak display
        const streakElements = document.querySelectorAll('#streakNumber, #streakDisplay');
        streakElements.forEach(element => {
            if (element.id === 'streakNumber') {
                element.textContent = this.userData.streak;
            } else {
                element.innerHTML = `<span class="streak-number">${this.userData.streak}</span> days <span class="flame-trail">🔥</span>`;
            }
        });
    }

    // Enhanced Animation Methods
    createFloatingPoints(points, element = null) {
        const container = document.getElementById('floatingPointsContainer');
        if (!container) return;

        const pointsElement = document.createElement('div');
        pointsElement.className = 'floating-points';
        pointsElement.textContent = `+${points} XP`;

        // Position based on element or center of screen
        if (element) {
            const rect = element.getBoundingClientRect();
            pointsElement.style.left = `${rect.left + rect.width / 2}px`;
            pointsElement.style.top = `${rect.top}px`;
        } else {
            pointsElement.style.left = '50%';
            pointsElement.style.top = '50%';
            pointsElement.style.transform = 'translateX(-50%)';
        }

        container.appendChild(pointsElement);

        // Remove after animation
        setTimeout(() => {
            if (container.contains(pointsElement)) {
                container.removeChild(pointsElement);
            }
        }, 2000);

        // Add sound effect placeholder
        this.playGameSound('pointsEarned');
    }

    createConfetti() {
        if (!this.gameSettings.celebrationEffects) return;

        const container = document.getElementById('confettiContainer');
        if (!container) return;

        const colors = ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FECA57'];
        const confettiCount = 50;

        for (let i = 0; i < confettiCount; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti-piece';
                confetti.style.left = `${Math.random() * 100}%`;
                confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = `${Math.random() * 0.5}s`;
                
                container.appendChild(confetti);

                setTimeout(() => {
                    if (container.contains(confetti)) {
                        container.removeChild(confetti);
                    }
                }, 3000);
            }, i * 50);
        }

        // Add sound effect placeholder
        this.playGameSound('celebration');
    }

    showLevelUpCelebration(oldLevel, newLevel) {
        // Show level up modal
        const modal = document.getElementById('levelUpModal');
        if (modal) {
            modal.querySelector('.old-level').textContent = `Level ${oldLevel}`;
            modal.querySelector('.new-level').textContent = `Level ${newLevel}`;
            modal.classList.remove('hidden');
        }

        // Create explosion effect
        const explosion = document.createElement('div');
        explosion.className = 'level-up-explosion';
        explosion.textContent = '🎉 LEVEL UP! 🎉';
        document.body.appendChild(explosion);

        setTimeout(() => {
            if (document.body.contains(explosion)) {
                document.body.removeChild(explosion);
            }
        }, 2000);

        // Create confetti
        this.createConfetti();

        // Add sound effect placeholder
        this.playGameSound('levelUp');
    }

    closeLevelUpModal() {
        const modal = document.getElementById('levelUpModal');
        if (modal) {
            modal.classList.add('hidden');
        }
    }

    addRippleEffect(element, event) {
        if (!this.gameSettings.animationsEnabled) return;

        const rect = element.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const ripple = document.createElement('div');
        ripple.className = 'ripple-effect';
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';

        element.appendChild(ripple);

        setTimeout(() => {
            if (element.contains(ripple)) {
                element.removeChild(ripple);
            }
        }, 600);
    }

    animateXPGain(element) {
        if (!element) return;
        
        element.classList.add('xp-gain-animation');
        setTimeout(() => {
            element.classList.remove('xp-gain-animation');
        }, 800);
    }

    animateStreakFlame() {
        const flameElements = document.querySelectorAll('.flame-icon, .flame-trail');
        flameElements.forEach(flame => {
            flame.classList.add('streak-flame-burst');
            setTimeout(() => {
                flame.classList.remove('streak-flame-burst');
            }, 1000);
        });
    }

    animateCoinBounce(element) {
        if (!element) return;
        
        element.classList.add('coin-bounce');
        setTimeout(() => {
            element.classList.remove('coin-bounce');
        }, 600);
    }

    playGameSound(soundType) {
        // Visual sound effect placeholder
        const soundIndicator = document.createElement('div');
        soundIndicator.style.cssText = `
            position: fixed;
            top: 20px;
            left: 20px;
            background: rgba(0, 0, 0, 0.8);
            color: white;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 12px;
            z-index: 1003;
            animation: fadeInOut 1s ease-out forwards;
        `;

        const soundEmojis = {
            pointsEarned: '🔊 +Points',
            levelUp: '🔊 Level Up!',
            celebration: '🔊 Celebration!',
            missionComplete: '🔊 Quest Complete!',
            click: '🔊 Click',
            success: '🔊 Success!',
            error: '🔊 Error'
        };

        soundIndicator.textContent = soundEmojis[soundType] || '🔊 Sound';
        document.body.appendChild(soundIndicator);

        // Add CSS animation if not exists
        if (!document.getElementById('sound-animation')) {
            const style = document.createElement('style');
            style.id = 'sound-animation';
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translateY(-10px); }
                    20% { opacity: 1; transform: translateY(0); }
                    80% { opacity: 1; transform: translateY(0); }
                    100% { opacity: 0; transform: translateY(-10px); }
                }
            `;
            document.head.appendChild(style);
        }

        setTimeout(() => {
            if (document.body.contains(soundIndicator)) {
                document.body.removeChild(soundIndicator);
            }
        }, 1000);
    }

    // Enhanced existing methods with gamification
    setupEventListeners() {
        // Language toggle
        const langToggleBtn = document.getElementById('langToggle');
        if (langToggleBtn) {
            langToggleBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.addRippleEffect(langToggleBtn, e);
                this.playGameSound('click');
                this.toggleLanguage();
            });
        }

        // Enhanced navigation with effects - FIXED
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const viewId = item.getAttribute('data-view');
                console.log('Navigation clicked:', viewId); // Debug log
                if (viewId) {
                    this.addRippleEffect(item, e);
                    this.playGameSound('click');
                    this.showView(viewId);
                }
            });
        });

        // Enhanced button clicks
        document.addEventListener('click', (e) => {
            // Add ripple effect to game buttons
            if (e.target.classList.contains('game-button') || 
                e.target.classList.contains('game-action-button') ||
                e.target.classList.contains('game-nav-button')) {
                this.addRippleEffect(e.target, e);
                this.playGameSound('click');
            }

            // Upload area click
            if (e.target.closest('.upload-placeholder')) {
                document.getElementById('photoInput').click();
            }

            // Modal backdrop clicks
            if (e.target.classList.contains('modal')) {
                if (e.target.id === 'languageModal') {
                    // Don't close language modal on backdrop click
                } else {
                    this.closePhotoModal();
                }
            }
        });

        // Chat input
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Photo upload
        const photoInput = document.getElementById('photoInput');
        if (photoInput) {
            photoInput.addEventListener('change', this.handlePhotoUpload.bind(this));
        }
    }

    showLanguageModal() {
        document.getElementById('languageModal').classList.remove('hidden');
        this.playGameSound('click');
    }

    setLanguage(language) {
        this.currentLanguage = language;
        
        // Update language toggle button BEFORE updating translations
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.textContent = language === 'english' ? 'EN' : 'हि';
        }
        
        // Update all translations
        this.updateTranslations();
        
        // Update chat messages for current language
        if (this.currentView === 'chat') {
            this.initializeChatMessages();
            this.updateChatDisplay();
        }

        // Hide modals and show main app
        document.getElementById('languageModal').classList.add('hidden');
        document.getElementById('onboarding').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');

        // Show dashboard by default after language selection
        this.showView('dashboard');

        this.showGameToast(
            language === 'english' ? 
            'Language changed to English' : 
            'भाषा हिंदी में बदली गई',
            'success'
        );

        this.playGameSound('success');
    }

    toggleLanguage() {
        const newLanguage = this.currentLanguage === 'english' ? 'hindi' : 'english';
        this.setLanguage(newLanguage);
    }

    updateTranslations() {
        // Update all elements with data-key attributes
        const elements = document.querySelectorAll('[data-key]');
        elements.forEach(element => {
            const key = element.getAttribute('data-key');
            const translation = this.translations[this.currentLanguage][key];
            
            if (translation) {
                if (element.tagName === 'INPUT' && (element.type === 'text' || element.type === 'search')) {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        // Update specific elements that might not have data-key
        this.updateSpecificElements();
    }

    updateSpecificElements() {
        // Update farmer name and location
        const farmerName = document.querySelector('.farmer-name');
        const farmerLocation = document.querySelector('.farmer-location');
        
        if (farmerName) {
            farmerName.textContent = this.userData.name[this.currentLanguage];
        }
        if (farmerLocation) {
            farmerLocation.textContent = this.userData.location[this.currentLanguage];
        }

        // Update sensor status messages
        const moistureStatus = document.querySelector('#moistureValue')?.nextElementSibling;
        const phStatus = document.querySelector('#phValue')?.nextElementSibling;
        
        if (moistureStatus) {
            moistureStatus.textContent = this.translations[this.currentLanguage].needsIrrigation;
        }
        if (phStatus) {
            phStatus.textContent = this.translations[this.currentLanguage].perfectForRice;
        }

        // Update tab content that might be dynamically created
        this.updateTabButtons();
    }

    updateTabButtons() {
        // Update filter tabs
        const filterTabs = document.querySelectorAll('.filter-tab');
        filterTabs.forEach((tab, index) => {
            const keys = ['all', 'inProgress', 'completed'];
            if (keys[index] && this.translations[this.currentLanguage][keys[index]]) {
                tab.textContent = this.translations[this.currentLanguage][keys[index]];
            }
        });

        // Update community tabs
        const communityTabs = document.querySelectorAll('.community-tabs .tab-btn');
        communityTabs.forEach((tab, index) => {
            const keys = ['feed', 'leaderboard'];
            if (keys[index] && this.translations[this.currentLanguage][keys[index]]) {
                tab.textContent = this.translations[this.currentLanguage][keys[index]];
            }
        });

        // Update rewards tabs
        const rewardsTabs = document.querySelectorAll('.rewards-tabs .tab-btn');
        rewardsTabs.forEach((tab, index) => {
            const keys = ['achievements', 'marketplace'];
            if (keys[index] && this.translations[this.currentLanguage][keys[index]]) {
                tab.textContent = this.translations[this.currentLanguage][keys[index]];
            }
        });
    }

    showView(viewId) {
        console.log('Showing view:', viewId); // Debug log
        
        // Hide all views
        document.querySelectorAll('.view').forEach(view => {
            view.classList.remove('active');
        });

        // Show target view with animation
        const targetView = document.getElementById(viewId);
        if (targetView) {
            targetView.classList.add('active');
            console.log('View activated:', viewId); // Debug log
        } else {
            console.error('View not found:', viewId); // Debug log
        }

        // Update navigation with enhanced effects
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            const navGlow = item.querySelector('.nav-glow');
            if (navGlow) {
                navGlow.style.opacity = '0';
            }
        });

        const navItem = document.querySelector(`[data-view="${viewId}"]`);
        if (navItem) {
            navItem.classList.add('active');
            // Animate nav glow
            const navGlow = navItem.querySelector('.nav-glow');
            if (navGlow) {
                navGlow.style.opacity = '1';
            }
        }

        this.currentView = viewId;

        // Load view-specific data with effects
        if (viewId === 'chat') {
            this.updateChatDisplay();
        }

        // Add view transition effect
        if (targetView) {
            targetView.style.opacity = '0';
            targetView.style.transform = 'translateY(20px)';
            
            requestAnimationFrame(() => {
                targetView.style.transition = 'all 0.3s ease-out';
                targetView.style.opacity = '1';
                targetView.style.transform = 'translateY(0)';
            });
        }
    }

    filterMissions(status) {
        const missionCards = document.querySelectorAll('.mission-card');
        const filterTabs = document.querySelectorAll('.filter-tab');
        
        // Update active tab with enhanced effect
        filterTabs.forEach(tab => {
            tab.classList.remove('active');
        });
        
        const activeTab = Array.from(filterTabs).find(tab => {
            const tabText = tab.textContent.toLowerCase();
            return (status === 'all' && (tabText.includes('all') || tabText.includes('सभी'))) ||
                   (status === 'in_progress' && (tabText.includes('progress') || tabText.includes('प्रगति'))) ||
                   (status === 'completed' && (tabText.includes('completed') || tabText.includes('पूर्ण')));
        });
        
        if (activeTab) {
            activeTab.classList.add('active');
        }

        // Filter missions with animation
        missionCards.forEach((card, index) => {
            const cardStatus = card.getAttribute('data-status');
            if (status === 'all' || cardStatus === status) {
                setTimeout(() => {
                    card.style.display = 'block';
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    
                    requestAnimationFrame(() => {
                        card.style.transition = 'all 0.3s ease-out';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    });
                }, index * 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'translateY(-20px)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        this.playGameSound('click');
    }

    startMission(missionId) {
        const mission = this.missions.find(m => m.id === missionId);
        const missionCard = document.querySelector(`[data-mission-id="${missionId}"]`);
        
        if (mission && missionCard) {
            mission.status = 'in_progress';
            mission.progress = 10;
            
            // Update UI with enhanced animations
            missionCard.setAttribute('data-status', 'in_progress');
            missionCard.querySelector('.mission-status').textContent = this.translations[this.currentLanguage].inProgress;
            missionCard.querySelector('.mission-status').className = 'mission-status status--warning quest-status';
            
            // Animate progress bar
            const progressFill = missionCard.querySelector('.progress-fill');
            progressFill.style.width = '10%';
            this.animateXPGain(progressFill);
            
            const button = missionCard.querySelector('button');
            button.textContent = this.translations[this.currentLanguage].uploadProof;
            button.onclick = () => this.uploadProof(missionId);
            
            // Add mission start effects
            this.awardPoints(10, missionCard);
            this.createFloatingPoints(10, missionCard);
            
            // Add glow effect to mission card
            missionCard.classList.add('mission-complete-glow');
            setTimeout(() => {
                missionCard.classList.remove('mission-complete-glow');
            }, 2000);
            
            this.showGameToast(
                this.currentLanguage === 'english' ? 
                'Mission started! Earn XP by uploading proof.' :
                'मिशन शुरू हुआ! प्रमाण अपलोड करके XP अर्जित करें।',
                'success'
            );

            this.playGameSound('missionComplete');
        }
    }

    uploadProof(missionId) {
        this.currentMissionForUpload = missionId;
        document.getElementById('photoModal').classList.remove('hidden');
        
        // Reset upload area with enhanced styling
        const uploadArea = document.querySelector('.upload-placeholder');
        if (uploadArea) {
            uploadArea.innerHTML = `
                <span class="upload-icon animated-icon">📷</span>
                <p data-key="uploadPhoto">${this.translations[this.currentLanguage].uploadPhoto}</p>
            `;
        }

        this.playGameSound('click');
    }

    closePhotoModal() {
        document.getElementById('photoModal').classList.add('hidden');
        this.currentMissionForUpload = null;
        
        // Reset file input
        const photoInput = document.getElementById('photoInput');
        if (photoInput) {
            photoInput.value = '';
        }

        this.playGameSound('click');
    }

    handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (file) {
            const uploadArea = document.querySelector('.upload-placeholder');
            uploadArea.innerHTML = `
                <span class="upload-icon animated-icon">✅</span>
                <p><strong>${file.name}</strong></p>
                <p style="color: var(--color-success); font-size: var(--font-size-sm);">
                    ${this.currentLanguage === 'english' ? 'Photo ready to upload!' : 'फोटो अपलोड के लिए तैयार!'}
                </p>
            `;

            // Add bounce animation to upload area
            uploadArea.classList.add('bounce-animation');
            setTimeout(() => {
                uploadArea.classList.remove('bounce-animation');
            }, 600);

            this.playGameSound('success');
        }
    }

    submitProof() {
        const photoInput = document.getElementById('photoInput');
        if (!photoInput.files || !photoInput.files.length) {
            this.showGameToast(
                this.currentLanguage === 'english' ? 
                'Please select a photo first!' : 
                'कृपया पहले एक फोटो चुनें!',
                'error'
            );
            this.playGameSound('error');
            return;
        }

        if (this.currentMissionForUpload) {
            this.showLoadingScreen();
            
            setTimeout(() => {
                const mission = this.missions.find(m => m.id === this.currentMissionForUpload);
                const missionCard = document.querySelector(`[data-mission-id="${this.currentMissionForUpload}"]`);
                
                if (mission && missionCard) {
                    const oldProgress = mission.progress;
                    mission.progress = Math.min(100, mission.progress + 40);
                    
                    if (mission.progress === 100) {
                        mission.status = 'completed';
                        this.userData.missionsCompleted++;
                        
                        // Update UI with celebration
                        missionCard.setAttribute('data-status', 'completed');
                        missionCard.querySelector('.mission-status').textContent = this.translations[this.currentLanguage].completed;
                        missionCard.querySelector('.mission-status').className = 'mission-status status--success quest-status';
                        
                        const button = missionCard.querySelector('button');
                        button.textContent = this.translations[this.currentLanguage].viewDetails;
                        button.onclick = () => this.viewMissionDetails(this.currentMissionForUpload);
                        
                        // Award points with celebration
                        this.awardPoints(mission.points, missionCard);
                        this.createConfetti();
                        
                        // Add completion badge
                        const completionBadge = document.createElement('div');
                        completionBadge.className = 'completion-badge';
                        completionBadge.textContent = '✓';
                        missionCard.querySelector('.mission-header').appendChild(completionBadge);
                        
                        this.showGameToast(
                            this.currentLanguage === 'english' ? 
                            `🎉 Quest completed! Earned ${mission.points} XP!` :
                            `🎉 क्वेस्ट पूरा हुआ! ${mission.points} XP मिले!`,
                            'success'
                        );

                        this.playGameSound('celebration');
                        
                        // Check for level up
                        this.checkLevelUp();
                    } else {
                        this.awardPoints(20, missionCard);
                        this.showGameToast(
                            this.currentLanguage === 'english' ? 
                            'Progress updated! Keep going to complete the quest.' :
                            'प्रगति अपडेट हुई! क्वेस्ट पूरा करने के लिए आगे बढ़ते रहें।',
                            'success'
                        );

                        this.playGameSound('success');
                    }
                    
                    // Animate progress bar
                    const progressFill = missionCard.querySelector('.progress-fill');
                    progressFill.style.width = `${mission.progress}%`;
                    this.animateXPGain(progressFill);
                }
                
                this.hideLoadingScreen();
                this.closePhotoModal();
            }, 2000);
        }
    }

    checkLevelUp() {
        const oldLevel = this.userData.level;
        const newLevel = Math.floor(this.userData.points / 100) + 1;
        
        if (newLevel > oldLevel) {
            this.userData.level = newLevel;
            this.showLevelUpCelebration(oldLevel, newLevel);
            this.updateGameHUD();
        }
    }

    viewMissionDetails(missionId) {
        const mission = this.missions.find(m => m.id === missionId);
        if (mission) {
            let title, description;
            switch(missionId) {
                case 1:
                    title = this.translations[this.currentLanguage].installDripIrrigation;
                    description = this.translations[this.currentLanguage].dripDescription;
                    break;
                case 2:
                    title = this.translations[this.currentLanguage].createCompost;
                    description = this.translations[this.currentLanguage].compostDescription;
                    break;
                case 3:
                    title = this.translations[this.currentLanguage].biologicalPestControl;
                    description = this.translations[this.currentLanguage].pestControlDescription;
                    break;
            }
            
            const details = this.currentLanguage === 'english' ? 
                `Quest: ${title}\nDescription: ${description}\nXP Reward: ${mission.points}\nProgress: ${mission.progress}%\nStatus: ${mission.status}` :
                `क्वेस्ट: ${title}\nविवरण: ${description}\nXP पुरस्कार: ${mission.points}\nप्रगति: ${mission.progress}%\nस्थिति: ${mission.status}`;
                
            alert(details);
        }

        this.playGameSound('click');
    }

    showCommunityTab(tabName) {
        document.querySelectorAll('.community-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const selectedTab = document.getElementById(`community${tabName.charAt(0).toUpperCase() + tabName.slice(1)}`);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        document.querySelectorAll('.community-tabs .tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Find and activate the correct tab button
        const tabBtns = document.querySelectorAll('.community-tabs .tab-btn');
        tabBtns.forEach(btn => {
            const btnText = btn.textContent.toLowerCase();
            if ((tabName === 'feed' && (btnText.includes('feed') || btnText.includes('फ़ीड'))) ||
                (tabName === 'leaderboard' && (btnText.includes('leader') || btnText.includes('लीडर')))) {
                btn.classList.add('active');
            }
        });

        this.playGameSound('click');
    }

    toggleLike(button) {
        const isLiked = button.classList.contains('liked');
        const currentLikes = parseInt(button.getAttribute('data-likes') || button.querySelector('span:last-child').textContent);
        
        if (isLiked) {
            button.classList.remove('liked');
            button.querySelector('span:first-child').textContent = '🤍';
            button.querySelector('span:last-child').textContent = (currentLikes - 1).toString();
            button.setAttribute('data-likes', (currentLikes - 1).toString());
        } else {
            button.classList.add('liked');
            button.querySelector('span:first-child').textContent = '❤️';
            button.querySelector('span:last-child').textContent = (currentLikes + 1).toString();
            button.setAttribute('data-likes', (currentLikes + 1).toString());
            
            // Add heart animation
            const heartIcon = button.querySelector('.heart-icon');
            if (heartIcon) {
                heartIcon.classList.add('heartbeat');
                setTimeout(() => {
                    heartIcon.classList.remove('heartbeat');
                }, 600);
            }
            
            this.awardPoints(2, button);
            this.createFloatingPoints(2, button);
            this.showGameToast(
                this.currentLanguage === 'english' ? 
                'Thanks for the like! +2 XP' : 
                'लाइक के लिए धन्यवाद! +2 XP',
                'success'
            );

            this.playGameSound('success');
        }
    }

    showComments() {
        this.showGameToast(
            this.currentLanguage === 'english' ? 
            'Comments feature coming soon!' : 
            'टिप्पणी सुविधा जल्द आ रही है!',
            'info'
        );

        this.playGameSound('click');
    }

    sharePost() {
        this.awardPoints(5);
        this.createFloatingPoints(5);
        this.showGameToast(
            this.currentLanguage === 'english' ? 
            'Post shared! +5 XP' : 
            'पोस्ट साझा की गई! +5 XP',
            'success'
        );

        this.playGameSound('success');
    }

    showCreatePost() {
        const title = prompt(
            this.currentLanguage === 'english' ? 
            'Enter your post title:' : 
            'अपना पोस्ट शीर्षक दर्ज करें:'
        );
        
        if (title && title.trim()) {
            const content = prompt(
                this.currentLanguage === 'english' ? 
                'Enter your post content:' : 
                'अपनी पोस्ट सामग्री दर्ज करें:'
            );
            
            if (content && content.trim()) {
                this.awardPoints(25);
                this.createFloatingPoints(25);
                this.createConfetti();
                this.showGameToast(
                    this.currentLanguage === 'english' ? 
                    '🎉 Post created successfully! +25 XP' : 
                    '🎉 पोस्ट सफलतापूर्वक बनाई गई! +25 XP',
                    'success'
                );

                this.playGameSound('celebration');
            }
        }
    }

    showRewardsTab(tabName) {
        document.querySelectorAll('.rewards-content').forEach(content => {
            content.classList.remove('active');
        });
        
        const selectedTab = document.getElementById(`${tabName}Tab`);
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        document.querySelectorAll('.rewards-tabs .tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Find and activate the correct tab button
        const tabBtns = document.querySelectorAll('.rewards-tabs .tab-btn');
        tabBtns.forEach(btn => {
            const btnText = btn.textContent.toLowerCase();
            if ((tabName === 'achievements' && (btnText.includes('achieve') || btnText.includes('उपलब्धि'))) ||
                (tabName === 'marketplace' && (btnText.includes('market') || btnText.includes('बाज़ार')))) {
                btn.classList.add('active');
            }
        });

        this.playGameSound('click');
    }

    redeemReward(rewardId, cost) {
        if (this.userData.points >= cost) {
            this.userData.points -= cost;
            this.updatePointsDisplay();
            
            // Animate coin spending
            const coinElements = document.querySelectorAll('.coin-icon, .points-icon');
            coinElements.forEach(coin => {
                this.animateCoinBounce(coin);
            });
            
            this.showGameToast(
                this.currentLanguage === 'english' ? 
                `🛍️ Reward redeemed! -${cost} points` : 
                `🛍️ पुरस्कार रिडीम किया गया! -${cost} अंक`,
                'success'
            );

            this.playGameSound('success');
        } else {
            this.showGameToast(
                this.currentLanguage === 'english' ? 
                '❌ Not enough points!' : 
                '❌ पर्याप्त अंक नहीं हैं!',
                'error'
            );

            this.playGameSound('error');
        }
    }

    initializeChatMessages() {
        this.chatMessages = [{
            type: 'ai',
            message: this.translations[this.currentLanguage].aiWelcome,
            timestamp: new Date()
        }];
    }

    askQuestion(questionType) {
        const responses = {
            waterManagement: {
                english: "For efficient water management in rice farming:\n\n💧 **System of Rice Intensification (SRI)**:\n- Plant seedlings 25cm apart\n- Keep soil moist, not flooded\n- Save up to 50% water\n\n🌾 **Alternate Wetting and Drying**:\n- Drain fields for 2-3 days periodically\n- Reduces water usage by 30%",
                hindi: "धान की खेती में कुशल जल प्रबंधन के लिए:\n\n💧 **चावल गहनीकरण प्रणाली (SRI)**:\n- रोपाई 25cm दूरी पर करें\n- मिट्टी को नम रखें, भरा हुआ नहीं\n- 50% तक पानी बचाएं\n\n🌾 **वैकल्पिक गीला करना और सुखाना**:\n- खेतों को समय-समय पर 2-3 दिन के लिए सुखाएं\n- पानी का उपयोग 30% कम करें"
            },
            pestControl: {
                english: "Natural pest control methods:\n\n🌿 **Neem Oil Treatment**:\n- Mix 2ml neem oil per liter of water\n- Spray during early morning or evening\n- Repeat every 7-10 days\n\n🐛 **Companion Planting**:\n- Plant marigolds around rice fields\n- Use chrysanthemums as natural repellent\n- Encourage beneficial insects",
                hindi: "प्राकृतिक कीट नियंत्रण विधियाँ:\n\n🌿 **नीम तेल उपचार**:\n- प्रति लीटर पानी में 2ml नीम तेल मिलाएं\n- सुबह जल्दी या शाम को स्प्रे करें\n- हर 7-10 दिन में दोहराएं\n\n🐛 **साथी रोपण**:\n- धान के खेतों के चारों ओर गेंदे लगाएं\n- प्राकृतिक प्रतिकर्षी के रूप में गुलदाउदी का उपयोग करें\n- लाभकारी कीड़ों को प्रोत्साहित करें"
            },
            soilHealth: {
                english: "Maintaining healthy soil:\n\n🌱 **Organic Matter**:\n- Add compost regularly\n- Use green manure crops\n- Apply farmyard manure\n\n⚗️ **pH Balance**:\n- Test soil pH regularly\n- Add lime for acidic soil\n- Use gypsum for alkaline soil",
                hindi: "स्वस्थ मिट्टी बनाए रखना:\n\n🌱 **जैविक पदार्थ**:\n- नियमित रूप से खाद जोड़ें\n- हरी खाद वाली फसलों का उपयोग करें\n- गोबर की खाद लगाएं\n\n⚗️ **pH संतुलन**:\n- नियमित रूप से मिट्टी का pH परीक्षण करें\n- अम्लीय मिट्टी के लिए चूना जोड़ें\n- क्षारीय मिट्टी के लिए जिप्सम का उपयोग करें"
            },
            cropRotation: {
                english: "Smart crop rotation benefits:\n\n🔄 **Rice-Legume Rotation**:\n- Improves soil nitrogen\n- Breaks pest cycles\n- Increases overall yield\n\n🌾 **Seasonal Planning**:\n- Kharif: Rice\n- Rabi: Pulses/Wheat\n- Summer: Green manure",
                hindi: "स्मार्ट फसल चक्र के फायदे:\n\n🔄 **धान-दलहन चक्र**:\n- मिट्टी नाइट्रोजन में सुधार\n- कीट चक्र तोड़ता है\n- कुल उपज बढ़ाता है\n\n🌾 **मौसमी योजना**:\n- खरीफ: धान\n- रबी: दलहन/गेहूं\n- गर्मी: हरी खाद"
            }
        };
        
        const response = responses[questionType][this.currentLanguage];
        this.addChatMessage('ai', response);
        this.awardPoints(3);
        this.createFloatingPoints(3);

        this.playGameSound('success');
    }

    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (message) {
            this.addChatMessage('user', message);
            input.value = '';
            
            // Generate AI response
            setTimeout(() => {
                const responses = this.currentLanguage === 'english' ? [
                    "That's a great question! Based on your rice farming setup, I'd recommend focusing on water management techniques.",
                    "For your region in Kerala, consider the monsoon patterns when planning your irrigation schedule.",
                    "Sustainable farming practices like the ones you're implementing will definitely improve your long-term yield.",
                    "Have you tried companion planting? It can naturally help with pest control in rice fields.",
                    "Your current progress is excellent! Keep up the good work with sustainable practices."
                ] : [
                    "यह एक बेहतरीन सवाल है! आपके धान की खेती के सेटअप के आधार पर, मैं जल प्रबंधन तकनीकों पर ध्यान देने की सलाह दूंगा।",
                    "केरल में आपके क्षेत्र के लिए, सिंचाई कार्यक्रम की योजना बनाते समय मानसून के पैटर्न पर विचार करें।",
                    "जैसी टिकाऊ कृषि पद्धतियाँ आप अपना रहे हैं, वे निश्चित रूप से आपकी दीर्घकालिक पैदावार में सुधार करेंगी।",
                    "क्या आपने साथी रोपण की कोशिश की है? यह धान के खेतों में कीट नियंत्रण में प्राकृतिक रूप से मदद कर सकता है।",
                    "आपकी वर्तमान प्रगति उत्कृष्ट है! टिकाऊ प्रथाओं के साथ अच्छा काम जारी रखें।"
                ];
                
                const randomResponse = responses[Math.floor(Math.random() * responses.length)];
                this.addChatMessage('ai', randomResponse);
                this.awardPoints(5);
                this.createFloatingPoints(5);

                this.playGameSound('success');
            }, 1500);

            this.playGameSound('click');
        }
    }

    addChatMessage(type, message) {
        this.chatMessages.push({
            type: type,
            message: message,
            timestamp: new Date()
        });
        
        if (this.currentView === 'chat') {
            this.updateChatDisplay();
        }
    }

    updateChatDisplay() {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;

        messagesContainer.innerHTML = '';
        
        this.chatMessages.forEach((msg, index) => {
            setTimeout(() => {
                const messageDiv = document.createElement('div');
                messageDiv.className = `message ${msg.type}-message game-message`;
                
                const avatar = document.createElement('div');
                avatar.className = msg.type === 'ai' ? 'message-avatar ai-avatar' : 'message-avatar character-avatar';
                avatar.innerHTML = msg.type === 'ai' ? '🤖' : '<div class="avatar-face">👨‍🌾</div>';
                
                const content = document.createElement('div');
                content.className = 'message-content game-message-bubble';
                
                const text = document.createElement('p');
                text.textContent = msg.message;
                
                const time = document.createElement('div');
                time.className = 'message-time';
                time.textContent = msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                
                content.appendChild(text);
                content.appendChild(time);
                
                messageDiv.appendChild(avatar);
                messageDiv.appendChild(content);
                
                messagesContainer.appendChild(messageDiv);
                messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }, index * 100);
        });
    }

    awardPoints(points, element = null) {
        this.userData.points += points;
        this.updatePointsDisplay();
        this.updateGameHUD();
        
        // Show floating points notification
        this.createFloatingPoints(points, element);
        
        // Update streak if applicable
        if (points >= 10) {
            this.animateStreakFlame();
        }
        
        // Check for level up
        this.checkLevelUp();
    }

    updatePointsDisplay() {
        const pointsElements = document.querySelectorAll('#pointsDisplay, .points-count, #rewardPoints, #leaderboardPoints');
        pointsElements.forEach(element => {
            if (element.id === 'leaderboardPoints') {
                element.textContent = `${this.userData.points} pts`;
            } else if (element.classList.contains('points-count')) {
                element.textContent = `${this.userData.points} ⭐`;
            } else {
                element.textContent = this.userData.points;
            }
            
            // Add bounce animation to updated elements
            this.animateCoinBounce(element);
        });
        
        // Update progress text
        const progressText = document.getElementById('progressText');
        if (progressText) {
            progressText.textContent = `${this.userData.points}/1000 XP`;
        }
    }

    startRealTimeUpdates() {
        // Update IoT sensors every 30 seconds
        setInterval(() => {
            this.updateSensorData();
        }, 30000);

        // Update weather every few minutes
        setInterval(() => {
            this.updateWeatherData();
        }, 120000);

        // Update game HUD periodically
        setInterval(() => {
            this.updateGameHUD();
        }, 5000);
    }

    updateSensorData() {
        // Simulate realistic sensor data changes
        this.sensorData.moisture += (Math.random() - 0.5) * 5;
        this.sensorData.moisture = Math.max(15, Math.min(85, this.sensorData.moisture));
        
        this.sensorData.ph += (Math.random() - 0.5) * 0.2;
        this.sensorData.ph = Math.max(5.5, Math.min(8.5, this.sensorData.ph));
        
        // Update display with enhanced animations
        const moistureValue = document.getElementById('moistureValue');
        const phValue = document.getElementById('phValue');
        const moistureBar = document.getElementById('moistureBar');
        const phBar = document.getElementById('phBar');
        
        if (moistureValue && moistureBar) {
            moistureValue.textContent = `${Math.round(this.sensorData.moisture)}%`;
            moistureValue.className = `sensor-value ${this.sensorData.moisture < 35 ? 'low' : 'optimal'}`;
            moistureBar.style.width = `${this.sensorData.moisture}%`;
            moistureBar.className = `health-bar-fill ${this.sensorData.moisture < 35 ? 'critical' : 'optimal'}`;
        }
        
        if (phValue && phBar) {
            phValue.textContent = this.sensorData.ph.toFixed(1);
            phBar.style.width = `${((this.sensorData.ph - 5.5) / 3) * 100}%`;
        }
    }

    updateWeatherData() {
        const temperatures = [24, 25, 26, 27, 28, 29, 30, 31];
        const humidityLevels = [65, 70, 75, 78, 80, 82, 85];
        
        const tempElement = document.getElementById('currentTemp');
        const humidityElement = document.getElementById('humidity');
        
        if (tempElement) {
            const newTemp = temperatures[Math.floor(Math.random() * temperatures.length)];
            tempElement.textContent = `${newTemp}°C`;
        }
        
        if (humidityElement) {
            const newHumidity = humidityLevels[Math.floor(Math.random() * humidityLevels.length)];
            humidityElement.textContent = `${newHumidity}%`;
        }
    }

    showGameToast(message, type = 'info') {
        const toast = document.getElementById('toast');
        if (!toast) return;

        const toastMessage = toast.querySelector('.toast-message');
        const toastIcon = toast.querySelector('.toast-icon');
        
        toastMessage.textContent = message;
        
        // Set icon based on type with enhanced emojis
        switch(type) {
            case 'success':
                toastIcon.textContent = '🎉';
                break;
            case 'error':
                toastIcon.textContent = '❌';
                break;
            case 'warning':
                toastIcon.textContent = '⚠️';
                break;
            case 'levelup':
                toastIcon.textContent = '🏆';
                break;
            default:
                toastIcon.textContent = 'ℹ️';
        }
        
        toast.classList.remove('hidden');
        toast.classList.add('show');
        
        // Add enhanced toast animation
        toast.style.animation = 'slideInBounce 0.5s ease-out';
        
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.classList.add('hidden');
            }, 300);
        }, 3000);
    }

    showLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.remove('hidden');
            
            // Animate loading bar
            const loadingFill = loadingScreen.querySelector('.loading-fill');
            if (loadingFill) {
                loadingFill.style.width = '0%';
                setTimeout(() => {
                    loadingFill.style.width = '100%';
                }, 100);
            }
        }
    }

    hideLoadingScreen() {
        const loadingScreen = document.getElementById('loadingScreen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
        }
    }
}

// Global variables and functions
let farmQuest;

// Global functions for HTML event handlers
function showLanguageModal() {
    if (farmQuest) farmQuest.showLanguageModal();
}

function setLanguage(language) {
    if (farmQuest) farmQuest.setLanguage(language);
}

function toggleLanguage() {
    if (farmQuest) farmQuest.toggleLanguage();
}

function showView(viewId) {
    if (farmQuest) farmQuest.showView(viewId);
}

function filterMissions(status) {
    if (farmQuest) farmQuest.filterMissions(status);
}

function startMission(missionId) {
    if (farmQuest) farmQuest.startMission(missionId);
}

function uploadProof(missionId) {
    if (farmQuest) farmQuest.uploadProof(missionId);
}

function closePhotoModal() {
    if (farmQuest) farmQuest.closePhotoModal();
}

function submitProof() {
    if (farmQuest) farmQuest.submitProof();
}

function viewMissionDetails(missionId) {
    if (farmQuest) farmQuest.viewMissionDetails(missionId);
}

function showCommunityTab(tabName) {
    if (farmQuest) farmQuest.showCommunityTab(tabName);
}

function toggleLike(button) {
    if (farmQuest) farmQuest.toggleLike(button);
}

function showComments() {
    if (farmQuest) farmQuest.showComments();
}

function sharePost() {
    if (farmQuest) farmQuest.sharePost();
}

function showCreatePost() {
    if (farmQuest) farmQuest.showCreatePost();
}

function showRewardsTab(tabName) {
    if (farmQuest) farmQuest.showRewardsTab(tabName);
}

function redeemReward(rewardId, cost) {
    if (farmQuest) farmQuest.redeemReward(rewardId, cost);
}

function askQuestion(questionType) {
    if (farmQuest) farmQuest.askQuestion(questionType);
}

function sendMessage() {
    if (farmQuest) farmQuest.sendMessage();
}

function closeLevelUpModal() {
    if (farmQuest) farmQuest.closeLevelUpModal();
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    farmQuest = new FarmQuest();
    
    // Register service worker for PWA functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('data:application/javascript;base64,Ly8gU2VydmljZSBXb3JrZXIgZm9yIEZhcm1RdWVzdApzZWxmLmFkZEV2ZW50TGlzdGVuZXIoJ2luc3RhbGwnLCBmdW5jdGlvbihldmVudCkgewogICAgZXZlbnQud2FpdFVudGlsKAogICAgICAgIGNhY2hlcy5vcGVuKCdmYXJtcXVlc3QtdjEnKS50aGVuKGZ1bmN0aW9uKGNhY2hlKSB7CiAgICAgICAgICAgIHJldHVybiBjYWNoZS5hZGRBbGwoW10pOwogICAgICAgIH0pCiAgICApOwp9KTsKCnNlbGYuYWRkRXZlbnRMaXN0ZW5lcignZmV0Y2gnLCBmdW5jdGlvbihldmVudCkgewogICAgZXZlbnQucmVzcG9uZFdpdGgoZmV0Y2goZXZlbnQucmVxdWVzdCkpOwp9KTs=')
        .then(() => console.log('ServiceWorker registered successfully'))
        .catch(() => console.log('ServiceWorker registration failed'));
    }
});

// Export for modules if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FarmQuest;
}