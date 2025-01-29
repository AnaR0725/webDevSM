import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-analytics.js";
import { getDatabase, ref, set, get, child, update, remove } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-database.js";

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
export function whichSchool(who) {
    console.log("hi");
    localStorage.setItem("school", who);
    console.log(who);
    console.log(who.charAt(who.length - 1));
    if (who.charAt(who.length - 1) === 'S') {
        console.log("hi");
        window.location = "studentSI.html";
    }
    else if (who.charAt(who.length - 1) === 'T') {
        console.log("hi");
        window.location = "teacherSI.html";
    }
    else if (who.charAt(who.length - 1) === 'A') {
        console.log("hi");
        window.location = "adminSI.html";
    }

}
export function reset() {
    let schools = [];
    localStorage.schools = JSON.stringify(schools);
    const dbRef = ref(database, 'schools/');
    return get(dbRef).then((snapshot) => {
        if (snapshot.exists()) {
            snapshot.forEach(childSnapshot => {
                schools.push(childSnapshot.val());
            });
            console.log(schools);
            localStorage.schools = JSON.stringify(schools);
            localStorage.setItem("allHeight", 150);
            schools = JSON.parse(localStorage.schools);
            console.log(schools[0].name);
            window.location = "schoolManager.html";

        } else {
            console.log('No data');
        }
    }).catch((error) => {
        console.error('Error getting data', error);
    })
    // let schools = [
    //     {
    //         "name": "Oakwook High School",
    //         "adUser": "admin#1",
    //         "adPass": "ohs1234-",
    //         "color1": "green",
    //         "color2": "yellow2",
    //         "logo": "treeLogo",
    //     },
    //     {
    //         "name": "Brookstone High School",
    //         "adUser": "admin#2",
    //         "adPass": "bhs1234-",
    //         "color1": "red",
    //         "color2": "green2",
    //         "logo": "pawLogo",
    //     },
    //     {
    //         "name": "Ravenswood High School",
    //         "adUser": "admin#3",
    //         "adPass": "rhs1234-",
    //         "color1": "blue",
    //         "color2": "green2",
    //         "logo": "birdLogo",
    //     },
    //     {
    //         "name": "Langford High School",
    //         "adUser": "admin#4",
    //         "adPass": "lhs1234-",
    //         "color1": "yellow",
    //         "color2": "red2",
    //         "logo": "starLogo",
    //     },
    // ]
}
export function check() {
    // reset();
    localStorage.setItem("allHeight", 150);
    let schools = null;
    schools = JSON.parse(localStorage.schools);

    console.log(schools);
    console.log(schools[1].name);
    let cO = 'none';
    let cT = 'none';
    let lo = 'none';
    let hs = 'none';
    let bhs = 'none';
    let i = 0;
    let theHS = "";
    let thebHS = "";
    let o = 0;
    let all = 'none';
    let newheight = 0;
    while (schools.length > o) {
        console.log("done");
        let schoolName = schools[o].name;
        console.log(schoolName);
        cO = schools[o].color1;
        console.log(cO);
        cT = schools[o].color2;
        console.log(cT);
        lo = schools[o].logo;
        console.log(lo);
        let fId = "b" + schoolName.split(' ')[0] + "HS";
        let sId = schoolName.split(' ')[0] + "HS";
        let stID = schoolName.split(' ')[0] + "S";
        let teID = schoolName.split(' ')[0] + "T";
        let adID = schoolName.split(' ')[0] + "A";
        const div = document.createElement('div');
        div.className = 's';
        div.innerHTML = ` 
            <button class="sc" id="${fId}">${schoolName}</button> 
            <div class="dd-content" id="${sId}"> 
                <a id="${stID}" class="hi" name= "${stID}" onclick="whichSchool('${stID}')">Student</a> 
                <a id="${teID}" class="hi" name="${teID}" onclick="whichSchool('${teID}')">Teacher</a> 
                <a id="${adID}" class="hi" name="${adID}" onclick="whichSchool('${adID}')">Admin</a> 
            </div> 
        `;
        document.getElementById('all').appendChild(div);
        console.log("done");
        hs = document.getElementById(sId);
        bhs = document.getElementById(fId);
        console.log(cO);
        if (cO === 'red') {
            bhs.style.backgroundColor = '#c92727';
            hs.style.backgroundColor = '#c27272';
        }
        else if (cO === 'yellow') {
            bhs.style.backgroundColor = '#ffa500';
            hs.style.backgroundColor = '#d8b065';
        }
        else if (cO === 'green') {
            bhs.style.backgroundColor = '#6b8e23';
            hs.style.backgroundColor = '#9bad76';
        }
        else if (cO === 'blue') {
            bhs.style.backgroundColor = '#191970';
            hs.style.backgroundColor = '#595997';
        }
        bhs.style.color = "white";
        all = document.getElementById('all');
        newheight = parseInt(localStorage.getItem("allHeight")) + 150;
        localStorage.allHeight = parseInt(localStorage.getItem("allHeight")) + 100;
        console.log(newheight);
        all.style.height = newheight + 'px';
        o++;
    }
}

export function adSchool() {
    console.log("hi");
    window.location = "addSchool.html";
    console.log("still Here");
}