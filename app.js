// Main Application Logic
let currentUser = null;
let currentFilters = {};
let activeMapInstance = null;

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    currentUser = db.getCurrentUser();
    populateWindhoekSuburbDropdowns();
    registerServiceWorker();
    updateUIForUser();
    loadRecommendedProperties();
    if (currentUser) {
        updateNotificationCount();
    }
}

function registerServiceWorker() {
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
}

function populateWindhoekSuburbDropdowns() {
    const filterSuburb = document.getElementById('filterLocation');
    if (filterSuburb && typeof WINDHOEK_SUBURBS !== 'undefined') {
        filterSuburb.innerHTML = `<option value="">All Windhoek</option>` +
            WINDHOEK_SUBURBS.map(sub => `<option value="${sub}">${sub}</option>`).join('');
    }
}

function updateMobileNavActive(pageName) {
    document.querySelectorAll('.mobile-nav-btn').forEach(btn => btn.classList.remove('active'));
    const map = {
        home: 'mNavHome',
        properties: 'mNavExplore',
        profile: 'mNavProfile'
    };
    const target = document.getElementById(map[pageName]);
    if (target) target.classList.add('active');
}

function openSavedSection() {
    if (!currentUser) {
        showAuthModal('login');
        return;
    }
    showPage('profile');
    setTimeout(() => {
        document.getElementById('savedSectionAnchor')?.scrollIntoView({ behavior: 'smooth' });
    }, 150);
}

// Page Navigation
function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
        updateMobileNavActive(pageName);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (pageName === 'properties') loadAllProperties();
        if (pageName === 'profile') loadDashboard();
    }
}

// Update Navbar Actions
function updateUIForUser() {
    const navActions = document.querySelector('.nav-actions');
    if (currentUser) {
        navActions.innerHTML = `
            <button class="btn-icon" title="Notifications" onclick="toggleNotifications()">
                <i class="fas fa-bell"></i>
                <span class="notification-badge" id="notificationCount">0</span>
            </button>
            <button class="btn-secondary" onclick="showPage('profile')">
                <i class="fas fa-user-circle"></i> ${currentUser.firstName} (${currentUser.role})
            </button>
            <button class="btn-danger" onclick="logout()">Logout</button>
        `;
        updateNotificationCount();
    } else {
        navActions.innerHTML = `
            <button class="btn-secondary" onclick="showAuthModal('login')">Login</button>
            <button class="btn-primary" onclick="showAuthModal('register')">Sign Up</button>
        `;
    }
}

// Authentication Modal
function showAuthModal(type) {
    const modal = document.getElementById('authModal');
    const content = document.getElementById('authModalContent');

    if (type === 'login') {
        content.innerHTML = `
            <h2>Login to KUSHAMBA</h2>
            <form onsubmit="handleLogin(event)">
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" required placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" required placeholder="Enter your password">
                </div>
                <button type="submit" class="btn-primary btn-block">Login</button>
                <p class="text-center mt-20" style="color: var(--text-muted); font-size: 14px;">
                    Don't have an account?
                    <a href="#" onclick="showAuthModal('register')" style="color: var(--primary-color);">Sign Up</a>
                </p>
            </form>
            <div class="panel-box mt-20" style="font-size: 13px; color: var(--text-muted);">
                <strong style="color: #38BDF8;">Demo Accounts (One-Click Fill):</strong><br>
                • <a href="#" style="color: var(--white);" onclick="quickFillLogin('admin@kushamba.com','admin123')">Admin: admin@kushamba.com / admin123</a><br>
                • <a href="#" style="color: var(--white);" onclick="quickFillLogin('agent1@kushamba.com','agent123')">Agent: agent1@kushamba.com / agent123</a><br>
                • <a href="#" style="color: var(--white);" onclick="quickFillLogin('seeker@kushamba.com','seeker123')">Seeker: seeker@kushamba.com / seeker123</a>
            </div>
        `;
    } else {
        content.innerHTML = `
            <h2>Create Your Account</h2>
            <form onsubmit="handleRegister(event)" id="registerForm">
                <div class="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" required>
                </div>
                <div class="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" required>
                </div>
                <div class="form-group">
                    <label>Phone (WhatsApp)</label>
                    <input type="tel" name="phone" required placeholder="+26481...">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" name="password" required>
                </div>
                <div class="form-group">
                    <label>I am a:</label>
                    <select name="role" required onchange="toggleRegistrationFields(this.value)">
                        <option value="">-- Select Role --</option>
                        <option value="seeker">Property Seeker (Tenant / Buyer)</option>
                        <option value="landlord">Landlord</option>
                        <option value="agent">Real Estate Agent</option>
                    </select>
                </div>

                <div class="form-group" id="idUploadSection" style="display: none;">
                    <label><i class="fas fa-id-card"></i> Namibian ID or Passport (Required) *</label>
                    <input type="file" name="idDocument" accept=".pdf,.jpg,.jpeg,.png" required>
                </div>

                <div id="agentFields" style="display: none;">
                    <div class="form-group">
                        <label><i class="fas fa-certificate"></i> NEAB Registration Number</label>
                        <input type="text" name="neabNumber" placeholder="NEAB-XXXXX">
                    </div>
                    <div class="form-group">
                        <label><i class="fas fa-briefcase"></i> Agency / Company Name</label>
                        <input type="text" name="companyName" placeholder="Your Agency Name">
                    </div>
                </div>

                <div class="form-group">
                    <label style="display: flex; align-items: center; gap: 10px; font-weight: 400;">
                        <input type="checkbox" name="termsAccepted" required style="width: auto;">
                        <span>I agree to the KUSHAMBA Anti-Scam & Privacy Policy</span>
                    </label>
                </div>

                <button type="submit" class="btn-primary btn-block">Create Account</button>
                <p class="text-center mt-20" style="color: var(--text-muted); font-size: 14px;">
                    Already have an account?
                    <a href="#" onclick="showAuthModal('login')" style="color: var(--primary-color);">Login</a>
                </p>
            </form>
        `;
    }

    modal.classList.add('show');
}

function quickFillLogin(email, password) {
    const form = document.querySelector('#authModalContent form');
    if (form) {
        form.email.value = email;
        form.password.value = password;
    }
}

function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const user = db.authenticate(form.email.value, form.password.value);
    if (user) {
        currentUser = user;
        closeModal('authModal');
        updateUIForUser();
        showToast('Welcome back, ' + user.firstName + '!', 'success');
        showPage('profile');
    } else {
        showToast('Invalid email or password', 'error');
    }
}

function toggleRegistrationFields(role) {
    const idUploadSection = document.getElementById('idUploadSection');
    const agentFields = document.getElementById('agentFields');
    const form = document.getElementById('registerForm');
    if (role) {
        idUploadSection.style.display = 'block';
        form.idDocument.required = true;
    } else {
        idUploadSection.style.display = 'none';
    }
    agentFields.style.display = role === 'agent' ? 'block' : 'none';
}

function handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    if (!form.idDocument.files || form.idDocument.files.length === 0) {
        showToast('Please upload your ID document', 'error');
        return;
    }

    const idDocFile = form.idDocument.files[0];
    const userData = {
        firstName: form.firstName.value,
        lastName: form.lastName.value,
        email: form.email.value,
        phone: form.phone.value,
        password: form.password.value,
        role: form.role.value,
        idDocument: `uploads/id_${Date.now()}_${idDocFile.name}`,
        idDocumentName: idDocFile.name
    };

    if (form.role.value === 'agent') {
        userData.neabNumber = form.neabNumber.value || '';
        userData.companyName = form.companyName.value || '';
    }

    const result = db.register(userData);
    if (result.error) {
        showToast(result.error, 'error');
    } else {
        closeModal('authModal');
        showToast('Account created! Admin will verify your ID shortly.', 'success');
    }
}

function logout() {
    db.logout();
    currentUser = null;
    updateUIForUser();
    showPage('home');
    showToast('Logged out successfully', 'success');
}

// Property Cards & Listings
function loadRecommendedProperties() {
    const container = document.getElementById('recommendedProperties');
    const properties = db.searchProperties({}).slice(0, 6);
    container.innerHTML = properties.length
        ? properties.map(p => createPropertyCard(p)).join('')
        : '<p style="color: var(--text-muted);">No verified properties available right now.</p>';
}

function loadAllProperties() {
    const container = document.getElementById('propertiesList');
    const properties = db.searchProperties(currentFilters);
    container.innerHTML = properties.length
        ? properties.map(p => createPropertyCard(p)).join('')
        : '<p style="color: var(--text-muted);">No properties match your selected filters.</p>';
}

function createPropertyCard(property) {
    const isFavorited = currentUser
        ? db.getUserFavorites(currentUser.id).some(f => f.propertyId === property.id)
        : false;

    return `
        <div class="property-card" onclick="showPropertyDetail('${property.id}')">
            <div class="property-image">
                <img src="${property.images[0]}" alt="${property.title}">
                <div class="verified-badge">
                    <i class="fas fa-check-circle"></i> Verified
                </div>
                <div class="listing-tag">${property.listingType === 'sale' ? 'For Sale' : 'For Rent'}</div>
                ${property.videoUrl ? `<div class="video-badge"><i class="fas fa-video"></i> Video Tour</div>` : ''}
                <button class="favorite-btn ${isFavorited ? 'active' : ''}"
                        onclick="event.stopPropagation(); toggleFavorite('${property.id}')">
                    <i class="fas fa-heart"></i>
                </button>
            </div>
            <div class="property-info">
                <div class="property-price">
                    N$ ${property.price.toLocaleString()}
                    <span>${property.listingType === 'rent' ? '/ month' : ''}</span>
                </div>
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt"></i>
                    ${property.street}, ${property.suburb}, Windhoek
                </div>
                <div class="property-features">
                    <div class="feature-item"><i class="fas fa-bed"></i> ${property.bedrooms} Bed</div>
                    <div class="feature-item"><i class="fas fa-bath"></i> ${property.bathrooms} Bath</div>
                    <div class="feature-item"><i class="fas fa-car"></i> ${property.parking} Parking</div>
                </div>
            </div>
        </div>
    `;
}

// Helper to render uploaded video or YouTube embed
function renderVideoSection(videoUrl) {
    if (!videoUrl) return '';
    const ytMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
    if (ytMatch) {
        return `
            <div class="panel-box video-walkthrough-box">
                <h3><i class="fas fa-video"></i> Virtual Video Walkthrough</h3>
                <iframe class="video-player" style="height: 380px;" src="https://www.youtube.com/embed/${ytMatch[1]}" frameborder="0" allowfullscreen></iframe>
            </div>
        `;
    }
    return `
        <div class="panel-box video-walkthrough-box">
            <h3><i class="fas fa-video"></i> Virtual Video Walkthrough</h3>
            <video class="video-player" controls playsinline preload="metadata">
                <source src="${videoUrl}">
                Your browser does not support video playback.
            </video>
        </div>
    `;
}

// Property Detail Page with Video Walkthrough, Map, Cost Breakdown, Chat & Calculator
function showPropertyDetail(propertyId) {
    const property = db.findById('properties', propertyId);
    if (!property) return;

    const content = document.getElementById('propertyDetailContent');
    const isFavorited = currentUser
        ? db.getUserFavorites(currentUser.id).some(f => f.propertyId === property.id)
        : false;

    const hasConfirmedAccess = currentUser && (
        currentUser.role === 'admin' ||
        currentUser.id === property.agentId ||
        db.findBy('viewings', { propertyId: property.id, userId: currentUser.id }).some(v => v.status === 'confirmed') ||
        db.findBy('applications', { propertyId: property.id, userId: currentUser.id }).length > 0
    );

    const totalMoveIn = property.listingType === 'rent'
        ? property.price + (property.deposit || 0) + (property.adminFee || 0)
        : (property.deposit || Math.round(property.price * 0.1));

    const propertyMessages = db.findBy('messages', { propertyId: property.id });

    content.innerHTML = `
        <div class="property-detail">
            <div class="property-gallery">
                <img src="${property.images[0]}" alt="${property.title}" class="main-image">
                <div class="thumbnail-grid">
                    ${property.images.slice(1, 3).map(img =>
                        `<img src="${img}" alt="${property.title}" class="thumbnail">`
                    ).join('')}
                </div>
            </div>

            <div class="property-detail-content">
                <div class="property-header">
                    <div>
                        <span class="badge-pill badge-approved" style="margin-bottom: 10px;">
                            <i class="fas fa-shield-alt"></i> Admin Verified Listing
                        </span>
                        <h1 style="font-size: 30px; margin-bottom: 8px;">${property.title}</h1>
                        <div class="property-location" style="font-size: 16px;">
                            <i class="fas fa-map-marker-alt"></i>
                            ${property.street}, ${property.suburb}, Windhoek
                            ${hasConfirmedAccess
                                ? `<span style="color: var(--success-color); margin-left: 8px;">(${property.unitNumber || 'Exact Pin Unlocked'})</span>`
                                : `<span style="color: var(--text-muted); margin-left: 8px;">(Exact unit pin unlocks after viewing confirmation)</span>`
                            }
                        </div>
                        ${property.nearbyHubs ? `<p style="color: #38BDF8; font-size: 13.5px;"><i class="fas fa-route"></i> ${property.nearbyHubs}</p>` : ''}
                    </div>
                    <div style="text-align: right;">
                        <div class="property-detail-price">
                            N$ ${property.price.toLocaleString()}
                            <span style="font-size: 14px; color: var(--text-muted);">${property.listingType === 'rent' ? '/ month' : ''}</span>
                        </div>
                        <button class="favorite-btn ${isFavorited ? 'active' : ''}" style="position: static; margin-top: 8px;"
                                onclick="toggleFavorite('${property.id}')">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>

                <div class="detail-features">
                    <div class="detail-feature"><i class="fas fa-bed"></i><span>${property.bedrooms} Bedrooms</span></div>
                    <div class="detail-feature"><i class="fas fa-bath"></i><span>${property.bathrooms} Bathrooms</span></div>
                    <div class="detail-feature"><i class="fas fa-car"></i><span>${property.parking} Parking</span></div>
                    <div class="detail-feature"><i class="fas fa-ruler-combined"></i><span>${property.size}</span></div>
                </div>

                ${renderVideoSection(property.videoUrl)}

                <div class="description">
                    <h3>Description</h3>
                    <p style="color: var(--text-muted);">${property.description}</p>
                </div>

                <div class="detail-two-col">
                    <!-- Transparent Cost & Utility Breakdown -->
                    <div class="panel-box">
                        <h3><i class="fas fa-file-invoice-dollar"></i> Transparent Cost & Utility Breakdown</h3>
                        <ul class="feature-list">
                            ${property.listingType === 'rent' ? `
                                <li><i class="fas fa-check-circle"></i> Monthly Rent: <strong>N$ ${property.price.toLocaleString()}</strong></li>
                                <li><i class="fas fa-check-circle"></i> Refundable Deposit: <strong>N$ ${(property.deposit || 0).toLocaleString()}</strong></li>
                                <li><i class="fas fa-check-circle"></i> Upfront Admin/Viewing Fee: <strong>N$ ${(property.adminFee || 0).toLocaleString()}</strong></li>
                                <li><i class="fas fa-coins"></i> Total Initial Move-In: <strong style="color: var(--gold-accent);">N$ ${totalMoveIn.toLocaleString()}</strong></li>
                            ` : `
                                <li><i class="fas fa-check-circle"></i> Purchase Price: <strong>N$ ${property.price.toLocaleString()}</strong></li>
                                <li><i class="fas fa-check-circle"></i> Holding / Reservation Deposit (10%): <strong style="color: var(--gold-accent);">N$ ${totalMoveIn.toLocaleString()}</strong></li>
                            `}
                            <li><i class="fas fa-bolt"></i> Electricity: ${property.utilities.electricity}</li>
                            <li><i class="fas fa-tint"></i> Water: ${property.utilities.water}</li>
                            <li><i class="fas fa-city"></i> Est. Municipal Rates: N$ ${property.utilities.municipal}/month</li>
                        </ul>
                    </div>

                    <!-- Rent Affordability / Bond Estimator -->
                    <div class="panel-box">
                        <h3><i class="fas fa-calculator"></i> ${property.listingType === 'rent' ? 'Rent Affordability Check' : 'Namibia Bond Repayment Estimator'}</h3>
                        ${property.listingType === 'rent' ? `
                            <div class="form-group">
                                <label>Your Net Monthly Income (N$)</label>
                                <input type="number" id="calcIncomeInput" placeholder="e.g. 16000" oninput="calculateAffordability(${property.price})">
                            </div>
                            <div id="calcResult" style="font-size: 14px; color: var(--text-muted);">
                                Enter your monthly income to check if rent stays within the recommended 30%–35% Windhoek affordability guideline.
                            </div>
                        ` : `
                            <div class="form-group">
                                <label>Deposit Amount (N$)</label>
                                <input type="number" id="bondDepositInput" value="${Math.round(property.price * 0.1)}" oninput="calculateBond(${property.price})">
                            </div>
                            <div class="form-group">
                                <label>Interest Rate (% p.a. — Namibian Prime ~11.5%)</label>
                                <input type="number" step="0.1" id="bondRateInput" value="11.5" oninput="calculateBond(${property.price})">
                            </div>
                            <div id="calcResult" style="font-size: 14px; color: #38BDF8;"></div>
                        `}
                    </div>
                </div>

                <!-- Interactive Street Map & In-App Chat -->
                <div class="detail-two-col">
                    <div class="panel-box">
                        <h3><i class="fas fa-map-marked-alt"></i> Windhoek Location & Street Map</h3>
                        <p style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 10px;">
                            ${hasConfirmedAccess
                                ? `Exact Erf/Unit unlocked: ${property.unitNumber}, ${property.street}, ${property.suburb}`
                                : `Showing general neighborhood (${property.street}, ${property.suburb}). Exact unit unlocks once viewing is confirmed.`}
                        </p>
                        <div id="propertyStreetMap" class="map-box"></div>
                    </div>

                    <div class="panel-box">
                        <h3><i class="fas fa-comments"></i> In-App Viewing Chat (Logged)</h3>
                        <div class="chat-feed" id="propertyChatFeed">
                            ${propertyMessages.length ? propertyMessages.map(m => `
                                <div class="chat-bubble ${currentUser && m.senderId === currentUser.id ? 'own' : ''}">
                                    <div style="font-size: 11px; color: #38BDF8; font-weight: 700;">${m.senderName} • ${new Date(m.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
                                    <div>${m.text}</div>
                                </div>
                            `).join('') : '<p style="color: var(--text-muted); font-size: 13px;">Ask a question about this property—all messages are saved for dispute protection.</p>'}
                        </div>
                        ${currentUser ? `
                            <form onsubmit="handleSendPropertyMessage(event, '${property.id}')" style="display: flex; gap: 8px;">
                                <input type="text" id="chatInputBox" required placeholder="Type a question..." style="flex: 1; padding: 10px; background: var(--bg-card); color: var(--white); border: 1px solid var(--border-navy); border-radius: 10px;">
                                <button type="submit" class="btn-primary" style="padding: 10px 16px;"><i class="fas fa-paper-plane"></i></button>
                            </form>
                        ` : `<button class="btn-secondary btn-block" onclick="showAuthModal('login')">Login to Message Agent</button>`}
                    </div>
                </div>

                <div class="description">
                    <h3>Amenities</h3>
                    <div class="amenities-list">
                        ${property.amenities.map(amenity => `
                            <div class="amenity-item">
                                <i class="fas fa-check"></i>
                                ${amenity.charAt(0).toUpperCase() + amenity.slice(1)}
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div style="display: flex; gap: 14px; flex-wrap: wrap; margin-top: 28px;">
                    ${currentUser ? `
                        <button class="btn-primary" onclick="scheduleViewing('${property.id}')">
                            <i class="fas fa-calendar-check"></i> Schedule Viewing
                        </button>
                        <button class="btn-primary" onclick="submitApplication('${property.id}')">
                            <i class="fas fa-file-signature"></i> Apply & Reserve
                        </button>
                    ` : `
                        <button class="btn-primary" onclick="showAuthModal('login')">
                            <i class="fas fa-sign-in-alt"></i> Login to Book Viewing or Apply
                        </button>
                    `}
                    <button class="btn-secondary" onclick="contactViaWhatsApp('${property.id}')">
                        <i class="fab fa-whatsapp"></i> Chat on WhatsApp
                    </button>
                    <button class="btn-danger" onclick="openComplaintModal('Scam / Fake Listing', 'Property', '${property.id}')">
                        <i class="fas fa-flag"></i> Report Listing
                    </button>
                </div>
            </div>
        </div>
    `;

    showPage('propertyDetail');
    if (property.listingType === 'sale') {
        calculateBond(property.price);
    }
    initPropertyStreetMap(property, hasConfirmedAccess);
}

function initPropertyStreetMap(property, hasConfirmedAccess) {
    const mapContainer = document.getElementById('propertyStreetMap');
    if (!mapContainer || typeof L === 'undefined') return;

    if (activeMapInstance) {
        activeMapInstance.remove();
        activeMapInstance = null;
    }

    const lat = property.coordinates?.lat || -22.5609;
    const lng = property.coordinates?.lng || 17.0658;

    activeMapInstance = L.map('propertyStreetMap').setView([lat, lng], hasConfirmedAccess ? 16 : 14);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
    }).addTo(activeMapInstance);

    if (hasConfirmedAccess) {
        L.marker([lat, lng]).addTo(activeMapInstance)
            .bindPopup(`<strong>${property.title}</strong><br>${property.unitNumber}, ${property.street}`)
            .openPopup();
    } else {
        L.circle([lat, lng], {
            color: '#0EA5E9',
            fillColor: '#38BDF8',
            fillOpacity: 0.25,
            radius: 400
        }).addTo(activeMapInstance)
          .bindPopup(`<strong>${property.suburb}, Windhoek</strong><br>Approximate area (${property.street})`)
          .openPopup();
    }
}

function handleSendPropertyMessage(event, propertyId) {
    event.preventDefault();
    const input = document.getElementById('chatInputBox');
    if (!input || !input.value.trim()) return;
    db.sendPropertyMessage(propertyId, currentUser.id, input.value.trim());
    showToast('Message sent!', 'success');
    showPropertyDetail(propertyId);
}

function calculateAffordability(monthlyRent) {
    const income = parseFloat(document.getElementById('calcIncomeInput')?.value || 0);
    const box = document.getElementById('calcResult');
    if (!income || income <= 0) {
        box.innerHTML = 'Enter a valid monthly income.';
        return;
    }
    const ratio = ((monthlyRent / income) * 100).toFixed(1);
    const comfortable = ratio <= 35;
    box.innerHTML = `
        Rent is <strong>${ratio}%</strong> of your income.<br>
        <span style="color: ${comfortable ? 'var(--success-color)' : 'var(--warning-color)'}; font-weight: 700;">
            ${comfortable
                ? 'Comfortable fit! Within the 35% Windhoek rental ratio.'
                : 'High ratio (>35%). Consider adding a roommate/co-applicant when applying.'}
        </span>
    `;
}

function calculateBond(price) {
    const deposit = parseFloat(document.getElementById('bondDepositInput')?.value || 0);
    const annualRate = parseFloat(document.getElementById('bondRateInput')?.value || 11.5);
    const principal = Math.max(0, price - deposit);
    const monthlyRate = (annualRate / 100) / 12;
    const months = 20 * 12;
    const payment = monthlyRate > 0
        ? (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months))
        : principal / months;

    const box = document.getElementById('calcResult');
    if (box) {
        box.innerHTML = `
            Loan Amount: <strong>N$ ${principal.toLocaleString()}</strong> (20 yrs)<br>
            Est. Monthly Repayment: <strong style="color: var(--gold-accent); font-size: 17px;">N$ ${Math.round(payment).toLocaleString()} / month</strong>
        `;
    }
}

// Schedule Viewing & Safety Check-In
function scheduleViewing(propertyId) {
    if (!currentUser) return showAuthModal('login');
    const modal = document.getElementById('viewingModal');
    const content = document.getElementById('viewingModalContent');

    content.innerHTML = `
        <h2>Schedule a Viewing</h2>
        <form onsubmit="handleScheduleViewing(event, '${propertyId}')">
            <div class="form-group">
                <label>Viewing Type</label>
                <select name="type" required>
                    <option value="physical">Physical Viewing (In-Person)</option>
                    <option value="virtual">Virtual Video Viewing</option>
                </select>
            </div>
            <div class="form-group">
                <label>Preferred Date & Time</label>
                <input type="datetime-local" name="dateTime" required>
            </div>
            <div class="form-group">
                <label><i class="fas fa-user-shield"></i> Safety Check-In Trusted Contact (Name & Phone)</label>
                <input type="text" name="emergencyContact" placeholder="e.g., Sister Maria (+264 81 555 1234)">
            </div>
            <div class="form-group">
                <label>Notes for Agent / Landlord</label>
                <textarea name="message" rows="3" placeholder="Questions about parking, deposit, or move-in date..."></textarea>
            </div>
            <button type="submit" class="btn-primary btn-block">Request Viewing</button>
        </form>
    `;
    modal.classList.add('show');
}

function handleScheduleViewing(event, propertyId) {
    event.preventDefault();
    const form = event.target;
    db.scheduleViewing(
        propertyId,
        currentUser.id,
        form.dateTime.value,
        form.type.value,
        form.message.value,
        form.emergencyContact.value
    );
    closeModal('viewingModal');
    showToast('Viewing requested! Track status & safety check-in in your dashboard.', 'success');
}

function triggerSafetyCheckIn(viewingId, stage) {
    const viewing = db.findById('viewings', viewingId);
    if (!viewing) return;
    const prop = db.findById('properties', viewing.propertyId);
    const agent = prop ? db.findById('users', prop.agentId) : null;

    if (stage === 'start') {
        db.update('viewings', viewingId, { safetyCheckedIn: true });
        db.logActivity(currentUser.id, 'Safety Check-In Shared', viewingId);
        const shareText = `KUSHAMBA Safety Check-In: I am viewing ${prop ? prop.title : 'a property'} in ${prop ? prop.suburb : 'Windhoek'} on ${new Date(viewing.dateTime).toLocaleString()} with verified agent ${agent ? agent.firstName + ' ' + agent.lastName : ''}.`;
        navigator.clipboard?.writeText(shareText);
        showToast('Safety details copied to clipboard to send to your trusted contact!', 'success');
    } else {
        db.update('viewings', viewingId, { safetyCompleted: true });
        db.logActivity(currentUser.id, 'Viewing Completed Safely', viewingId);
        showToast('Marked as Safe / Viewing Complete!', 'success');
    }
    loadDashboard();
}

// Digital Application & Reservation Invoice
function submitApplication(propertyId) {
    if (!currentUser) return showAuthModal('login');
    const modal = document.getElementById('applicationModal');
    const content = document.getElementById('applicationModalContent');

    content.innerHTML = `
        <h2>Submit Digital Application</h2>
        <form onsubmit="handleSubmitApplication(event, '${propertyId}')">
            <div class="form-group">
                <label>Namibian ID / Passport *</label>
                <input type="file" name="idDocument" accept=".pdf,.jpg,.jpeg,.png" required>
            </div>
            <div class="form-group">
                <label>Latest Payslip / Proof of Income *</label>
                <input type="file" name="proofOfIncome" accept=".pdf,.jpg,.jpeg,.png" required>
            </div>
            <div class="form-group">
                <label>Bank Statement (Last 3 Months) *</label>
                <input type="file" name="bankStatement" accept=".pdf,.jpg,.jpeg,.png" required>
            </div>
            <div class="form-group">
                <label>Co-Applicant / Roommate Name & Email (Optional)</label>
                <input type="text" name="coApplicant" placeholder="Split rent & deposit with a roommate">
            </div>
            <div class="form-group">
                <label>Additional Notes</label>
                <textarea name="notes" rows="3" placeholder="Preferred move-in date or details for the landlord..."></textarea>
            </div>
            <button type="submit" class="btn-primary btn-block">Submit Application & Generate Invoice</button>
        </form>
    `;
    modal.classList.add('show');
}

function handleSubmitApplication(event, propertyId) {
    event.preventDefault();
    const form = event.target;
    const property = db.findById('properties', propertyId);

    const documents = {
        idDocument: form.idDocument.files[0]?.name || 'id_document.pdf',
        proofOfIncome: form.proofOfIncome.files[0]?.name || 'payslip.pdf',
        bankStatement: form.bankStatement.files[0]?.name || 'bank_statement.pdf',
        notes: form.notes.value
    };

    const application = db.submitApplication(propertyId, currentUser.id, documents, form.coApplicant.value);
    const invoiceAmount = property ? (property.deposit || property.price) : 0;
    const dueDate = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
    const invoice = db.createInvoice(
        application.id,
        currentUser.id,
        invoiceAmount,
        `Holding / Deposit — ${property ? property.title : 'Property'}`,
        dueDate
    );

    closeModal('applicationModal');
    showToast(`Application submitted! Invoice ${invoice.reference} ready for EFT.`, 'success');
    showPage('profile');
}

// Locked Bank Details, POP Upload & Official Receipt Modal
function openPaymentModal(invoiceId) {
    const invoice = db.findById('invoices', invoiceId);
    if (!invoice) return;
    const bank = invoice.bankDetails || db.get('bankAccount');
    const modal = document.getElementById('applicationModal');
    const content = document.getElementById('applicationModalContent');

    if (invoice.status === 'paid') {
        content.innerHTML = `
            <h2>Official KUSHAMBA Payment Receipt</h2>
            <div class="receipt-box" id="printableReceipt">
                <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #CBD5E1; padding-bottom: 12px; margin-bottom: 14px;">
                    <div>
                        <h3 style="color: #0284C7; margin: 0;">KUSHAMBA NAMIBIA</h3>
                        <small>Verified Real Estate Escrow & EFT Settlement</small>
                    </div>
                    <div style="text-align: right; font-size: 12px;">
                        <strong>Receipt #:</strong> ${invoice.receiptNumber || 'KSH-PAID'}<br>
                        <strong>Date:</strong> ${new Date().toLocaleDateString()}
                    </div>
                </div>
                <p style="margin-bottom: 6px;"><strong>Paid By:</strong> ${currentUser.firstName} ${currentUser.lastName} (${currentUser.email})</p>
                <p style="margin-bottom: 6px;"><strong>Purpose:</strong> ${invoice.purpose}</p>
                <p style="margin-bottom: 6px;"><strong>EFT Reference:</strong> ${invoice.reference}</p>
                <p style="margin-bottom: 6px;"><strong>Recipient Account:</strong> ${bank.bankName} — ${bank.accountNumber}</p>
                <p style="font-size: 18px; margin-top: 10px;"><strong>Amount Cleared:</strong> N$ ${Number(invoice.amount).toLocaleString()}</p>
                <div class="receipt-stamp">VERIFIED & CLEARED BY KUSHAMBA ADMIN</div>
            </div>
            <button class="btn-primary btn-block mt-20" onclick="window.print()">
                <i class="fas fa-print"></i> Print / Save PDF Receipt
            </button>
        `;
        modal.classList.add('show');
        return;
    }

    content.innerHTML = `
        <h2>Direct EFT & Proof of Payment</h2>
        <p style="color: var(--text-muted); font-size: 13.5px; margin-bottom: 14px;">
            Pay directly into the locked KUSHAMBA company bank account using your unique reference code.
        </p>

        <div class="panel-box mb-20" style="font-size: 14px;">
            <p><strong>Bank Name:</strong> ${bank.bankName}</p>
            <p><strong>Account Name:</strong> ${bank.accountName}</p>
            <p style="display: flex; justify-content: space-between; align-items: center; margin: 6px 0;">
                <span><strong>Account Number:</strong> ${bank.accountNumber}</span>
                <button type="button" class="btn-secondary" style="padding: 4px 10px; font-size: 12px;" onclick="copyBankValue('${bank.accountNumber}', 'Account Number')">Copy</button>
            </p>
            <p><strong>Branch Code:</strong> ${bank.branchCode}</p>
            <p><strong>Amount Due:</strong> <span style="color: #38BDF8; font-weight: 700;">N$ ${Number(invoice.amount).toLocaleString()}</span></p>
            <p style="display: flex; justify-content: space-between; align-items: center; margin-top: 6px; color: var(--gold-accent);">
                <span><strong>Reference Code:</strong> ${invoice.reference}</span>
                <button type="button" class="btn-secondary" style="padding: 4px 10px; font-size: 12px;" onclick="copyBankValue('${invoice.reference}', 'Payment Reference')">Copy Ref</button>
            </p>
        </div>

        ${invoice.status === 'pending' ? `
            <form onsubmit="handlePOPUpload(event, '${invoice.id}')">
                <div class="form-group">
                    <label>Upload Proof of Payment (PDF, JPG, PNG) *</label>
                    <input type="file" name="popFile" accept=".pdf,.jpg,.jpeg,.png" required>
                    <small style="color: var(--text-muted); display: block; margin-top: 6px;">
                        Protected by SHA-256 duplicate receipt detection.
                    </small>
                </div>
                <button type="submit" class="btn-primary btn-block">Submit Proof of Payment</button>
            </form>
        ` : `
            <p style="color: #38BDF8; font-weight: 700;">Status: ${invoice.status.replace('_', ' ').toUpperCase()}</p>
        `}
    `;
    modal.classList.add('show');
}

async function handlePOPUpload(event, invoiceId) {
    event.preventDefault();
    const file = event.target.popFile.files[0];
    if (!file) return;

    const result = await db.uploadPOP(invoiceId, currentUser.id, file);
    if (result.error) {
        showToast(result.error, 'error');
        return;
    }

    closeModal('applicationModal');
    showToast('POP uploaded! Awaiting admin bank statement verification.', 'success');
    loadDashboard();
}

function copyBankValue(value, label) {
    navigator.clipboard?.writeText(value);
    showToast(`${label} (${value}) copied!`, 'success');
}

// WhatsApp Contact
function contactViaWhatsApp(propertyId) {
    const property = db.findById('properties', propertyId);
    const agent = property ? db.findById('users', property.agentId) : null;
    if (!property || !agent) return;
    const message = `Hi ${agent.firstName}, I'm interested in "${property.title}" in ${property.suburb} listed on KUSHAMBA.`;
    window.open(`https://wa.me/${agent.phone.replace('+', '')}?text=${encodeURIComponent(message)}`, '_blank');
}

// Favorites & Filtering
function toggleFavorite(propertyId) {
    if (!currentUser) return showAuthModal('login');
    const result = db.toggleFavorite(currentUser.id, propertyId);
    showToast(result.favorited ? 'Saved to favorites' : 'Removed from favorites', 'success');
    const currentPage = document.querySelector('.page.active');
    if (currentPage.id === 'propertiesPage') loadAllProperties();
    else if (currentPage.id === 'homePage') loadRecommendedProperties();
    else if (currentPage.id === 'propertyDetailPage') showPropertyDetail(propertyId);
}

function filterByType(type, btn) {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    if (type === 'all') currentFilters = {};
    else if (type === 'rent' || type === 'sale') currentFilters = { listingType: type };
    else currentFilters = { type };

    showPage('properties');
}

function applyFilters() {
    const budget = document.getElementById('filterBudget')?.value || '';
    const filters = {
        listingType: document.getElementById('filterListingType')?.value || '',
        location: document.getElementById('filterLocation')?.value || '',
        bedrooms: document.getElementById('filterBedrooms')?.value || '',
        hasVideo: document.getElementById('filterHasVideo')?.checked || false,
        amenities: Array.from(document.querySelectorAll('.amenity-checks input[type="checkbox"][value]:checked')).map(i => i.value)
    };

    if (budget.includes('-')) {
        const [min, max] = budget.split('-').map(Number);
        filters.minPrice = min;
        filters.maxPrice = max;
    } else if (budget.includes('+')) {
        filters.minPrice = parseInt(budget, 10);
    }

    currentFilters = filters;
    loadAllProperties();
}

function clearFilters() {
    if (document.getElementById('filterListingType')) document.getElementById('filterListingType').value = '';
    if (document.getElementById('filterLocation')) document.getElementById('filterLocation').value = '';
    if (document.getElementById('filterBudget')) document.getElementById('filterBudget').value = '';
    if (document.getElementById('filterBedrooms')) document.getElementById('filterBedrooms').value = '';
    document.querySelectorAll('.amenity-checks input').forEach(i => i.checked = false);
    currentFilters = {};
    loadAllProperties();
}

function performSearch() {
    const query = document.getElementById('mainSearch').value;
    currentFilters = { location: query };
    showPage('properties');
}

function toggleView(viewType, btn) {
    const container = document.getElementById('propertiesList');
    document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    container.classList.toggle('list-view', viewType === 'list');
}

// Role Dashboards
function loadDashboard() {
    if (!currentUser) return showAuthModal('login');
    const content = document.getElementById('dashboardContent');
    if (currentUser.role === 'admin') loadAdminDashboard(content);
    else if (currentUser.role === 'agent' || currentUser.role === 'landlord') loadAgentDashboard(content);
    else loadSeekerDashboard(content);
}

// Seeker Dashboard
function loadSeekerDashboard(content) {
    const favorites = db.getUserFavorites(currentUser.id);
    const applications = db.findBy('applications', { userId: currentUser.id });
    const viewings = db.findBy('viewings', { userId: currentUser.id });
    const invoices = db.findBy('invoices', { userId: currentUser.id });
    const properties = db.get('properties') || [];

    content.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <h1>Welcome, ${currentUser.firstName}!</h1>
            <button class="btn-danger" onclick="openComplaintModal('Payment / POP Dispute', 'User', '${currentUser.id}')">
                <i class="fas fa-exclamation-triangle"></i> Report Issue / Dispute
            </button>
        </div>

        <div class="dashboard-grid">
            <div class="stat-card"><div class="stat-value">${favorites.length}</div><div class="stat-label">Saved Properties</div></div>
            <div class="stat-card"><div class="stat-value">${applications.length}</div><div class="stat-label">Applications</div></div>
            <div class="stat-card"><div class="stat-value">${invoices.filter(i => i.status === 'pending').length}</div><div class="stat-label">Pending EFT Invoices</div></div>
            <div class="stat-card"><div class="stat-value">${viewings.length}</div><div class="stat-label">Scheduled Viewings</div></div>
        </div>

        <h2>Applications, EFT Invoices & Official Receipts</h2>
        ${applications.length ? applications.map(appItem => {
            const prop = properties.find(p => p.id === appItem.propertyId);
            const appInvoices = invoices.filter(inv => inv.applicationId === appItem.id);
            return `
                <div class="dash-card">
                    <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
                        <div>
                            <h3>${prop ? prop.title : appItem.propertyId}</h3>
                            <p style="color: var(--text-muted); font-size: 13.5px;">
                                Progress: <span class="badge-pill ${appItem.status === 'approved' ? 'badge-approved' : 'badge-pending'}">${appItem.status.replace('_', ' ')}</span>
                                ${appItem.coApplicant ? ` • Co-Applicant: ${appItem.coApplicant}` : ''}
                            </p>
                        </div>
                        <span style="font-size: 12px; color: var(--text-muted);">${new Date(appItem.createdAt).toLocaleDateString()}</span>
                    </div>

                    ${appInvoices.map(inv => `
                        <div class="panel-box" style="margin-top: 14px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                            <div>
                                <div>Invoice Ref: <strong style="color: var(--gold-accent);">${inv.reference}</strong> • Amount: <strong style="color: #38BDF8;">N$ ${Number(inv.amount).toLocaleString()}</strong></div>
                                <div style="font-size: 12.5px; color: var(--text-muted);">Status: ${inv.status.replace('_', ' ').toUpperCase()} • 48h Hold Expires: ${new Date(inv.dueDate).toLocaleString()}</div>
                            </div>
                            <button class="btn-primary" onclick="openPaymentModal('${inv.id}')">
                                <i class="fas ${inv.status === 'paid' ? 'fa-receipt' : 'fa-university'}"></i>
                                ${inv.status === 'paid' ? 'View Official Receipt' : inv.status === 'pending' ? 'View Bank Details & Upload POP' : 'View Invoice'}
                            </button>
                        </div>
                    `).join('')}
                </div>
            `;
        }).join('') : '<p style="color: var(--text-muted); margin-bottom: 28px;">No applications submitted yet.</p>'}

        <h2>Scheduled Viewings & Safety Check-In</h2>
        ${viewings.length ? viewings.map(v => {
            const prop = properties.find(p => p.id === v.propertyId);
            return `
                <div class="dash-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
                    <div>
                        <h3>${prop ? prop.title : v.propertyId} (${v.type})</h3>
                        <p style="color: var(--text-muted); font-size: 13.5px;">
                            Date: ${new Date(v.dateTime).toLocaleString()} • Status: <strong>${v.status.toUpperCase()}</strong>
                        </p>
                    </div>
                    <div style="display: flex; gap: 10px; flex-wrap: wrap;">
                        <button class="btn-secondary" onclick="triggerSafetyCheckIn('${v.id}', 'start')">
                            <i class="fas fa-share-alt"></i> ${v.safetyCheckedIn ? 'Safety Details Shared' : 'Share Safety Check-In'}
                        </button>
                        <button class="btn-primary" onclick="triggerSafetyCheckIn('${v.id}', 'complete')">
                            <i class="fas fa-check-circle"></i> ${v.safetyCompleted ? 'Marked Safe' : "I'm Safe / Complete"}
                        </button>
                    </div>
                </div>
            `;
        }).join('') : '<p style="color: var(--text-muted); margin-bottom: 28px;">No viewings scheduled yet.</p>'}

        <h2 id="savedSectionAnchor">Your Favorite Properties</h2>
        <div class="property-grid">
            ${favorites.length ? favorites.map(f => createPropertyCard(f.property)).join('') : '<p style="color: var(--text-muted);">No saved properties yet.</p>'}
        </div>
    `;
}

// Agent / Landlord Dashboard
function loadAgentDashboard(content) {
    const properties = db.findBy('properties', { agentId: currentUser.id });
    const viewings = properties.flatMap(p => db.findBy('viewings', { propertyId: p.id }));
    const applications = properties.flatMap(p => db.findBy('applications', { propertyId: p.id }));

    content.innerHTML = `
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <h1>Welcome, ${currentUser.firstName}!</h1>
            <button class="btn-primary" onclick="showAddPropertyForm()">
                <i class="fas fa-plus"></i> Add New Property + Video
            </button>
        </div>

        <div class="dashboard-grid">
            <div class="stat-card"><div class="stat-value">${properties.length}</div><div class="stat-label">Your Listings</div></div>
            <div class="stat-card"><div class="stat-value">${viewings.length}</div><div class="stat-label">Viewing Requests</div></div>
            <div class="stat-card"><div class="stat-value">${applications.length}</div><div class="stat-label">Applications</div></div>
        </div>

        <h2>Viewing Requests</h2>
        ${viewings.length ? viewings.map(v => {
            const prop = properties.find(p => p.id === v.propertyId);
            const seeker = db.findById('users', v.userId);
            return `
                <div class="dash-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                    <div>
                        <h3>${prop ? prop.title : v.propertyId}</h3>
                        <p style="color: var(--text-muted); font-size: 13.5px;">
                            Seeker: ${seeker ? seeker.firstName + ' ' + seeker.lastName : v.userId} • ${new Date(v.dateTime).toLocaleString()} (${v.type})
                        </p>
                    </div>
                    <div>
                        ${v.status === 'pending' ? `
                            <button class="btn-primary" onclick="confirmViewing('${v.id}')">Confirm Viewing</button>
                        ` : `<span class="badge-pill badge-approved">Confirmed</span>`}
                    </div>
                </div>
            `;
        }).join('') : '<p style="color: var(--text-muted); margin-bottom: 28px;">No viewing requests yet.</p>'}

        <h2>Your Properties</h2>
        <div class="property-grid">
            ${properties.length ? properties.map(p => createPropertyCard(p)).join('') : '<p style="color: var(--text-muted);">No properties listed yet.</p>'}
        </div>
    `;
}

function confirmViewing(viewingId) {
    const viewing = db.update('viewings', viewingId, { status: 'confirmed' });
    if (viewing) {
        db.logActivity(currentUser.id, 'Viewing Confirmed', viewingId);
        db.createNotification(viewing.userId, 'Viewing Confirmed', 'Your viewing appointment has been confirmed. Exact pin unlocked!', 'success');
        showToast('Viewing confirmed!', 'success');
        loadDashboard();
    }
}

// Add Property Form with Video Walkthrough Upload & All Windhoek Suburbs
function showAddPropertyForm() {
    if ((currentUser.role === 'agent' || currentUser.role === 'landlord') && currentUser.accountStatus !== 'active') {
        showToast('Your account is pending admin ID verification.', 'warning');
        return;
    }

    const modal = document.getElementById('applicationModal');
    const content = document.getElementById('applicationModalContent');
    const suburbOptions = (typeof WINDHOEK_SUBURBS !== 'undefined' ? WINDHOEK_SUBURBS : ['Klein Windhoek', 'Hakahana'])
        .map(sub => `<option value="${sub}">${sub}</option>`).join('');

    content.innerHTML = `
        <h2>List New Windhoek Property</h2>
        <form onsubmit="handleAddProperty(event)">
            <div class="form-group"><label>Property Title *</label><input type="text" name="title" required placeholder="e.g., Modern 2 Bedroom Flat"></div>
            <div class="form-group">
                <label>Property Type *</label>
                <select name="type" required>
                    <option value="apartment">Flat / Apartment</option>
                    <option value="house">House</option>
                    <option value="room">Room</option>
                </select>
            </div>
            <div class="form-group">
                <label>Listing Type *</label>
                <select name="listingType" required>
                    <option value="rent">For Rent</option>
                    <option value="sale">For Sale</option>
                </select>
            </div>
            <div class="form-group"><label>Price (N$) *</label><input type="number" name="price" required placeholder="4500"></div>
            <div class="form-group"><label>Deposit (N$)</label><input type="number" name="deposit" placeholder="4500"></div>
            <div class="form-group">
                <label>Windhoek Suburb / Location *</label>
                <select name="suburb" required>${suburbOptions}</select>
            </div>
            <div class="form-group"><label>Street Name *</label><input type="text" name="street" required placeholder="Omulunga Street"></div>
            <div class="form-group"><label>Unit / Erf Number (Hidden until viewing confirmed) *</label><input type="text" name="unitNumber" required placeholder="Unit 4B"></div>
            <div class="form-group"><label>Bedrooms *</label><input type="number" name="bedrooms" required min="0" value="2"></div>
            <div class="form-group"><label>Bathrooms *</label><input type="number" name="bathrooms" required min="1" value="1"></div>
            <div class="form-group"><label>Parking Spaces *</label><input type="number" name="parking" required min="0" value="1"></div>
            <div class="form-group"><label>Size</label><input type="text" name="size" placeholder="75 sqm"></div>
            <div class="form-group"><label>Description *</label><textarea name="description" rows="3" required></textarea></div>

            <div class="form-group">
                <label><i class="fas fa-images"></i> Property Photos (Min 3) *</label>
                <input type="file" name="propertyImages" accept="image/*" multiple required>
            </div>

            <div class="panel-box mb-20">
                <label style="color: #38BDF8; font-weight: 700; display: block; margin-bottom: 8px;">
                    <i class="fas fa-video"></i> Property Walkthrough Video (Optional)
                </label>
                <div class="form-group">
                    <label>Upload Video File (MP4, MOV, WebM)</label>
                    <input type="file" name="propertyVideoFile" accept="video/mp4,video/quicktime,video/webm,video/*">
                </div>
                <div class="form-group" style="margin-bottom: 0;">
                    <label>Or Paste YouTube / Video Walkthrough URL</label>
                    <input type="url" name="propertyVideoUrl" placeholder="https://www.youtube.com/watch?v=...">
                </div>
            </div>

            <button type="submit" class="btn-primary btn-block">Submit Property for Admin Approval</button>
        </form>
    `;
    modal.classList.add('show');
}

function handleAddProperty(event) {
    event.preventDefault();
    const form = event.target;
    const files = form.propertyImages.files;
    if (!files || files.length < 3) {
        showToast('Please select at least 3 property photos', 'error');
        return;
    }

    const uploadedImageUrls = Array.from(files).map(file => URL.createObjectURL(file));

    let finalVideoUrl = (form.propertyVideoUrl?.value || '').trim();
    const videoFile = form.propertyVideoFile?.files?.[0];
    if (videoFile) {
        finalVideoUrl = URL.createObjectURL(videoFile);
    }

    const propertyData = {
        title: form.title.value,
        type: form.type.value,
        listingType: form.listingType.value,
        price: parseFloat(form.price.value),
        deposit: parseFloat(form.deposit.value) || parseFloat(form.price.value),
        adminFee: 0,
        location: form.suburb.value,
        suburb: form.suburb.value,
        street: form.street.value,
        unitNumber: form.unitNumber.value,
        nearbyHubs: `${form.suburb.value}, Windhoek`,
        bedrooms: parseInt(form.bedrooms.value, 10),
        bathrooms: parseInt(form.bathrooms.value, 10),
        parking: parseInt(form.parking.value, 10),
        size: form.size.value || 'N/A',
        description: form.description.value,
        amenities: ['parking', 'security'],
        utilities: { electricity: 'Prepaid', water: 'Municipal', municipal: 350 },
        images: uploadedImageUrls,
        videoUrl: finalVideoUrl,
        coordinates: { lat: -22.5609, lng: 17.0658 }
    };

    db.createProperty(propertyData, currentUser.id);
    closeModal('applicationModal');
    showToast('Listing & media submitted for admin pre-publication moderation!', 'success');
    loadDashboard();
}

// Admin Dashboard: Users, Properties, POP Verification, Complaints & Audit Trail
function loadAdminDashboard(content) {
    const allProperties = db.get('properties') || [];
    const pendingProperties = allProperties.filter(p => !p.verified && p.status !== 'rejected');
    const payments = db.get('payments') || [];
    const pendingPayments = payments.filter(p => p.status === 'awaiting_verification');
    const complaints = db.get('complaints') || [];
    const openComplaints = complaints.filter(c => c.status === 'open');
    const allUsers = db.get('users') || [];
    const pendingUsers = allUsers.filter(u => u.accountStatus === 'pending_verification');
    const logs = (db.get('activityLog') || []).slice().reverse().slice(0, 15);

    content.innerHTML = `
        <h1>Admin Control Center</h1>

        <div class="dashboard-grid">
            <div class="stat-card"><div class="stat-value">${pendingUsers.length}</div><div class="stat-label">Users to Vet</div></div>
            <div class="stat-card"><div class="stat-value">${pendingProperties.length}</div><div class="stat-label">Listings to Moderate</div></div>
            <div class="stat-card"><div class="stat-value">${pendingPayments.length}</div><div class="stat-label">POPs to Verify</div></div>
            <div class="stat-card"><div class="stat-value">${openComplaints.length}</div><div class="stat-label">Open Complaints</div></div>
        </div>

        <h2>1. Pending Proof of Payment (POP) Verification Queue</h2>
        ${pendingPayments.length ? pendingPayments.map(pay => `
            <div class="dash-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h3>Ref: <span style="color: var(--gold-accent);">${pay.reference}</span> — N$ ${Number(pay.amount).toLocaleString()}</h3>
                    <p style="color: var(--text-muted); font-size: 13px;">File: ${pay.popFileName} • SHA-256: <code>${pay.popHash.slice(0, 18)}...</code></p>
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-primary" onclick="adminVerifyPOP('${pay.id}', true)">
                        <i class="fas fa-check"></i> Approve & Issue Receipt
                    </button>
                    <button class="btn-danger" onclick="adminVerifyPOP('${pay.id}', false)">
                        <i class="fas fa-times"></i> Reject
                    </button>
                </div>
            </div>
        `).join('') : '<p style="color: var(--text-muted); margin-bottom: 26px;">No pending EFT payments to verify.</p>'}

        <h2>2. Pending Agent / Landlord Vetting</h2>
        ${pendingUsers.length ? pendingUsers.map(user => `
            <div class="dash-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 14px;">
                <div>
                    <h3>${user.firstName} ${user.lastName} (${user.role.toUpperCase()})</h3>
                    <p style="color: var(--text-muted); font-size: 13.5px;">${user.email} • ${user.phone} • ID: ${user.idDocumentName || 'Uploaded'}</p>
                </div>
                <div style="display: flex; gap: 10px;">
                    <button class="btn-primary" onclick="approveUser('${user.id}')">Approve</button>
                    <button class="btn-danger" onclick="rejectUser('${user.id}')">Reject</button>
                </div>
            </div>
        `).join('') : '<p style="color: var(--text-muted); margin-bottom: 26px;">No users awaiting ID verification.</p>'}

        <h2>3. Pending Property Moderation</h2>
        ${pendingProperties.length ? `
            <div class="property-grid mb-20">
                ${pendingProperties.map(p => `
                    <div class="property-card">
                        <div class="property-image">
                            <img src="${p.images[0]}" alt="${p.title}">
                            ${p.videoUrl ? `<div class="video-badge"><i class="fas fa-video"></i> Has Video</div>` : ''}
                        </div>
                        <div class="property-info">
                            <h3>${p.title}</h3>
                            <p style="color: var(--text-muted);">${p.suburb} • N$ ${p.price.toLocaleString()}</p>
                            <div style="display: flex; gap: 10px; margin-top: 14px;">
                                <button class="btn-primary" onclick="approveProperty('${p.id}')">Approve</button>
                                <button class="btn-danger" onclick="rejectProperty('${p.id}')">Reject</button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        ` : '<p style="color: var(--text-muted); margin-bottom: 26px;">No pending property listings.</p>'}

        <h2>4. Open Complaints & Scam Reports</h2>
        ${openComplaints.length ? openComplaints.map(c => `
            <div class="dash-card" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
                <div>
                    <h3>${c.category} (${c.targetType}: ${c.targetId})</h3>
                    <p style="color: var(--text-muted); font-size: 13.5px;">${c.description}</p>
                </div>
                <button class="btn-primary" onclick="resolveComplaint('${c.id}')">Mark Resolved</button>
            </div>
        `).join('') : '<p style="color: var(--text-muted); margin-bottom: 26px;">No open complaints.</p>'}

        <h2>5. Immutable Admin Audit Trail (Recent 15 Events)</h2>
        <div class="dash-card" style="font-size: 13px; color: var(--text-muted);">
            ${logs.length ? logs.map(l => `
                <div style="padding: 8px 0; border-bottom: 1px solid var(--border-navy);">
                    <strong style="color: #38BDF8;">[${new Date(l.timestamp).toLocaleString()}]</strong>
                    <strong style="color: var(--white);">${l.actorName}</strong> → ${l.action} (Target: ${l.target})
                </div>
            `).join('') : 'No audit logs recorded yet.'}
        </div>
    `;
}

function adminVerifyPOP(paymentId, approved) {
    const notes = approved ? 'Cleared on Bank Windhoek statement' : (prompt('Enter rejection reason:') || 'Funds not reflected');
    db.verifyPayment(paymentId, currentUser.id, approved, notes);
    showToast(approved ? 'Payment approved & official receipt issued!' : 'Payment rejected', approved ? 'success' : 'warning');
    loadDashboard();
}

function approveUser(userId) {
    db.update('users', userId, { verified: true, documentsVerified: true, accountStatus: 'active' });
    db.logActivity(currentUser.id, 'User Approved', userId);
    db.createNotification(userId, 'Account Verified', 'Your identity has been verified by Admin.', 'success');
    showToast('User approved!', 'success');
    loadDashboard();
}

function rejectUser(userId) {
    const reason = prompt('Reason for rejection:');
    if (reason) {
        db.update('users', userId, { verified: false, accountStatus: 'rejected', rejectionReason: reason });
        db.logActivity(currentUser.id, 'User Rejected', userId, { reason });
        showToast('User rejected', 'warning');
        loadDashboard();
    }
}

function approveProperty(propertyId) {
    db.update('properties', propertyId, { verified: true, status: 'available' });
    db.logActivity(currentUser.id, 'Property Approved', propertyId);
    showToast('Property is now live!', 'success');
    loadDashboard();
}

function rejectProperty(propertyId) {
    db.update('properties', propertyId, { verified: false, status: 'rejected' });
    db.logActivity(currentUser.id, 'Property Rejected', propertyId);
    showToast('Property rejected', 'warning');
    loadDashboard();
}

function resolveComplaint(complaintId) {
    db.update('complaints', complaintId, { status: 'resolved', resolvedAt: new Date().toISOString() });
    db.logActivity(currentUser.id, 'Complaint Resolved', complaintId);
    showToast('Complaint marked resolved', 'success');
    loadDashboard();
}

// Universal Complaint Modal
function openComplaintModal(defaultCategory, targetType, targetId) {
    if (!currentUser) return showAuthModal('login');
    const modal = document.getElementById('applicationModal');
    const content = document.getElementById('applicationModalContent');

    content.innerHTML = `
        <h2>Submit Report / Complaint</h2>
        <form onsubmit="handleSubmitComplaint(event, '${targetType}', '${targetId}')">
            <div class="form-group">
                <label>Category</label>
                <select name="category" required>
                    <option value="Scam / Fake Listing" ${defaultCategory === 'Scam / Fake Listing' ? 'selected' : ''}>Scam / Fake Listing</option>
                    <option value="Payment / POP Dispute" ${defaultCategory === 'Payment / POP Dispute' ? 'selected' : ''}>Payment / POP Dispute</option>
                    <option value="Agent / Landlord Conduct">Agent / Landlord Conduct</option>
                    <option value="Viewing Issue">Viewing Issue</option>
                </select>
            </div>
            <div class="form-group">
                <label>Details & Evidence Description *</label>
                <textarea name="description" rows="4" required placeholder="Describe what happened so our admin team can investigate..."></textarea>
            </div>
            <button type="submit" class="btn-primary btn-block">Submit Report to Admin</button>
        </form>
    `;
    modal.classList.add('show');
}

function handleSubmitComplaint(event, targetType, targetId) {
    event.preventDefault();
    const form = event.target;
    db.submitComplaint(currentUser.id, form.category.value, targetType, targetId, form.description.value);
    closeModal('applicationModal');
    showToast('Report submitted to Admin Resolution Queue.', 'success');
}

// Notifications, Modals & Toasts
function toggleNotifications() {
    if (!currentUser) return;
    const notifications = db.getUserNotifications(currentUser.id);
    const modal = document.getElementById('applicationModal');
    const content = document.getElementById('applicationModalContent');

    content.innerHTML = `
        <h2>Notifications (${notifications.length})</h2>
        ${notifications.length ? notifications.map(n => `
            <div class="panel-box" style="margin-bottom: 10px;">
                <strong style="color: #38BDF8;">${n.title}</strong>
                <p style="font-size: 13.5px; color: var(--text-muted); margin-top: 4px;">${n.message}</p>
            </div>
        `).join('') : '<p style="color: var(--text-muted);">No notifications yet.</p>'}
    `;
    notifications.forEach(n => db.update('notifications', n.id, { read: true }));
    updateNotificationCount();
    modal.classList.add('show');
}

function updateNotificationCount() {
    if (!currentUser) return;
    const unread = db.getUserNotifications(currentUser.id, true);
    const badge = document.getElementById('notificationCount');
    if (badge) {
        badge.textContent = unread.length;
        badge.style.display = unread.length > 0 ? 'inline-block' : 'none';
    }
}

function closeModal(modalId) {
    document.getElementById(modalId)?.classList.remove('show');
}

function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? 'check-circle' :
                 type === 'error' ? 'exclamation-circle' :
                 type === 'warning' ? 'exclamation-triangle' : 'info-circle';
    toast.innerHTML = `<i class="fas fa-${icon}"></i><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

function submitContactForm(event) {
    event.preventDefault();
    showToast('Message sent! Our Windhoek support team will reply soon.', 'success');
    event.target.reset();
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.classList.remove('show');
    }
};