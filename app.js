// App State and Logic
const appState = {
    userRole: null,
    isPremium: false,
    unlockedContacts: [],
    currentUnlockTarget: null,
    freeContactsRemaining: 3,
    filterRegion: 'Nazionale',
    filterProvince: 'Tutte'
};

const italianGeography = {
    "Abruzzo": ["Chieti", "L'Aquila", "Pescara", "Teramo"],
    "Basilicata": ["Matera", "Potenza"],
    "Calabria": ["Catanzaro", "Cosenza", "Crotone", "Reggio Calabria", "Vibo Valentia"],
    "Campania": ["Avellino", "Benevento", "Caserta", "Napoli", "Salerno"],
    "Emilia-Romagna": ["Bologna", "Ferrara", "Forlì-Cesena", "Modena", "Parma", "Piacenza", "Ravenna", "Reggio Emilia", "Rimini"],
    "Friuli-Venezia Giulia": ["Gorizia", "Pordenone", "Trieste", "Udine"],
    "Lazio": ["Frosinone", "Latina", "Rieti", "Roma", "Viterbo"],
    "Liguria": ["Genova", "Imperia", "La Spezia", "Savona"],
    "Lombardia": ["Bergamo", "Brescia", "Como", "Cremona", "Lecco", "Lodi", "Mantova", "Milano", "Monza e Brianza", "Pavia", "Sondrio", "Varese"],
    "Marche": ["Ancona", "Ascoli Piceno", "Fermo", "Macerata", "Pesaro e Urbino"],
    "Molise": ["Campobasso", "Isernia"],
    "Piemonte": ["Alessandria", "Asti", "Biella", "Cuneo", "Novara", "Torino", "Verbano-Cusio-Ossola", "Vercelli"],
    "Puglia": ["Bari", "Barletta-Andria-Trani", "Brindisi", "Foggia", "Lecce", "Taranto"],
    "Sardegna": ["Cagliari", "Nuoro", "Oristano", "Sassari", "Sud Sardegna"],
    "Sicilia": ["Agrigento", "Caltanissetta", "Catania", "Enna", "Messina", "Palermo", "Ragusa", "Siracusa", "Trapani"],
    "Toscana": ["Arezzo", "Firenze", "Grosseto", "Livorno", "Lucca", "Massa-Carrara", "Pisa", "Pistoia", "Prato", "Siena"],
    "Trentino-Alto Adige": ["Bolzano", "Trento"],
    "Umbria": ["Perugia", "Terni"],
    "Valle d'Aosta": ["Aosta"],
    "Veneto": ["Belluno", "Padova", "Rovigo", "Treviso", "Venezia", "Verona", "Vicenza"]
};

// Mock Data
const mockJobs = [
    { id: 1, title: 'Rifacimento facciata esterna', company: 'EdilVerdi Srl', province: 'Milano', region: 'Lombardia', category: 'Muratore' },
    { id: 2, title: 'Impianto Elettrico Cantiere X', company: 'Costruzioni Generali', province: 'Roma', region: 'Lazio', category: 'Elettricista' },
    { id: 3, title: 'Posa piastrelle pavimento interno', company: 'Nova Casa', province: 'Torino', region: 'Piemonte', category: 'Piastrellista' },
    { id: 4, title: 'Ristrutturazione tetto termico', company: 'Bilder Snc', province: 'Napoli', region: 'Campania', category: 'Carpentiere' }
];

const mockProfessionals = [
    { id: 101, name: 'Mario Rossi', role: 'Idraulico', province: 'Milano', region: 'Lombardia', rating: '4.8', phone: '+39 349 123 4567' },
    { id: 102, name: 'EdilVerdi Srl', role: 'Impresa Edile', province: 'Roma', region: 'Lazio', rating: '4.9', phone: '+39 06 1234 5678' },
    { id: 103, name: 'Luigi Bianchi', role: 'Elettricista', province: 'Napoli', region: 'Campania', rating: '4.7', phone: '+39 333 987 6543' },
    { id: 104, name: 'TermoItal Srl', role: 'Impresa Edile', province: 'Torino', region: 'Piemonte', rating: '4.6', phone: '+39 011 987 654' }
];

const app = {
    init() {
        console.log("EdilMarket App Initialized");
        this.populateRegionDropdown();
    },

    populateRegionDropdown() {
        const regionSelect = document.getElementById('region-filter');
        // Reset safely without overwriting the static 'Nazionale' option
        const regions = Object.keys(italianGeography);
        regions.forEach(region => {
            const opt = document.createElement('option');
            opt.value = region;
            opt.innerText = region;
            opt.style.color = "black";
            regionSelect.appendChild(opt);
        });
    },

    updateProvincesDropdown() {
        const provSelect = document.getElementById('province-filter');
        provSelect.innerHTML = '<option value="Tutte" style="color: black;">Tutte le Province</option>';
        
        if (appState.filterRegion !== 'Nazionale') {
            const provinces = italianGeography[appState.filterRegion];
            provinces.forEach(prov => {
                const opt = document.createElement('option');
                opt.value = prov;
                opt.innerText = prov;
                opt.style.color = "black";
                provSelect.appendChild(opt);
            });
        }
    },

    setFilterRegion(val) {
        appState.filterRegion = val;
        appState.filterProvince = 'Tutte'; // Reset province when region changes
        this.updateProvincesDropdown();
        this.renderFeed();
    },

    setFilterProvince(val) {
        appState.filterProvince = val;
        this.renderFeed();
    },

    // AUTH
    login(role) {
        appState.userRole = role;
        
        document.getElementById('view-auth').classList.add('hidden');
        document.getElementById('view-auth').classList.remove('active');
        
        this.setupAppForRole();

        document.getElementById('main-app').classList.remove('hidden');
        
        if (role === 'impresa' || role === 'artigiano') {
            appState.isPremium = true; 
            setTimeout(() => {
                alert("🎉 CONGRATULAZIONI! \n\nFacendo parte dei primi iscritti hai appena sbloccato 1 ANNO di abbonamento PRO gratuito! Tutti i contatti sono sbloccati.");
                // Update UI to hide premium constraints since they get it for free
                document.getElementById('premium-badge-icon').classList.remove('hidden');
                document.getElementById('premium-card').classList.add('hidden'); 
                document.getElementById('top-ad-banner').classList.add('hidden'); 
                this.renderFeed();
            }, 500);
        } else {
            this.showToast(`Accesso effettuato come ${role.charAt(0).toUpperCase() + role.slice(1)}`);
        }
        
        this.switchTab('home');
    },

    logout() {
        appState.userRole = null;
        document.getElementById('main-app').classList.add('hidden');
        
        const authView = document.getElementById('view-auth');
        authView.classList.remove('hidden');
        authView.classList.add('active');
    },

    setupAppForRole() {
        const titleEl = document.getElementById('home-title');
        const subEl = document.getElementById('home-subtitle');
        const roleLabel = document.getElementById('profile-role');
        const tabsBtnLabel = document.getElementById('nav-btn-jobs').querySelector('span');

        if (appState.userRole === 'impresa') {
            roleLabel.innerText = 'Impresa Edile';
            tabsBtnLabel.innerText = 'I Miei Annunci';
            titleEl.innerText = 'Bacheca Professionisti';
            subEl.innerText = 'Trova staff per i tuoi cantieri';
        } else if (appState.userRole === 'artigiano') {
            roleLabel.innerText = 'Artigiano';
            tabsBtnLabel.innerText = 'Candidature';
            titleEl.innerText = 'Bacheca Lavori';
            subEl.innerText = 'Trova il cantiere giusto per te';
        } else if (appState.userRole === 'privato') {
            roleLabel.innerText = 'Privato';
            tabsBtnLabel.innerText = 'Preventivi';
            titleEl.innerText = 'Cerca Professionisti';
            subEl.innerText = 'Per piccoli lavori o grandi ristrutturazioni';
            
            document.getElementById('premium-card').classList.add('hidden');
        }

        this.renderFeed();
    },

    switchTab(tabId) {
        document.querySelectorAll('.tab-view').forEach(tab => {
            tab.classList.add('hidden');
            tab.classList.remove('active');
        });

        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
        });

        const activeTab = document.getElementById(`tab-${tabId}`);
        if(activeTab) {
            activeTab.classList.remove('hidden');
            activeTab.classList.add('active');
        }

        const targetNavId = tabId === 'jobs' ? 'nav-btn-jobs' : `nav-btn-${tabId}`;
        const activeNav = document.getElementById(targetNavId);
        if(activeNav) activeNav.classList.add('active');
    },

    renderFeed() {
        const feedContainer = document.getElementById('jobs-feed');
        feedContainer.innerHTML = ''; 

        if (appState.userRole === 'artigiano') {
            this.renderJobs(feedContainer);
        } else {
            this.renderProfessionals(feedContainer);
        }
    },

    renderJobs(container) {
        let visibleJobs = mockJobs.filter(job => {
            let matchesRegion = (appState.filterRegion === 'Nazionale' || job.region === appState.filterRegion);
            let matchesProvince = (appState.filterProvince === 'Tutte' || job.province === appState.filterProvince);
            return matchesRegion && matchesProvince;
        });

        if(visibleJobs.length === 0) {
            container.innerHTML = '<p class="text-muted" style="text-align:center; padding: 2rem;">Nessuna opportunità fittizia trovata per questa area.</p>';
            return;
        }

        visibleJobs.forEach((job, index) => {
            const card = document.createElement('div');
            card.className = 'job-card';
            card.style.animationDelay = `${index * 0.1}s`;

            let actionHtml = '';
            if(appState.isPremium) {
                actionHtml = `<button class="btn-app btn-gold" onclick="alert('Contatto sbloccato!')"><i class="fa-solid fa-phone"></i> Chiama Subito</button>`;
            } else {
                if (appState.freeContactsRemaining > 0) {
                    actionHtml = `<button class="btn-app btn-outline-gold" onclick="app.useFreeContact()"><i class="fa-solid fa-paper-plane"></i> Candidati (1 credito)</button>`;
                } else {
                    actionHtml = `
                    <div class="contact-locked">
                        <i class="fa-solid fa-lock"></i> Crediti esauriti
                        <button class="btn-app btn-gold mt-3" style="padding: 10px; font-size: 0.9rem;" onclick="app.showPremiumModal()">Passa a Pro</button>
                    </div>`;
                }
            }

            card.innerHTML = `
                <div class="job-header">
                    <div class="job-badge">${job.category}</div>
                </div>
                <h3 class="job-title">${job.title}</h3>
                <div class="job-location"><i class="fa-solid fa-location-dot"></i> ${job.province} (${job.region}) | ${job.company}</div>
                <div class="job-actions">${actionHtml}</div>
            `;
            container.appendChild(card);
        });
    },

    renderProfessionals(container) {
        let visibleProfs = mockProfessionals.filter(prof => {
            let matchesRegion = (appState.filterRegion === 'Nazionale' || prof.region === appState.filterRegion);
            let matchesProvince = (appState.filterProvince === 'Tutte' || prof.province === appState.filterProvince);
            return matchesRegion && matchesProvince;
        });

        if(visibleProfs.length === 0) {
            container.innerHTML = '<p class="text-muted" style="text-align:center; padding: 2rem;">Nessun professionista fittizio trovato in questa area.</p>';
            return;
        }

        visibleProfs.forEach((prof, index) => {
            const card = document.createElement('div');
            card.className = 'job-card prof-card';
            card.style.animationDelay = `${index * 0.1}s`;

            let phoneDisplay = prof.phone;
            let actionHtml = '';

            if (appState.userRole === 'privato') {
                if (appState.unlockedContacts.includes(prof.id)) {
                    actionHtml = `<a href="tel:${prof.phone.replace(/\\s/g, '')}" class="btn-app btn-gold"><i class="fa-solid fa-phone"></i> Chiama: ${phoneDisplay}</a>`;
                } else {
                    phoneDisplay = prof.phone.substring(0, 7) + ' *** ****';
                    actionHtml = `
                    <div class="masked-contact" onclick="app.showUnlockModal(${prof.id}, '${prof.name}')">
                        <i class="fa-solid fa-phone-slash"></i> ${phoneDisplay}
                        <button class="btn-app btn-outline-gold mt-2 py-2" style="font-size: 0.85rem;"><i class="fa-solid fa-unlock"></i> Sblocca Contatto (0.99€)</button>
                    </div>`;
                }
            } else {
                if(appState.isPremium) {
                    actionHtml = `<button class="btn-app btn-gold"><i class="fa-solid fa-phone"></i> Contatta</button>`;
                } else {
                    actionHtml = `<button class="btn-app btn-outline-gold" onclick="app.showPremiumModal()"><i class="fa-solid fa-crown"></i> Profilo PRO</button>`;
                }
            }

            card.innerHTML = `
                <div class="job-header">
                    <div class="job-badge"><i class="fa-solid fa-star"></i> ${prof.rating}</div>
                </div>
                <h3 class="job-title">${prof.name} <span style="font-size: 0.8rem; font-weight: normal; color: var(--text-muted);">(${prof.role})</span></h3>
                <div class="job-location"><i class="fa-solid fa-location-dot"></i> ${prof.province} (${prof.region})</div>
                <div class="job-actions">${actionHtml}</div>
            `;
            container.appendChild(card);
        });
    },

    useFreeContact() {
        appState.freeContactsRemaining -= 1;
        this.showToast('Candidatura inviata! Hai consumato 1 credito.');
        this.renderFeed(); 
    },

    showPremiumModal() {
        document.getElementById('premium-modal').classList.remove('hidden');
    },

    closePremiumModal() {
        document.getElementById('premium-modal').classList.add('hidden');
    },

    activatePremium() {
        appState.isPremium = true;
        this.closePremiumModal();
        
        document.getElementById('premium-badge-icon').classList.remove('hidden');
        document.getElementById('premium-card').classList.add('hidden'); 
        document.getElementById('top-ad-banner').classList.add('hidden'); 
        
        this.showToast('Benvenuto in EdilMarket PRO!');
        this.renderFeed();
    },

    showUnlockModal(profId, profName) {
        appState.currentUnlockTarget = profId;
        document.getElementById('unlock-target-name').innerText = profName;
        document.getElementById('privato-unlock-modal').classList.remove('hidden');
    },

    closeUnlockModal() {
        appState.currentUnlockTarget = null;
        document.getElementById('privato-unlock-modal').classList.add('hidden');
    },

    activateSingleUnlock() {
        if(appState.currentUnlockTarget) {
            appState.unlockedContacts.push(appState.currentUnlockTarget);
            this.closeUnlockModal();
            this.showToast('Contatto sbloccato!');
            this.renderFeed(); 
        }
    },

    showToast(message) {
        const toast = document.getElementById('toast');
        toast.innerText = message;
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 3000);
    }
};

window.onload = () => app.init();
