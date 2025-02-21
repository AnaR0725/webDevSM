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

export function addTeacher(teacherId, name, periods, teUser, tePass, schoolName) {
    set(ref(database, 'teachers/' + teacherId), {
        name: name,
        periods: periods,
        teUser: teUser,
        tePass: tePass,
        schoolName: schoolName
    }).then(() => {
        console.log('Teacher added successfully');
    }).catch((error) => {
        console.error('Error adding teacher', error);
    })
}
export function getTeacher(teacherId) {
    const dbRef = ref(database);
    get(child(dbRef, 'teachers/${teacherId}')).then((snapshot) => {
        if (snapshot.exists()) {
            const teacherData = snapshot.val();
            console.log('Fetched teacher data:', teacherData);
            document.getElementById('teacher-info').innerText = JSON.stringify(teacherData, null, 2);
        } else {
            console.log('No data available');
        }

    }).catch((error) => {
        console.error('Error fetching teacher data', error);
    });
}
export function updateTeacher(teacherId, updatedData) {
    update(ref(database, 'teachers/' + teacherId), updatedData).then(() => {
        console.log('teacher updated successfully');
    }).catch((error) => {
        console.error('Error updating teacher:', error);
    });
}
export function deleteTeacher(teacherId) {
    remove(ref(database, 'teachers/' + teacherId)).then(() => {
        console.log('teacher deleted successfully');
    }).catch((error) => {
        console.error('Error deleting teacher:', error);
    });
}
export function enterTea() {
    console.log("hi");
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let schoolName = val.substring(0, val.length - 1);
    let teachers = JSON.parse(localStorage.teachers);
    const mess = document.getElementById("message");
    const nameT = document.getElementById("nameT").value;
    const userT = document.getElementById("userT").value;
    const passT = document.getElementById("passT").value;
    console.log(nameT);
    console.log(userT);
    console.log(passT);
    const letters = /[a-zA-Z]/;
    const numbers = /[0-9]/;
    let x = 0;
    let good = true;
    while (x < teachers.length) {
        if (teachers[x].name === nameT && teachers[x].schoolName == schoolName) {
            mess.textContent = 'Teacher name already taken';
            mess.style.color = 'red';
            good = false;
            break;
        }
        x++;
    }

    if (good === true) {
        x = 0;
        while (x < teachers.length) {
            if (teachers[x].teUser === userT && teachers[x].tePass == passT) {
                mess.textContent = 'Password and Username already taken';
                mess.style.color = 'red';
                good = false;
                break;
            }
            x++;
        }
        if (good === true) {
            if (passT.length >= 8 && passT.includes('-') && letters.test(passT) && numbers.test(passT)) {
                mess.textContent = 'Password good';
                mess.style.color = 'green';
                addTeacher(teachers.length + 1, nameT, "", userT, passT, schoolName);
                window.location = "admAT.html";
            }
            else {
                mess.textContent = 'Password requires: 8 characters, letters, numbers, and - symbol';
                mess.style.color = 'red';
            }

        }
    }
}
export function check() {
    localStorage.setItem("didDel", "do");
    let val = localStorage.getItem("school");
    console.log(val);
    let adIn = document.getElementById('adIn');
    let schools = JSON.parse(localStorage.schools);
    let name = 'none';
    let cO = 'none';
    let cT = 'none';
    let lo = 'none';
    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name;
            console.log(name);
            cO = schools[i].color1;
            console.log(cO);
            cT = schools[i].color2;
            console.log(cT);
            lo = schools[i].logo;
            console.log(lo);
            break;
        }
        i++;
    }
    const sn = document.getElementById('head');
    const adHead = document.getElementById('heading');
    sn.textContent = name;
    if (cO === 'red') {
        adIn.style.backgroundColor = '#c92727';
        adHead.style.backgroundColor = '#c27272';
    }
    else if (cO === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
        adHead.style.backgroundColor = '#d8b065';
    }
    else if (cO === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
        adHead.style.backgroundColor = '#9bad76';
    }
    else if (cO === 'blue') {
        adIn.style.backgroundColor = '#191970';
        adHead.style.backgroundColor = '#595997';
    }
    const tform = document.getElementById('formT');
    tform.style.backgroundColor = 'white';

    const sl = document.getElementById('sl');
    const as = document.getElementById('as');
    const at = document.getElementById('at');
    const ac = document.getElementById('ac');
    const back = document.getElementById('back');
    sl.style.height = "60px";
    as.style.height = "60px";
    at.style.height = "60px";
    ac.style.height = "60px";
    back.style.height = "60px";
    sl.style.width = "100px";
    as.style.width = "100px";
    at.style.width = "100px";
    ac.style.width = "100px";
    back.style.width = "100px";
    sl.style.textAlign = "center";
    as.style.textAlign = "center";
    at.style.textAlign = "center";
    ac.style.textAlign = "center";
    back.style.textAlign = "center";
    sl.style.margin = "10px 7px 10px 7px";
    as.style.margin = "10px 7px 10px 7px";
    at.style.margin = "10px 7px 10px 7px";
    ac.style.margin = "10px 7px 10px 7px";
    back.style.margin = "35px 7px 10px 7px";
    const ologoC = document.getElementById('logoC');
    if (lo === "treeLogo") {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "trr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "try.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tby.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "trg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "trb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
    }
    else if (lo === 'pawLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "prr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "pry.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pby.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "prg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "prb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
    }
    else if (lo === 'birdLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "brr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "bry.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bby.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "brg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "brb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
    }
    else if (lo === 'flowerLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "frr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "fry.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fby.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "frg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "frb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
    }
    else if (lo === 'starLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "srr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbr.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "sry.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgy.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sby.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "srg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbg.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "srb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbb.png";
                ologoC.style.height = '80px';
                ologoC.style.width = '80px';
            }
        }
    }
    ologoC.style.padding = "7px 7px 10px 7px";
    let teachers = [];
    localStorage.teachers = JSON.stringify(teachers);
    const dbRef = ref(database, 'teachers/');
    return get(dbRef).then((snapshot) => {
        if (snapshot.exists()) {
            snapshot.forEach(childSnapshot => {
                teachers.push(childSnapshot.val());
            });
            console.log(teachers);
            localStorage.teachers = JSON.stringify(teachers);
            teachers = JSON.parse(localStorage.teachers);
            console.log(teachers[0].name);
        } else {
            console.log('No data');
        }
    }).catch((error) => {
        console.error('Error getting data', error);
    })
}
export function listT() {
    const doneIt = localStorage.getItem("didDel");
    console.log(doneIt);
    if (doneIt === "do") {
        console.log("listT");
        let val = localStorage.getItem("school");
        console.log(val);
        let schools = JSON.parse(localStorage.schools);
        let name = 'none';
        let cO = 'none';
        let cT = 'none';
        let lo = 'none';

        let i = 0;
        while (schools.length > i) {
            if (val.includes(schools[i].name.split(' ')[0])) {
                name = schools[i].name.split(' ')[0];
                console.log(name);
                cO = schools[i].color1;
                console.log(cO);
                cT = schools[i].color2;
                console.log(cT);
                lo = schools[i].logo;
                console.log(lo);
                break;
            }
            i++;
        }
        const teachers = JSON.parse(localStorage.teachers);
        console.log(teachers);
        let o = 0;
        while (teachers.length > o) {
            if (teachers[o].schoolName === name) {
                console.log(name)
                console.log(teachers[o].schoolName)
                let teacherName = teachers[o].name;
                console.log(teacherName);
                let id = o + "t";
                const div = document.createElement('div');
                div.className = 's';
                div.innerHTML = ` 
            <a class="dropdown-content" id="${id}" onclick="deletE('${teacherName}')">${teacherName}</a> 
            `;
                document.getElementById('myDropdown').appendChild(div);
                let but = document.getElementById("myDropdown");
                but.style.width = "200px";
                div.style.border = "2px solid black";
                but.style.marginTop = "0px";
                if (cT === 'red2') {
                    but.style.backgroundColor = '#c92727';
                }
                else if (cT === 'yellow2') {
                    but.style.backgroundColor = '#ffa500';
                }
                else if (cT === 'green2') {
                    but.style.backgroundColor = '#6b8e23';
                }
                else if (cT === 'blue2') {
                    but.style.backgroundColor = '#191970';
                }
            }
            o++;
        }
        console.log("done");
        localStorage.didDel = "no";
    }
    else if (doneIt === "no") {
        localStorage.didDel = "do";
        window.location = "admAT.html";
    }
    console.log("hi wtf");
}
export function deletE(tn) {
    console.log(tn);
    let teachers = JSON.parse(localStorage.teachers);
    console.log(teachers);
    let o = 0;
    let val = localStorage.getItem("school");
    console.log(val);
    let schools = JSON.parse(localStorage.schools);
    let name = 'none';

    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name.split(' ')[0];
            console.log(name);
            break;
        }
        i++;
    }
    while (teachers.length > o) {
        if (teachers[o].name === tn && teachers[o].schoolName === name) {
            let a = 0;
            let teacherss = JSON.parse(localStorage.teachers);
            while (teacherss.length > a) {
                console.log(teacherss.length + ", " + a);
                deleteTeacher(a + 1);
                a++;
            }
            let teachersss = JSON.parse(localStorage.teachers);
            console.log("delete: " + teachersss[o].name);
            console.log(teachersss);
            teachersss.splice(o, 1);
            console.log(teachersss);
            let b = 0;
            while (teachersss.length > b) {
                console.log(teachersss[b].name);
                addTeacher(b + 1, teachersss[b].name, teachersss[b].periods, teachersss[b].teUser, teachersss[b].tePass, teachersss[b].schoolName);
                b++;
            }
            window.location = "admAT.html";
            break
        }
        o++;
    }
}
export function goAll() {
    window.location = "adminAll.html";
}
export function goo(where) {
    console.log("hi");
    if (where === "sl") {
        window.location = "adminInfo.html";
    }
    else if (where === "as") {
        window.location = "admAS.html";
    }
    else if (where === "at") {
        window.location = "admAT.html";
    }
    else if (where === "ac") {
        let students = [];
        localStorage.students = JSON.stringify(students);
        const dbRef = ref(database, 'students/');
        return get(dbRef).then((snapshot) => {
            if (snapshot.exists()) {
                snapshot.forEach(childSnapshot => {
                    students.push(childSnapshot.val());
                });
                console.log(students);
                localStorage.students = JSON.stringify(students);
                localStorage.studentsOut = JSON.stringify(students);
                localStorage.setItem("couName", "");
                localStorage.setItem("couTeach", "");
                let studentsIn = [];
                localStorage.studentsIn = JSON.stringify(studentsIn);
                students = JSON.parse(localStorage.students);
                console.log(students[0].name);
                window.location = "admAC.html";
            } else {
                console.log('No data');
            }
        }).catch((error) => {
            console.error('Error getting data', error);
        })
    }
    else if (where === "back") {
        window.location = "adminSI.html";
    }

    else if (where === "main") {
        window.location = "adminAll.html";
    }
}