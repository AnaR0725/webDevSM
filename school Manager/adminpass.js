
function passcodeprotect() {
    const username = "admin#1";
    const passcode = "ohs1234-";
    const passin = document.getElementById("pass").value;
    const userin = document.getElementById("user").value;
    const message = document.getElementById('message');
    if (userin == username && passcode == passin) {
        document.open("adminInfo.html")
    }
    else if (passcode == passin && userin != username) {
        message.textContent = 'Username incorrect';
        message.style.color = 'red';

    }
    else if (passcode != passin && userin == username) {
        message.textContent = 'Password incorrect';
        message.style.color = 'red';

    }
    else {
        message.textContent = "Password and Username incorrect";
        message.style.color = 'red';

    }
}
