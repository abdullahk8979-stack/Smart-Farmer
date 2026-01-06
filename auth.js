// ============================================
// SMART FARMER - AUTHENTICATION SYSTEM
// ============================================
// WARNING: This uses localStorage for demonstration only.
// NOT suitable for production - use a real backend!
// ============================================

// Bangladesh Division/District/City Data
const locationData = {
    "Dhaka": {
        "Dhaka": ["Dhaka City", "Gazipur", "Narayanganj", "Savar", "Tongi"],
        "Faridpur": ["Faridpur Sadar", "Boalmari", "Alfadanga"],
        "Gazipur": ["Gazipur Sadar", "Kaliakair", "Kapasia"],
        "Gopalganj": ["Gopalganj Sadar", "Kashiani", "Tungipara"],
        "Kishoreganj": ["Kishoreganj Sadar", "Bajitpur", "Kuliarchar"],
        "Madaripur": ["Madaripur Sadar", "Rajoir", "Kalkini"],
        "Manikganj": ["Manikganj Sadar", "Singair", "Saturia"],
        "Munshiganj": ["Munshiganj Sadar", "Sreenagar", "Sirajdikhan"],
        "Narayanganj": ["Narayanganj Sadar", "Rupganj", "Sonargaon"],
        "Narsingdi": ["Narsingdi Sadar", "Belabo", "Monohardi"],
        "Rajbari": ["Rajbari Sadar", "Goalanda", "Pangsha"],
        "Shariatpur": ["Shariatpur Sadar", "Naria", "Zajira"],
        "Tangail": ["Tangail Sadar", "Madhupur", "Gopalpur"]
    },
    "Chittagong": {
        "Chittagong": ["Chittagong City", "Patiya", "Sitakunda", "Mirsharai"],
        "Cox's Bazar": ["Cox's Bazar Sadar", "Teknaf", "Ukhia", "Ramu"],
        "Comilla": ["Comilla Sadar", "Daudkandi", "Chandina"],
        "Feni": ["Feni Sadar", "Chhagalnaiya", "Sonagazi"],
        "Khagrachari": ["Khagrachari Sadar", "Dighinala", "Panchari"],
        "Lakshmipur": ["Lakshmipur Sadar", "Raipur", "Ramgati"],
        "Noakhali": ["Noakhali Sadar", "Companiganj", "Senbagh"],
        "Rangamati": ["Rangamati Sadar", "Kaptai", "Baghaichhari"]
    },
    "Rajshahi": {
        "Rajshahi": ["Rajshahi City", "Paba", "Godagari", "Tanore"],
        "Bogra": ["Bogra Sadar", "Sherpur", "Shibganj"],
        "Joypurhat": ["Joypurhat Sadar", "Panchbibi", "Akkelpur"],
        "Naogaon": ["Naogaon Sadar", "Manda", "Atrai"],
        "Natore": ["Natore Sadar", "Baraigram", "Lalpur"],
        "Chapainawabganj": ["Chapainawabganj Sadar", "Shibganj", "Bholahat"],
        "Pabna": ["Pabna Sadar", "Ishwardi", "Bera"],
        "Sirajganj": ["Sirajganj Sadar", "Belkuchi", "Shahjadpur"]
    },
    "Khulna": {
        "Khulna": ["Khulna City", "Dumuria", "Paikgachha", "Dighalia"],
        "Bagerhat": ["Bagerhat Sadar", "Mongla", "Morrelganj"],
        "Chuadanga": ["Chuadanga Sadar", "Alamdanga", "Damurhuda"],
        "Jessore": ["Jessore Sadar", "Benapole", "Jhikargachha"],
        "Jhenaidah": ["Jhenaidah Sadar", "Kaliganj", "Shailkupa"],
        "Kushtia": ["Kushtia Sadar", "Kumarkhali", "Daulatpur"],
        "Magura": ["Magura Sadar", "Mohammadpur", "Shalikha"],
        "Meherpur": ["Meherpur Sadar", "Gangni", "Mujibnagar"],
        "Narail": ["Narail Sadar", "Lohagara", "Kalia"],
        "Satkhira": ["Satkhira Sadar", "Kaliganj", "Shyamnagar"]
    },
    "Barisal": {
        "Barisal": ["Barisal City", "Bakerganj", "Mehendiganj", "Muladi"],
        "Barguna": ["Barguna Sadar", "Amtali", "Betagi"],
        "Bhola": ["Bhola Sadar", "Charfasson", "Daulatkhan"],
        "Jhalokati": ["Jhalokati Sadar", "Kathalia", "Nalchity"],
        "Patuakhali": ["Patuakhali Sadar", "Kalapara", "Galachipa"],
        "Pirojpur": ["Pirojpur Sadar", "Mathbaria", "Nazirpur"]
    },
    "Sylhet": {
        "Sylhet": ["Sylhet City", "Beanibazar", "Bishwanath", "Golapganj"],
        "Habiganj": ["Habiganj Sadar", "Nabiganj", "Chunarughat"],
        "Moulvibazar": ["Moulvibazar Sadar", "Sreemangal", "Kulaura"],
        "Sunamganj": ["Sunamganj Sadar", "Jagannathpur", "Tahirpur"]
    },
    "Rangpur": {
        "Rangpur": ["Rangpur City", "Badarganj", "Gangachara", "Pirgachha"],
        "Dinajpur": ["Dinajpur Sadar", "Birampur", "Parbatipur"],
        "Gaibandha": ["Gaibandha Sadar", "Sundarganj", "Palashbari"],
        "Kurigram": ["Kurigram Sadar", "Ulipur", "Nageshwari"],
        "Lalmonirhat": ["Lalmonirhat Sadar", "Aditmari", "Kaliganj"],
        "Nilphamari": ["Nilphamari Sadar", "Saidpur", "Jaldhaka"],
        "Panchagarh": ["Panchagarh Sadar", "Tetulia", "Debiganj"],
        "Thakurgaon": ["Thakurgaon Sadar", "Baliadangi", "Pirganj"]
    },
    "Mymensingh": {
        "Mymensingh": ["Mymensingh City", "Trishal", "Muktagachha", "Bhaluka"],
        "Jamalpur": ["Jamalpur Sadar", "Melandaha", "Sarishabari"],
        "Netrokona": ["Netrokona Sadar", "Kendua", "Atpara"],
        "Sherpur": ["Sherpur Sadar", "Nakla", "Jhenaigati"]
    }
};

// ============================================
// AUTHENTICATION FUNCTIONS
// ============================================

// Get all registered users from localStorage
function getUsers() {
    const users = localStorage.getItem('smartFarmerUsers');
    return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem('smartFarmerUsers', JSON.stringify(users));
}

// Register a new user
function registerUser(userData) {
    const users = getUsers();

    // Check if email already exists
    const existingUser = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
    if (existingUser) {
        return { success: false, message: 'Email already registered!' };
    }

    // Add new user
    const newUser = {
        id: Date.now(),
        fullname: userData.fullname,
        email: userData.email,
        phone: userData.phone,
        nid: userData.nid,
        division: userData.division,
        district: userData.district,
        city: userData.city,
        role: userData.role,
        password: userData.password, // WARNING: Plain text - NOT secure!
        registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);

    return { success: true, message: 'Registration successful!' };
}

// Login user
function loginUser(email, password) {
    const users = getUsers();

    const user = users.find(u =>
        u.email.toLowerCase() === email.toLowerCase() &&
        u.password === password
    );

    if (user) {
        // Create session
        const session = {
            userId: user.id,
            email: user.email,
            fullname: user.fullname,
            role: user.role,
            loginAt: new Date().toISOString()
        };

        localStorage.setItem('smartFarmerSession', JSON.stringify(session));
        return { success: true, message: 'Login successful!', user: session };
    }

    return { success: false, message: 'Invalid email or password!' };
}

// Check if user is logged in
function isLoggedIn() {
    const session = localStorage.getItem('smartFarmerSession');
    return session !== null;
}

// Get current logged in user
function getCurrentUser() {
    const session = localStorage.getItem('smartFarmerSession');
    return session ? JSON.parse(session) : null;
}

// Logout user
function logout() {
    localStorage.removeItem('smartFarmerSession');
    window.location.href = 'login.html';
}

// Require authentication - redirect to login if not logged in
function requireAuth() {
    if (!isLoggedIn()) {
        window.location.href = 'login.html';
    }
}

// ============================================
// VALIDATION FUNCTIONS
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    // Bangladesh phone number validation (11 digits starting with 01)
    const re = /^01[0-9]{9}$/;
    return re.test(phone);
}

function validateNID(nid) {
    // NID should be 10, 13, or 17 digits
    const re = /^[0-9]{10}$|^[0-9]{13}$|^[0-9]{17}$/;
    return re.test(nid);
}

function validatePassword(password) {
    return password.length >= 6;
}

// ============================================
// LOCATION DATA FUNCTIONS
// ============================================

function getDivisions() {
    return Object.keys(locationData);
}

function getDistricts(division) {
    return division && locationData[division] ? Object.keys(locationData[division]) : [];
}

function getCities(division, district) {
    return division && district && locationData[division] && locationData[division][district]
        ? locationData[division][district]
        : [];
}

// ============================================
// UI HELPER FUNCTIONS
// ============================================

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearAllErrors() {
    const errorElements = document.querySelectorAll('.error');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}

// ============================================
// INITIALIZE LOCATION DROPDOWNS
// ============================================

function initializeLocationDropdowns() {
    const divisionSelect = document.getElementById('division');
    const districtSelect = document.getElementById('district');
    const citySelect = document.getElementById('city');

    if (!divisionSelect) return;

    // Populate divisions
    const divisions = getDivisions();
    divisions.forEach(division => {
        const option = document.createElement('option');
        option.value = division;
        option.textContent = division;
        divisionSelect.appendChild(option);
    });

    // Handle division change
    divisionSelect.addEventListener('change', function () {
        const selectedDivision = this.value;

        // Clear and disable district and city
        districtSelect.innerHTML = '<option value="">-- Select District --</option>';
        citySelect.innerHTML = '<option value="">-- Select City --</option>';
        districtSelect.disabled = true;
        citySelect.disabled = true;

        if (selectedDivision) {
            const districts = getDistricts(selectedDivision);
            districts.forEach(district => {
                const option = document.createElement('option');
                option.value = district;
                option.textContent = district;
                districtSelect.appendChild(option);
            });
            districtSelect.disabled = false;
        }
    });

    // Handle district change
    districtSelect.addEventListener('change', function () {
        const selectedDivision = divisionSelect.value;
        const selectedDistrict = this.value;

        // Clear and disable city
        citySelect.innerHTML = '<option value="">-- Select City --</option>';
        citySelect.disabled = true;

        if (selectedDivision && selectedDistrict) {
            const cities = getCities(selectedDivision, selectedDistrict);
            cities.forEach(city => {
                const option = document.createElement('option');
                option.value = city;
                option.textContent = city;
                citySelect.appendChild(option);
            });
            citySelect.disabled = false;
        }
    });
}

// ============================================
// AUTO-INITIALIZE ON PAGE LOAD
// ============================================

// Initialize location dropdowns when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLocationDropdowns);
} else {
    initializeLocationDropdowns();
}
