import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-analytics.js";
import { getDatabase, ref, set, get, child, update, remove, push } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyCLxzuiu6toy7amlVaz6_J50BJfrk4c290",
    authDomain: "webdevsm-bb45e.firebaseapp.com",
    projectId: "webdevsm-bb45e",
    storageBucket: "webdevsm-bb45e.firebasestorage.app",
    messagingSenderId: "536404388124",
    appId: "1:536404388124:web:118ac352e0a6e6687ab2d9",
    measurementId: "G-C9GBXRL8PW"
};
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app);

export function addSchool(schoolId, name, adUser, adPass, color1, color2, logo) {
    set(ref(database, 'schools/' + schoolId), {
        name: name,
        adUser: adUser,
        adPass: adPass,
        color1: color1,
        color2: color2,
        logo: logo
    }).then(() => {
        console.log('School added successfully');
    }).catch((error) => {
        console.error('Error adding school', error);
    })
}
export function getSchool(schoolId) {
    const dbRef = ref(database);
    get(child(dbRef, 'schools/${schoolID}')).then((snapshot) => {
        if (snapshot.exists()) {
            const schoolData = snapshot.val();
            console.log('Fetched school data:', schoolData);
            document.getElementById('school-info').innerText = JSON.stringify(schoolData, null, 2);
        } else {
            console.log('No data available');
        }

    }).catch((error) => {
        console.error('Error fetching school data', error);
    });
}
export function updateSchool(schoolID, updatedData) {
    update(ref(database, 'schools/' + schoolID), updatedData).then(() => {
        console.log('School updated successfully');
    }).catch((error) => {
        console.error('Error updating school:', error);
    });
}
export function deleteSchool(schoolID) {
    remove(ref(database, 'schools/' + schoolID)).then(() => {
        console.log('School deleted successfully');
    }).catch((error) => {
        console.error('Error deleting school:', error);
    });
}
export function back() {
    window.location = "schoolManager.html";

}

export function setNew() {
    let m1 = false;
    let m2 = false;
    let schoolName = 'none';
    let userin = 'none';
    let passin = 'none';
    schoolName = document.getElementById("sn").value;
    schoolName = schoolName + " High School";
    console.log(schoolName);
    passin = document.getElementById("pass").value;
    userin = document.getElementById("user").value;
    const message = document.getElementById('message');
    const letters = /[a-zA-Z]/;
    const numbers = /[0-9]/;
    let schools = JSON.parse(localStorage.schools);
    let x = 0;
    let good = true;
    while (x < schools.length) {
        if (schools[x].name === schoolName) {
            message.textContent = 'School name already taken';
            message.style.color = 'red';
            good = false;
            break;
        }
        x++;
    }
    if (good === true) {
        console.log("good");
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

            if (passin.length >= 8 && passin.includes('-') && letters.test(passin) && numbers.test(passin)) {
                message.textContent = 'Password good';
                message.style.color = 'green';
                m1 = true;
            }
            else {
                message.textContent = 'Password requires: 8 characters, letters, numbers, and - symbol';
                message.style.color = 'red';
            }
            console.log(schoolName);
            console.log(userin);
            console.log(passin);
            console.log(colorOne);
            console.log(colorTwo);
            console.log(logo);
            let idS = schools.length + 1;
            addSchool(idS, schoolName, userin, passin, colorOne, colorTwo, logo);
            let newSchool = {
                "name": schoolName,
                "adUser": userin,
                "adPass": passin,
                "color1": colorOne,
                "color2": colorTwo,
                "logo": logo,
            };
            schools.push(newSchool);
            localStorage.schools = JSON.stringify(schools);
            schools = JSON.parse(localStorage.schools);
            console.log(schools[schools.length - 1].name);
            console.log(schools[schools.length - 1].adUser);
            console.log(schools[schools.length - 1].adPass);
            console.log(schools[schools.length - 1].color1);
            console.log(schools[schools.length - 1].color2);
            console.log(schools[schools.length - 1].logo);
            if (m1 === true && m2 === true) {
                // window.location = "schoolManager.html";
                console.log("hi");
            }
        }
    }
}