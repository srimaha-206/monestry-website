// Main Frontend Logic connecting to Python Flask Backend

document.addEventListener('DOMContentLoaded', () => {

    /* --- UI INTERACTION --- */
    let menu = document.querySelector('#menu-bar');
    let navbar = document.querySelector('.navbar');
    let header = document.querySelector('header');

    // Toggle Menu
    if (menu) {
        menu.onclick = () => {
            menu.classList.toggle('fa-times');
            navbar.classList.toggle('active');
        }
    }

    /* --- SEARCH BAR TOGGLE --- */
    let searchBtn = document.querySelector('#search-btn');
    let searchBar = document.querySelector('.search-bar-container');

    if (searchBtn && searchBar) {
        searchBtn.onclick = () => {
            searchBtn.classList.toggle('fa-times');
            searchBar.classList.toggle('active');
        }
    }

    // Scroll Spy & Menu Close
    window.onscroll = () => {
        if (menu) menu.classList.remove('fa-times');
        if (navbar) navbar.classList.remove('active');
        if (searchBtn) searchBtn.classList.remove('fa-times');
        if (searchBar) searchBar.classList.remove('active');

        if (window.scrollY > 0) {
            if (header) header.classList.add('active');
        } else {
            if (header && !header.classList.contains('always-active')) {
                header.classList.remove('active');
            }
        }
    }

    /* --- LOGIN / REGISTER FORM --- */
    let loginBtn = document.querySelector('#login-btn');
    let loginFormContainer = document.querySelector('.login-form-container');
    let formClose = document.querySelector('#form-close');
    let registerLink = document.querySelector('#register-link');
    let loginLink = document.querySelector('#login-link');
    let loginForm = document.querySelector('#login-form');
    let registerForm = document.querySelector('#register-form');
    let card3d = document.querySelector('.card-3d');

    if (loginBtn && loginFormContainer) {
        loginBtn.addEventListener('click', () => {
            loginFormContainer.classList.add('active');
            // Reset to front face when opening
            if (card3d) card3d.classList.remove('flipped');
        });
    }

    if (formClose && loginFormContainer) {
        formClose.addEventListener('click', () => {
            loginFormContainer.classList.remove('active');
        });
    }

    if (registerLink && card3d) {
        registerLink.addEventListener('click', (e) => {
            e.preventDefault();
            card3d.classList.add('flipped');
        });
    }

    if (loginLink && card3d) {
        loginLink.addEventListener('click', (e) => {
            e.preventDefault();
            card3d.classList.remove('flipped');
        });
    }

    /* --- AUTH HANDLERS --- */
    if (loginForm) {
        loginForm.onsubmit = async (e) => {
            e.preventDefault();
            const email = loginForm.email.value;
            const password = loginForm.password.value;

            const result = await auth.login(email, password);
            if (result.success) {
                alert('Welcome back, ' + result.user.name + '!');
                if (loginFormContainer) loginFormContainer.classList.remove('active');
                updateUserUI();
            } else {
                alert(result.message);
            }
        }
    }

    if (registerForm) {
        registerForm.onsubmit = async (e) => {
            e.preventDefault();
            const email = registerForm.email.value;
            const password = registerForm.password.value;
            const name = "User " + Math.floor(Math.random() * 1000);

            const result = await auth.register(email, password, name);
            if (result.success) {
                alert('Registration Successful! Please login.');
                // Flip back to login
                if (card3d) card3d.classList.remove('flipped');
            } else {
                alert(result.message);
            }
        }
    }

    function updateUserUI() {
        if (auth.isLoggedIn()) {
            if (loginBtn) {
                loginBtn.classList.replace('fa-user', 'fa-sign-out-alt');
                loginBtn.onclick = (e) => {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    if (confirm('Are you sure you want to logout?')) {
                        auth.logout();
                    }
                }
            }
        }
    }

    updateUserUI();


    /* --- BOOKING PAGE LOGIC --- */
    const destinationInput = document.querySelector('#destination-input');
    if (destinationInput) {
        const urlParams = new URLSearchParams(window.location.search);
        const dest = urlParams.get('destination');
        if (dest) {
            destinationInput.value = dest;
        }
    }

    const confirmBtn = document.querySelector('#confirm-booking-btn');
    if (confirmBtn) {
        confirmBtn.onclick = async (e) => {
            e.preventDefault(); // Just in case

            if (!auth.isLoggedIn()) {
                alert('Please login to confirm your booking.');
                if (loginFormContainer) loginFormContainer.classList.add('active');
                return;
            }

            const bookingForm = document.querySelector('#booking-form');
            // Manual Validation check (since we removed type="submit")
            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            const destination = bookingForm.destination.value;
            const date = bookingForm.arrival_date.value;

            // Pass destination name explicitly so backend can look it up or save it
            // if it's a custom destination
            let monId = null; // Let backend resolve ID from Name

            const result = await auth.addBooking(monId, date, destination);
            if (result.success || result.id) {
                alert('Booking Successfully Confirmed!');
                window.location.href = 'confirmation.html?id=' + result.id;
            } else {
                alert('Booking failed: ' + result.message);
            }
        }
    }


    /* --- DYNAMIC CONTENT RENDERING (FROM API) --- */
    const renderMonasteries = async (containerSelector) => {
        const container = document.querySelector(containerSelector);
        if (!container) return;

        try {
            const response = await fetch('/api/monasteries');
            const monasteries = await response.json();

            container.innerHTML = '';

            monasteries.forEach(monastery => {
                const stars = Array(5).fill('<i class="fas fa-star"></i>').map((s, i) => i < monastery.rating ? s : '<i class="far fa-star"></i>').join('');

                const html = `
                <div class="box">
                    <img src="${monastery.image}" alt="${monastery.name}">
                    <div class="content">
                        <h3><i class="fas fa-map-marker-alt"></i> ${monastery.location}</h3>
                        <p>${monastery.name}</p>
                        <div class="stars">
                            ${stars}
                        </div>
                        <div class="price"> $${monastery.price} <span>$${monastery.price + 30}</span> </div>
                        <a href="booking.html?destination=${encodeURIComponent(monastery.name)}" class="btn book-btn" data-id="${monastery.id}">book now</a>
                    </div>
                </div>
                `;
                container.innerHTML += html;
            });

            // Re-attach listeners is NOT needed for simple links to booking.html
            // The links now go directly to booking page with param.

        } catch (error) {
            console.error('Failed to load monasteries', error);
            container.innerHTML = '<p>Failed to load monastery data.</p>';
        }
    };

    /* --- SERVICE DETAIL MODAL --- */
    let serviceBoxes = document.querySelectorAll('.services .box');
    let serviceModal = document.querySelector('#service-modal');
    let closeModal = document.querySelector('#close-modal');
    let modalIcon = document.querySelector('#modal-icon');
    let modalTitle = document.querySelector('#modal-title');
    let modalDesc = document.querySelector('#modal-description');

    if (serviceBoxes && serviceModal) {
        serviceBoxes.forEach(box => {
            box.addEventListener('click', () => {
                const iconClass = box.querySelector('i').className;
                const title = box.querySelector('h3').innerText;
                const detail = box.getAttribute('data-detail');

                if (modalIcon) modalIcon.className = iconClass;
                if (modalTitle) modalTitle.innerText = title;
                if (modalDesc) modalDesc.innerText = detail;

                serviceModal.classList.add('active');
            });
        });
    }

    if (closeModal) {
        closeModal.onclick = () => {
            serviceModal.classList.remove('active');
        }
    }

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target == serviceModal) {
            serviceModal.classList.remove('active');
        }
    });

    renderMonasteries('.box-container');

});
