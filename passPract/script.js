function validatePassword() {
    const password = document.getElementById('password').value;
    const message = document.getElementById('message');

    if (password == "Hiii") {
        message.textContent = 'Password is valid.';
        message.style.color = 'green';
    } else {
        message.textContent = 'Password must be at least 8 characters long.';
        message.style.color = 'red';
    }
}