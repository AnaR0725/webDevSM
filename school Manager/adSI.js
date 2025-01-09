function passcodeprotect() {

    let val = localStorage.getItem("school");
    console.log(val);
    let username = "hi";
    let passcode = "hello"
    if (val === 'OA') {
        username = "admin#1";
        passcode = "ohs1234-";
    }
    else if (val === 'BA') {
        username = "admin#2";
        passcode = "bhs1234-";
    }
    else if (val === 'RA') {
        username = "admin#3";
        passcode = "rhs1234-";
    }
    else if (val === 'LA') {
        username = "admin#4";
        passcode = "lhs1234-";
    }
    const passin = document.getElementById("pass").value;
    const userin = document.getElementById("user").value;
    const message = document.getElementById('message');
    if (userin === username && passcode === passin) {
        window.location = "adminInfo.html";
        console.log("still here");
    }
    else if (passcode === passin && userin !== username) {
        message.textContent = 'Username incorrect';
        message.style.color = 'red';
    }
    else if (passcode !== passin && userin === username) {
        message.textContent = 'Password incorrect';
        message.style.color = 'red';

    }
    else {
        message.textContent = "Password and Username incorrect";
        message.style.color = 'red';

    }
}
function pract() {
    const message = document.getElementById('message');
    const adSI = document.getElementById('adSI');
    let val = localStorage.getItem("school");
    if (val === 'OA') {

        message.textContent = "Oakwook High School";
        adSI.style.backgroundColor = 'rgb(155, 173, 118)';
    }
    else if (val === 'BA') {
        message.textContent = "Brookstone High School";
        adSI.style.backgroundColor = 'rgb(216, 176, 101)';
    }
    else if (val === 'RA') {
        message.textContent = "Ravenswood High School";
        adSI.style.backgroundColor = 'rgb(89, 89, 151)';
    }
    else if (val === 'LA') {
        message.textContent = "Langford High School";
        adSI.style.backgroundColor = 'rgb(194, 114, 114)';
    }

    console.log(val);
}