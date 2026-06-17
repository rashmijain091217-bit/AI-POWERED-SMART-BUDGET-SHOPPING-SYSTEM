const API_BASE_URL = "http://localhost:5000/api"; 

export const Auth = {
   async register(userData) {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(userData)
        });
        return await response.json(); 
    },

    async login(username, password) {
       const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });
        
       const data = await response.json();
       if (data.user) {
            localStorage.setItem('lavender_session', JSON.stringify({
                username: data.user.email,
                role: data.user.isAdmin ? 'admin' : 'user',
                name: data.user.name
            }));
        }
        return data;
    },

    logout() {
        localStorage.removeItem('lavender_session');
        window.location.href = '../Login/Login.html';
    },

    getUser() {
        return JSON.parse(localStorage.getItem('lavender_session'));
    },

    checkAuth(requiredRole = null) {
        const user = this.getUser();
        if (!user) {
            window.location.href = '../Login/Login.html';
            return null;
        }
        if (requiredRole && user.role !== requiredRole) {
            window.location.href = '../Home/home.html';
            return null;
        }
        return user;
    }
};