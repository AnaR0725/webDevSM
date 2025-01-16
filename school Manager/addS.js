function set() {
    let m1 = false;
    let m2 = false;
    let schoolName = 'none';
    let userin = 'none';
    let passin = 'none';
    schoolName = document.getElementById("sn").value;
    passin = document.getElementById("pass").value;
    userin = document.getElementById("user").value;
    const message = document.getElementById('message');
    const letters = /[a-zA-Z]/;
    const numbers = /[0-9]/;
    if (passin.length >= 8 && passin.includes('-') && letters.test(passin) && numbers.test(passin)) {
        message.textContent = 'Password good';
        message.style.color = 'green';
        m1 = true;
    }
    else {
        message.textContent = 'Password requires: 8 characters, letters, numbers, and - symbol';
        message.style.color = 'red';
    }
    const message2 = document.getElementById('message2');
    const radiosOne = document.getElementsByName('color#1');
    let colorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            colorOne = radiosOne[i].value;
            break;
        }
    }
    console.log(colorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let colorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            colorTwo = radiosTwo[i].value;
            break;

        }
    }
    console.log(colorTwo);
    const radiosThree = document.getElementsByName('logos');
    let logo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            logo = radiosThree[i].value;
            break;
        }
    }
    console.log(logo);
    if (logo === 'none' || colorOne === 'none' || colorTwo === 'none' || schoolName === '' || userin === '' || passin === '') {
        message2.textContent = 'Enter answer for all';
        message2.style.color = 'red';
    }
    else {
        message2.textContent = 'You good';
        message2.style.color = 'green';
        m2 = true;
    }
    if (m1 === true && m2 === true) {
        window.location = "schoolManager.html";
    }
}