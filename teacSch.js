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

export function addTeacher(teacherId, name, teUser, tePass, schoolName) {
    set(ref(database, 'teachers/' + teacherId), {
        name: name,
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
export function check() {
    let teacher = localStorage.getItem("teacher");
    console.log(teacher);
    const mess = document.getElementById("message");
    let val = localStorage.getItem("school");
    console.log(val);
    let adIn = document.getElementById('bod');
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
    sn.textContent = teacher;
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

    const back = document.getElementById('back');
    const sch = document.getElementById('sch');
    //top right bottom left
    back.style.margin = "13px 5px 10px 30px";
    sch.style.margin = "13px 5px 10px 30px";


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
    let teachers = JSON.parse(localStorage.teachers);
    let courses = JSON.parse(localStorage.courses);
    let x = 0;
    while (courses.length > x) {
        if (courses[x].period === "1") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('first').appendChild(th1);
                document.getElementById('first').appendChild(th2);
            }
        }
        else if (courses[x].period === "2") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('second').appendChild(th1);
                document.getElementById('second').appendChild(th2);
            }
        }
        else if (courses[x].period === "3") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('third').appendChild(th1);
                document.getElementById('third').appendChild(th2);
            }
        }
        else if (courses[x].period === "4") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('forth').appendChild(th1);
                document.getElementById('forth').appendChild(th2);
            }
        }
        else if (courses[x].period === "5") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('fifth').appendChild(th1);
                document.getElementById('fifth').appendChild(th2);
            }
        }
        else if (courses[x].period === "6") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('sixth').appendChild(th1);
                document.getElementById('sixth').appendChild(th2);
            }
        }
        else if (courses[x].period === "7") {
            console.log(courses[x].name)
            if (courses[x].coTeach.includes(teacher)) {
                const th1 = document.createElement('th');
                const th2 = document.createElement('th');
                let nameC = courses[x].name;
                let stuC = courses[x].coStudsIn.split(",");
                th1.className = 's';
                th1.innerHTML = ` 
                <th name="f">${nameC}<th>
                `;
                let y = 0;
                let tex = "";
                while (stuC.length > y) {
                    if (y === stuC.length - 1) {
                        tex += stuC[y];
                        y++;
                    }
                    else {
                        tex += stuC[y] + "\n";
                        y++;
                    }
                }
                th2.className = 's';
                th2.innerHTML = ` 
                <th name="f" >${tex}<th>
                `;
                document.getElementById('seventh').appendChild(th1);
                document.getElementById('seventh').appendChild(th2);
            }
        }
        x++;
    }
}

export function goo(where) {
    if (where === "sch") {
        window.location = "stuSchedule.html";
    }
    else if (where === "back") {
        window.location = "teacherSI.html";
    }
    else if (where === "head") {
        window.location = "teacherInfo.html";
    }
}