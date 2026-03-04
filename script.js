// d:\Website\Albaseer\script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Mobile Menu Toggle Logic
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // 2. Interactive Header Scroll Effect
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('shadow-lg');
                header.style.backgroundColor = 'rgba(18, 18, 18, 0.85)';
                header.style.backdropFilter = 'blur(16px)';
                header.style.webkitBackdropFilter = 'blur(16px)';
            } else {
                header.classList.remove('shadow-lg');
                header.style.backgroundColor = 'rgba(18, 18, 18, 0.2)';
                header.style.backdropFilter = 'blur(8px)';
                header.style.webkitBackdropFilter = 'blur(8px)';
            }
        });
    }

    // 3. Global LMS Login Modal Simulation
    // Inject the modal HTML into the body dynamically so it works on every page
    const lmsModalHTML = `
    <div id="lms-modal" class="fixed inset-0 z-[60] hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity">
        <div class="bg-[#1A1A1A] border-t-2 border-gold max-w-md w-full p-8 shadow-2xl relative">
            <button id="close-lms-btn" class="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div id="lms-login-state">
                <h2 class="font-serif text-3xl text-white mb-2 text-center">Student Portal</h2>
                <p class="text-gray-400 text-sm text-center mb-8">Access your courses and progress.</p>
                
                <form id="lms-form" class="space-y-4">
                    <input type="email" required placeholder="Email Address" class="w-full bg-[#2A2A2A] border border-gray-700 focus:border-gold focus:ring-1 focus:ring-gold text-white px-4 py-3 outline-none transition-colors">
                    <input type="password" required placeholder="Password" class="w-full bg-[#2A2A2A] border border-gray-700 focus:border-gold focus:ring-1 focus:ring-gold text-white px-4 py-3 outline-none transition-colors">
                    <button type="submit" class="w-full py-3 bg-gold text-charcoal font-bold tracking-widest hover:bg-white transition-colors">LOGIN</button>
                </form>
            </div>
            
            <div id="lms-loading-state" class="hidden text-center py-8">
                 <div class="w-10 h-10 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                 <p class="text-gold tracking-widest text-sm animate-pulse">AUTHENTICATING...</p>
            </div>

            <div id="lms-success-state" class="hidden text-center py-6">
                <div class="w-16 h-16 bg-gold/10 border border-gold text-gold rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
                </div>
                <h3 class="font-serif text-2xl text-white mb-2">Welcome Back</h3>
                <p class="text-gray-400 text-sm mb-6">Redirecting to learning dashboard...</p>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', lmsModalHTML);

    const lmsModal = document.getElementById('lms-modal');
    const lmsCloseBtn = document.getElementById('close-lms-btn');
    const lmsForm = document.getElementById('lms-form');

    // Attach click listeners to all elements containing 'LMS Login' text
    const buttons = document.querySelectorAll('a');
    buttons.forEach(btn => {
        if (btn.textContent.includes('LMS Login')) {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                lmsModal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        }
    });

    if (lmsCloseBtn) {
        lmsCloseBtn.addEventListener('click', () => {
            lmsModal.classList.add('hidden');
            document.body.style.overflow = 'auto';
            // reset states
            document.getElementById('lms-login-state').classList.remove('hidden');
            document.getElementById('lms-success-state').classList.add('hidden');
            document.getElementById('lms-loading-state').classList.add('hidden');
            lmsForm.reset();
        });
    }

    if (lmsForm) {
        lmsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            document.getElementById('lms-login-state').classList.add('hidden');
            document.getElementById('lms-loading-state').classList.remove('hidden');

            // Simulate backend authentication
            setTimeout(() => {
                document.getElementById('lms-loading-state').classList.add('hidden');
                document.getElementById('lms-success-state').classList.remove('hidden');

                // Simulate saving token
                localStorage.setItem('albaseer_lms_auth', 'true');

                setTimeout(() => {
                    // Reset and close (In a real app, redirection happens here)
                    lmsModal.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                    document.getElementById('lms-login-state').classList.remove('hidden');
                    document.getElementById('lms-success-state').classList.add('hidden');
                    lmsForm.reset();
                    alert("Dashboard access granted. (Simulation complete)");
                }, 1500);

            }, 1000);
        });
    }

    // 4. Scroll Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once animated if you only want it once
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => scrollObserver.observe(el));

    // 5. Home Page Daily Deen Preview Logic
    const homePrayerGrid = document.getElementById('home-prayer-times-grid');
    if (homePrayerGrid) {
        // Fetch current date displays
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('home-date-display').innerText = new Date().toLocaleDateString('en-US', dateOptions);

        function requestHomeLocation() {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(fetchHomePrayerTimes, showHomeError);
            } else {
                showHomeError({ message: "Geolocation is not supported by this browser." });
            }
        }

        async function fetchHomePrayerTimes(position) {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {
                const response = await fetch(`https://api.aladhan.com/v1/timings/${Math.floor(Date.now() / 1000)}?latitude=${lat}&longitude=${lon}&method=2`);
                const data = await response.json();

                if (data.code === 200) {
                    const timings = data.data.timings;
                    const formatTime = (timeStr) => {
                        let [h, m] = timeStr.split(':');
                        let isPM = parseInt(h) >= 12;
                        let hours = (parseInt(h) % 12) || 12;
                        return `${hours}:${m} ${isPM ? 'PM' : 'AM'}`;
                    }

                    document.getElementById('home-time-fajr').innerText = formatTime(timings.Fajr);
                    document.getElementById('home-time-dhuhr').innerText = formatTime(timings.Dhuhr);
                    document.getElementById('home-time-asr').innerText = formatTime(timings.Asr);
                    document.getElementById('home-time-maghrib').innerText = formatTime(timings.Maghrib);
                    document.getElementById('home-time-isha').innerText = formatTime(timings.Isha);

                    // Update Hijri Date
                    const hijri = data.data.date.hijri;
                    document.getElementById('home-hijri-display').innerText = `${hijri.day} ${hijri.month.en} ${hijri.year} AH`;

                    // Simple Qibla Calculation
                    const qiblaRes = await fetch(`https://api.aladhan.com/v1/qibla/${lat}/${lon}`);
                    const qiblaData = await qiblaRes.json();
                    if (qiblaData.code === 200) {
                        const deg = qiblaData.data.direction;
                        document.getElementById('home-qibla-degree').innerText = `${deg.toFixed(1)}° from North`;
                    }

                    document.getElementById('home-loading-spinner').classList.add('hidden');
                    homePrayerGrid.classList.remove('hidden');
                } else {
                    throw new Error("API returned failure code");
                }
            } catch (err) {
                showHomeError(err);
            }
        }

        function showHomeError(error) {
            document.getElementById('home-loading-spinner').classList.add('hidden');
            let errorMsg = document.getElementById('home-error-message');
            if (errorMsg) errorMsg.classList.remove('hidden');
            console.error("Error fetching location/prayer times:", error);
        }

        // Auto request on load for home page
        requestHomeLocation();
    }
});
