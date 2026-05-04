document.addEventListener("DOMContentLoaded", function() {
    console.log("Bloodborne JS učitan!");

    // --- 1. INSIGHT/PROGRESS BAR ---
    const insightBar = document.createElement('div');
    insightBar.id = 'insight-bar';
    document.body.appendChild(insightBar);

    // --- 2. BACK TO TOP BUTTON ---
    const backToTop = document.createElement('button');
    backToTop.innerHTML = "UP";
    backToTop.id = "backToTop";
    document.body.appendChild(backToTop);

    // --- 3. SCROLL EVENTS (Zajednički za progres, dugme i reveal) ---
    window.addEventListener('scroll', () => {
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        
        insightBar.style.width = scrolled + "%";
        
        if (winScroll > 500) {
            backToTop.style.display = "block";
        } else {
            backToTop.style.display = "none";
        }

        revealElements();
        handleFrenzy();
    });

    backToTop.onclick = () => window.scrollTo({top: 0, behavior: 'smooth'});

    // --- 4. REVEAL EFFECT ---
    const elementsToReveal = document.querySelectorAll('.lore-block, .intro-block, article, .boss-card, figure, .gameplay-section, .about-mission, .about-vision');
    
    function revealElements() {
        elementsToReveal.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 100) {
                el.classList.add("active");
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    }
    elementsToReveal.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s ease-out';
    });

    // --- 5. BLOOD CLICK EFFECT (Kombinovano) ---
    document.addEventListener('click', function(e) {
        if(e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('.main-nav')) return;

        for(let i=0; i<10; i++) { 
            const drip = document.createElement('div');
            drip.className = 'blood-drop';
            drip.style.left = e.pageX + 'px';
            drip.style.top = e.pageY + 'px';
            const size = Math.random() * 8 + 4 + 'px';
            drip.style.width = size;
            drip.style.height = size;
            
            const moveX = (Math.random() - 0.5) * 200; 
            const moveY = (Math.random() - 0.5) * 200 + 50; 

            drip.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${moveX}px, ${moveY}px) scale(0)`, opacity: 0 }
            ], { 
                duration: 1000,
                easing: 'ease-out',
                fill: 'forwards' 
            });

            document.body.appendChild(drip);
            setTimeout(() => drip.remove(), 1000);
        }
    });

    // --- 6. BOSS SEARCH LOGIKA (FIXED) ---
    const bossSearch = document.getElementById('boss-search');
    if (bossSearch) {
        console.log("Search bar spreman!");
        bossSearch.addEventListener('input', function() {
            const query = this.value.toLowerCase().trim();
            
            // Filtriranje galerije
            document.querySelectorAll('.boss-gallery a').forEach(link => {
                const name = link.querySelector('span') ? link.querySelector('span').innerText.toLowerCase() : "";
                link.style.display = name.includes(query) ? 'inline-block' : 'none';
            });

            // Filtriranje kartica
            document.querySelectorAll('.boss-card').forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                card.style.display = title.includes(query) ? 'block' : 'none';
            });
        });
    }

    // --- 7. FRENZY ALERT ---
    const frenzySection = document.getElementById('frenzy');
    let frenzyInterval;
    function handleFrenzy() {
        if (!frenzySection) return;
        const rect = frenzySection.getBoundingClientRect();
        if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
            if (!frenzyInterval) {
                frenzyInterval = setInterval(() => {
                    document.body.style.backgroundColor = (document.body.style.backgroundColor === 'rgb(30, 0, 0)') ? '' : 'rgb(30, 0, 0)';
                }, 800);
            }
        } else {
            clearInterval(frenzyInterval);
            frenzyInterval = null;
            document.body.style.backgroundColor = '';
        }
    }

    // --- 8. TYPEWRITER ---
    const introTitle = document.querySelector('.about-intro h2');
    if (introTitle) {
        const text = introTitle.innerText;
        introTitle.innerText = '';
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                introTitle.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        typeWriter();
    }
	
	// --- 9. LIGHTBOX KONTROLA (Zatvaranje na ESC i klik sa strane) ---
    document.addEventListener('keydown', function(e) {
        if (e.key === "Escape" && window.location.hash.includes('img')) {
            window.location.hash = '#';
        }
    });

    const lightboxes = document.querySelectorAll('.lightbox');
    lightboxes.forEach(lbox => {
        lbox.addEventListener('click', function(e) {
            if (e.target.tagName !== 'IMG') {
                window.location.hash = '#';
            }
        });
    });

    // --- 10. IMAGE HOVER GLOW  ---
    const galleryImages = document.querySelectorAll('.gallery-grid img');
    galleryImages.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.filter = "sepia(0.4) brightness(1.1) contrast(1.1)";
            img.style.boxShadow = "0 0 20px rgba(182, 58, 58, 0.6)";
            img.style.transition = "all 0.3s ease";
        });
        
        img.addEventListener('mouseleave', () => {
            img.style.filter = "none";
            img.style.boxShadow = "none";
        });
    });

    // --- 11. FASHION ZOOM ---
    const fashionImages = document.querySelectorAll('.set-layout img');
    fashionImages.forEach(img => {
        img.style.cursor = 'zoom-in';
        img.addEventListener('click', function() {
            if (this.classList.contains('img-zoom')) {
                this.classList.remove('img-zoom');
                this.style.transform = 'scale(1)';
                this.style.zIndex = '1';
            } else {
                fashionImages.forEach(i => {
                    i.classList.remove('img-zoom');
                    i.style.transform = 'scale(1)';
                });
                this.classList.add('img-zoom');
                this.style.transform = 'scale(1.2)';
                this.style.zIndex = '1000';
                this.style.position = 'relative';
            }
        });
    });
	
	// --- 12. FASHION & TOC SMOOTH SCROLL  ---
    document.querySelectorAll('.toc a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerOffset = 90;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                targetSection.style.transition = 'background-color 0.5s ease';
                targetSection.style.backgroundColor = 'rgba(138, 3, 3, 0.2)'; 
                
                setTimeout(() => {
                    targetSection.style.backgroundColor = ''; 
                }, 2000);
            }
        });
    });

    // --- 13. EASTER EGG: GRANT US EYES ---
    const teamImg = document.querySelector('.team-img');
    let clickCount = 0;
    if (teamImg) {
        teamImg.addEventListener('click', () => {
            clickCount++;
            if (clickCount === 3) {
                document.body.style.transition = "filter 0.2s";
                document.body.style.filter = "invert(1) hue-rotate(180deg)";
                
                setTimeout(() => {
                    document.body.style.filter = "none";
                    alert("Insight Gained: The nightmare churns and consumes...");
                }, 600);
                clickCount = 0;
            }
        });
    }
	
	// --- 14. HUNTER'S CHECKLIST  ---
function loadBossProgress() {
    const defeatedBosses = JSON.parse(localStorage.getItem('defeatedBosses')) || [];
    defeatedBosses.forEach(id => {
        const card = document.getElementById(id);
        if (card) {
            card.classList.add('boss-defeated');
            addSlaughteredOverlay(card);
            
            const galleryLink = document.querySelector(`.boss-gallery a[href="#${id}"]`);
            if (galleryLink) galleryLink.classList.add('gallery-defeated');
        }
    });
}

const bossCards = document.querySelectorAll('.boss-card');
bossCards.forEach(card => {
    if (!card.querySelector('.hunt-btn')) {
        const btn = document.createElement('button');
        btn.innerText = card.classList.contains('boss-defeated') ? "Revive Boss" : "Mark as Hunted";
        btn.className = "hunt-btn";
        card.appendChild(btn);

        btn.addEventListener('click', function() {
            card.classList.toggle('boss-defeated');
            const bossId = card.id;
            const galleryLink = document.querySelector(`.boss-gallery a[href="#${bossId}"]`);
            
            let defeatedBosses = JSON.parse(localStorage.getItem('defeatedBosses')) || [];

            if (card.classList.contains('boss-defeated')) {
                defeatedBosses.push(bossId);
                addSlaughteredOverlay(card);
                if (galleryLink) galleryLink.classList.add('gallery-defeated');
                this.innerText = "Revive Boss";
            } else {
                defeatedBosses = defeatedBosses.filter(id => id !== bossId);
                const overlay = card.querySelector('.slaughtered-text');
                if (overlay) overlay.remove();
                if (galleryLink) galleryLink.classList.remove('gallery-defeated');
                this.innerText = "Mark as Hunted";
            }
            localStorage.setItem('defeatedBosses', JSON.stringify(defeatedBosses));
        });
    }
});

function addSlaughteredOverlay(card) {
    if (!card.querySelector('.slaughtered-text')) {
        const overlay = document.createElement('div');
        overlay.className = 'slaughtered-text';
        overlay.innerText = 'PREY SLAUGHTERED';
        card.appendChild(overlay);
    }
}

loadBossProgress();

    revealElements();
});

document.addEventListener('DOMContentLoaded', () => {
    
    const authOverlay = document.getElementById('auth-overlay');
    const loginBox = document.getElementById('login-box');
    const registerBox = document.getElementById('register-box');
    const statusBox = document.getElementById('hunter-status');
    const displayName = document.getElementById('active-user-name');

    // --- 1. PROVJERA SESIJE  ---
    const session = JSON.parse(localStorage.getItem('active_session'));
    if (session) {
        authOverlay.style.display = 'none';
        showStatus(session.username);
    }

    // --- 2. SWITCH LOGIN/REGISTER ---
    document.getElementById('to-register').onclick = () => { loginBox.classList.remove('active'); registerBox.classList.add('active'); };
    document.getElementById('to-login').onclick = () => { registerBox.classList.remove('active'); loginBox.classList.add('active'); };

    // --- 3. REGISTRACIJA  ---
    document.getElementById('btn-register').onclick = () => {
        const u = document.getElementById('reg-user').value.trim();
        const p = document.getElementById('reg-pass').value.trim();

        if (u.length < 3) return alert("Name too short!");

        let hunters = JSON.parse(localStorage.getItem('hunters_db')) || [];

        if (hunters.find(h => h.username === u)) return alert("Hunter name already taken!");

        hunters.push({ username: u, password: p, echoes: 0 });
        localStorage.setItem('hunters_db', JSON.stringify(hunters));
        
        alert("Contract Signed. Now Awaken.");
        document.getElementById('to-login').click();
    };

    // --- 4. LOGIN ---
    document.getElementById('btn-login').onclick = () => {
        const u = document.getElementById('login-user').value.trim();
        const p = document.getElementById('login-pass').value.trim();

        let hunters = JSON.parse(localStorage.getItem('hunters_db')) || [];
        const user = hunters.find(h => h.username === u && h.password === p);

        if (user) {
            
            localStorage.setItem('active_session', JSON.stringify({ username: u }));
            
            
            authOverlay.style.opacity = '0';
            setTimeout(() => {
                authOverlay.style.display = 'none';
                showStatus(u);
            }, 1500);
        } else {
            alert("The Dream rejects you. Check name/password.");
        }
    };

    // --- 5. LOGOUT ---
    document.getElementById('btn-logout').onclick = () => {
        localStorage.removeItem('active_session');
        location.reload();
    };

    function showStatus(name) {
        statusBox.style.display = 'block';
        displayName.innerText = name;
    }
});

function checkSessionEverywhere() {
    const session = JSON.parse(localStorage.getItem('active_session'));
    const statusBox = document.getElementById('hunter-status');
    const displayName = document.getElementById('active-user-name');

    if (session) {
        if (statusBox) statusBox.style.display = 'block';
        if (displayName) displayName.innerText = session.username;
    } else {
        if (statusBox) statusBox.style.display = 'none';
        
        
    }
}

document.addEventListener('click', function(e) {
    if (e.target && (e.target.id === 'btn-logout' || e.target.closest('#btn-logout'))) {
        localStorage.removeItem('active_session'); 
        window.location.href = 'index.html'; 
    }
});

document.addEventListener('DOMContentLoaded', checkSessionEverywhere);
