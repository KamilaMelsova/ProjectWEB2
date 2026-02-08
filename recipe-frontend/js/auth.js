function isAuthenticated() {
    return localStorage.getItem('token') !== null;
}
function requireAuth() {
    if (!isAuthenticated()) {
        window.location.href = 'login.html';
        return false;
    }
    return true;
}
function getCurrentUser() {
    return JSON.parse(localStorage.getItem('user') || '{}');
}
function saveAuthData(token, user) {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
}
function clearAuthData() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
}