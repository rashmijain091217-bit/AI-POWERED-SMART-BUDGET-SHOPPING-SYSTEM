import { Auth } from '../../auth.js';

document.getElementById('regForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const fields = document.querySelectorAll('#regForm input');
    const userData = {
        name: fields[0].value,
        email: fields[1].value,
        password: fields[2].value,
        username: fields[1].value.split('@')[0] // Dummy username generated through email
    };

    try {
        const result = await Auth.register(userData);
        console.log("Registration result:", result); 
        if (result.user) {
            window.location.href = '../Login/Login.html';
        } else {
            console.error("Registration failed:", result);
        }
    } catch (error) {
        console.error("Error during registration:", error);
    }
});