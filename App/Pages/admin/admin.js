import { Auth } from '../../auth.js';
import { initChatbot } from '../../bot.js';

Auth.checkAuth('admin');
initChatbot();

document.getElementById('logout').addEventListener('click', () => Auth.logout());