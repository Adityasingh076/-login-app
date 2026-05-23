let currentTab = 'login';
let authToken = localStorage.getItem('authToken') || null;
let authUser = JSON.parse(localStorage.getItem('authUser') || 'null');

window.addEventListener('DOMContentLoaded', () => {
    if (authToken && authUser) showLoggedIn(authUser, authToken);
});

function getBase() {
    return document.getElementById('apiBase').value.replace(/\/$/, '');
}

function showAlert(msg, type = 'error') {
    const box = document.getElementById('alertBox');
    const txt = document.getElementById('alertText');
    box.className = `alert show ${type === 'success' ? 'success' : 'error-alert'}`;
    txt.textContent = msg;
    setTimeout(() => box.classList.remove('show'), 4000);
}

function setLoading(btnId, loading) {
    const btn = document.getElementById(btnId);
    btn.classList.toggle('loading', loading);
    btn.disabled = loading;
}

function togglePass(inputId) {
    const inp = document.getElementById(inputId);
    inp.type = inp.type === 'password' ? 'text' : 'password';
}

function switchTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.tab-btn').forEach((b, i) =>
        b.classList.toggle('active', (i === 0 && tab === 'login') || (i === 1 && tab === 'register'))
    );
    document.getElementById('loginForm').classList.toggle('active', tab === 'login');
    document.getElementById('registerForm').classList.toggle('active', tab === 'register');
    document.getElementById('alertBox').classList.remove('show');
}

function showLoggedIn(user, token) {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('registerForm').style.display = 'none';
    document.querySelector('.tabs').style.display = 'none';
    const panel = document.getElementById('loggedinPanel');
    panel.classList.add('show');
    document.getElementById('loggedinName').textContent = user.Username || user.username || 'User';
    document.getElementById('loggedinEmail').textContent = user.email || '';
    document.getElementById('userAvatar').textContent = (user.Username || user.username || 'U')[0].toUpperCase();
    const tokenBox = document.getElementById('tokenBox');
    tokenBox.classList.add('show');
    document.getElementById('tokenDisplay').textContent = token.substring(0, 60) + '…';
}

function handleLogout() {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    authToken = null; authUser = null;
    document.getElementById('loginForm').style.display = '';
    document.getElementById('registerForm').style.display = '';
    document.querySelector('.tabs').style.display = '';
    document.getElementById('loggedinPanel').classList.remove('show');
    document.getElementById('loginEmail').value = '';
    document.getElementById('loginPassword').value = '';
    switchTab('login');
    showAlert('Signed out successfully.', 'success');
}

async function handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    if (!email || !password) return showAlert('Please fill in all fields.');

    setLoading('loginBtn', true);
    try {
        const res = await fetch(`${getBase()}/user/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Login failed');

        authToken = data.token;
        authUser = data.user;
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('authUser', JSON.stringify(authUser));
        showAlert('Login successful!', 'success');
        setTimeout(() => showLoggedIn(authUser, authToken), 700);
    } catch (err) {
        showAlert(err.message);
    } finally {
        setLoading('loginBtn', false);
    }
}

async function handleRegister() {
    const Username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    if (!Username || !email || !password) return showAlert('Please fill in all fields.');
    if (password.length < 6) return showAlert('Password must be at least 6 characters.');

    setLoading('registerBtn', true);
    try {
        const res = await fetch(`${getBase()}/user/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ Username, email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || 'Registration failed');

        document.getElementById('regUsername').value = '';
        document.getElementById('regEmail').value = '';
        document.getElementById('regPassword').value = '';
        document.getElementById('loginEmail').value = email;

        showAlert('Account created! Ab login karo 👇', 'success');
        setTimeout(() => switchTab('login'), 1000);
    } catch (err) {
        showAlert(err.message);
    } finally {
        setLoading('registerBtn', false);
    }
}

document.addEventListener('keydown', e => {
    if (e.key !== 'Enter') return;
    if (currentTab === 'login') handleLogin();
    if (currentTab === 'register') handleRegister();
});