class AuthService {
    constructor() {
        this.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    }

    async register(email, password, name) {
        try {
            const response = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, name })
            });
            const data = await response.json();
            return data;
        } catch (error) {
            return { success: false, message: 'Server error' };
        }
    }

    async login(email, password) {
        try {
            const response = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await response.json();
            if (data.success) {
                this.currentUser = data.user;
                localStorage.setItem('currentUser', JSON.stringify(data.user));
            }
            return data;
        } catch (error) {
            return { success: false, message: 'Server error' };
        }
    }

    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        window.location.reload();
    }

    isLoggedIn() {
        return !!this.currentUser;
    }

    async addBooking(monasteryId, date, monasteryName = null) {
        if (!this.currentUser) return { success: false, message: 'Please login' };

        try {
            const response = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: this.currentUser.id,
                    monasteryId: monasteryId,
                    monasteryName: monasteryName,
                    date: date
                })
            });
            return await response.json();
        } catch (error) {
            return { success: false, message: 'Booking failed due to server error' };
        }
    }
}

const auth = new AuthService();
