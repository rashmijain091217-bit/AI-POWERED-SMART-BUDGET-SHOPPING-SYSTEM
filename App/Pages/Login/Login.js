import { Auth } from '../../auth.js';

document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const usernameVal = document.getElementById('username').value.trim();
    const passwordVal = document.querySelector('input[type="password"]').value;

    try {
        const result = await Auth.login(usernameVal, passwordVal);
     if (result.user) {
            if (result.user.isAdmin) {
                window.location.href = '../admin/admin.html';
            } else {
                window.location.href = '../Home/home.html';
            }
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        console.error("Connection error:", error);
     }
});