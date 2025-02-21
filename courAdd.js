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

export function addCourse(courseId, name, period, coTeach, coStudsIn, coStudsOut, schoolName) {
    set(ref(database, 'courses/' + courseId), {
        name: name,
        period: period,
        coTeach: coTeach,
        coStudsIn: coStudsIn,
        coStudsOut: coStudsOut,
        schoolName: schoolName
    }).then(() => {
        console.log('Course added successfully');
    }).catch((error) => {
        console.error('Error adding Course', error);
    })
}
export function getCourse(courseId) {
    const dbRef = ref(database);
    get(child(dbRef, 'courses/${courseId}')).then((snapshot) => {
        if (snapshot.exists()) {
            const CourseData = snapshot.val();
            console.log('Fetched Course data:', CourseData);
            document.getElementById('Course-info').innerText = JSON.stringify(CourseData, null, 2);
        } else {
            console.log('No data available');
        }

    }).catch((error) => {
        console.error('Error fetching Course data', error);
    });
}
export function updateCourse(courseId, updatedData) {
    update(ref(database, 'courses/' + courseId), updatedData).then(() => {
        console.log('Course updated successfully');
    }).catch((error) => {
        console.error('Error updating Course:', error);
    });
}
export function deleteCourse(courseId) {
    remove(ref(database, 'courses/' + courseId)).then(() => {
        console.log('Course deleted successfully');
    }).catch((error) => {
        console.error('Error deleting Course:', error);
    });
}
export function addStudent(studentId, name, periods, stUser, stPass, schoolName) {
    set(ref(database, 'students/' + studentId), {
        name: name,
        periods: periods,
        stUser: stUser,
        stPass: stPass,
        schoolName: schoolName
    }).then(() => {
        console.log('Student added successfully');
    }).catch((error) => {
        console.error('Error adding Student', error);
    })
}
export function getStudent(studentId) {
    const dbRef = ref(database);
    get(child(dbRef, 'students/${studentId}')).then((snapshot) => {
        if (snapshot.exists()) {
            const StudentData = snapshot.val();
            console.log('Fetched Student data:', StudentData);
            document.getElementById('Student-info').innerText = JSON.stringify(StudentData, null, 2);
        } else {
            console.log('No data available');
        }

    }).catch((error) => {
        console.error('Error fetching Student data', error);
    });
}
export function updateStudent(studentId, updatedData) {
    update(ref(database, 'students/' + studentId), updatedData).then(() => {
        console.log('Student updated successfully');
    }).catch((error) => {
        console.error('Error updating Student:', error);
    });
}
export function deleteStudent(studentId) {
    remove(ref(database, 'students/' + studentId)).then(() => {
        console.log('Student deleted successfully');
    }).catch((error) => {
        console.error('Error deleting Student:', error);
    });
}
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
export function check() {
    let upCha = document.getElementById("change");
    upCha.style.visibility = "hidden";
    let deletee = document.getElementById("dele");
    deletee.style.visibility = "hidden";
    let val = localStorage.getItem("school");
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
            cO = schools[i].color1;
            cT = schools[i].color2;
            lo = schools[i].logo;
            break;
        }
        i++;
    }
    const sn = document.getElementById('head');
    const adHead = document.getElementById('heading');
    const coNa = document.getElementById('nameT');
    let coAn = localStorage.getItem("couName");
    coNa.value = coAn;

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
    localStorage.setItem("didDel", "do");
    localStorage.setItem("thisOne", " ");
    name = name.split(" ")[0];
    studsMake();
    let teachers = [];
    teachers = JSON.parse(localStorage.teachers);
    console.log(teachers);
    let coTe = localStorage.getItem("couTeach");
    let a = 0;
    while (teachers.length > a) {
        if (teachers[a].schoolName === name) {
            console.log(name)
            console.log(teachers[a].schoolName)
            let teacherName = teachers[a].name;
            console.log(teacherName);
            let id = a + "t";
            const div = document.createElement('div');
            div.className = 's';
            div.innerHTML = ` 
            <input type="radio" id="${id}" name="teacher" value="${teacherName}>
            <label for="${id} id="lab${id}">${teacherName}</label> 
            `;
            document.getElementById('teach').appendChild(div);
            let teN = document.getElementById(id);
            if (teacherName === coTe) {
                teN.checked = true;
            }
        }
        a++;
    }
}
export function studsMake() {
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let name = 'none';
    let cO = 'none';
    let cT = 'none';
    let lo = 'none';
    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name;
            cO = schools[i].color1;
            cT = schools[i].color2;
            lo = schools[i].logo;
            break;
        }
        i++;
    }
    name = name.split(" ")[0];
    let studentsOut = JSON.parse(localStorage.studentsOut);
    let studentsIn = JSON.parse(localStorage.studentsIn);
    let o = 0;

    while (studentsOut.length > o) {
        if (studentsOut[o].schoolName === name) {
            console.log(name)
            console.log(studentsOut[o].schoolName)
            let studensname = studentsOut[o].name;
            console.log(studensname);
            let id = o + "s";
            const div = document.createElement('div');
            div.className = 'outs';
            div.innerHTML = ` 
                    <a class="outs" tabindex="1" onclick="thisOne('${studensname}')" id="lab${id}">${studensname}</a> 
                    `;
            document.getElementById('studsOut').appendChild(div);
            let but = document.getElementById("studsOut");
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
    o = 0;
    console.log("again");
    while (studentsIn.length > o) {
        if (studentsIn[o].schoolName === name) {
            console.log("what");
            let studensname = studentsIn[o].name;
            let id = o + "s";
            const div2 = document.createElement('div');
            div2.className = 'ins';
            div2.innerHTML = ` 
                    <a class="ins" tabindex="1" onclick="thisOne('${studensname}')" id="lab${id}">${studensname}</a> 
                    `;
            document.getElementById('studsIn').appendChild(div2);
            let but = document.getElementById("studsIn");
            let part = document.getElementById("lab" + id);
            part.style.height = "10px";
            but.style.width = "200px";
            div2.style.border = "2px solid black";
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
}
export function doPls(what) {
    if (what === "remi") {
        console.log("hi");
        let courses = [];
        localStorage.courses = JSON.stringify(courses);
        const dbRef = ref(database, 'courses/');
        return get(dbRef).then((snapshot) => {

            if (snapshot.exists()) {
                snapshot.forEach(childSnapshot => {
                    courses.push(childSnapshot.val());
                });
                console.log(courses);
                localStorage.courses = JSON.stringify(courses);
                courses = JSON.parse(localStorage.courses);
                console.log(courses[0].name);
                remi();
            } else {
                console.log('No data');
                remi();
            }

        }).catch((error) => {
            console.error('Error getting data', error);
        })
    }
    else if (what === "enterCou") {
        console.log("hi");
        let courses = [];
        localStorage.courses = JSON.stringify(courses);
        const dbRef = ref(database, 'courses/');
        return get(dbRef).then((snapshot) => {

            if (snapshot.exists()) {
                snapshot.forEach(childSnapshot => {
                    courses.push(childSnapshot.val());
                });
                console.log(courses);
                localStorage.courses = JSON.stringify(courses);
                courses = JSON.parse(localStorage.courses);
                console.log(courses[0].name);
                doPls('teDone');
            } else {
                console.log('No data');
                doPls('teDone');
            }

        }).catch((error) => {
            console.error('Error getting data', error);
        })
    }
    else if (what === "teDone") {
        console.log("hi");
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
                doPls('stDone');
            } else {
                console.log('No data');
                doPls('stDone');
            }

        }).catch((error) => {
            console.error('Error getting data', error);
        })
    }
    else if (what === "stDone") {
        console.log("hi");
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
                students = JSON.parse(localStorage.students);
                console.log(students[0].name);
                enterCou();
            } else {
                console.log('No data');
                enterCou();
            }

        }).catch((error) => {
            console.error('Error getting data', error);
        })
    }
}
export function remi() {
    const doneIt = localStorage.getItem("didDel");
    if (doneIt === "do") {
        let val = localStorage.getItem("school");
        let schools = JSON.parse(localStorage.schools);
        let name = 'none';
        let cO = 'none';
        let cT = 'none';
        let lo = 'none';

        let i = 0;
        while (schools.length > i) {
            if (val.includes(schools[i].name.split(' ')[0])) {
                name = schools[i].name.split(' ')[0];
                cO = schools[i].color1;
                cT = schools[i].color2;
                lo = schools[i].logo;
                break;
            }
            i++;
        }
        const courses = JSON.parse(localStorage.courses);
        let o = 0;
        while (courses.length > o) {
            if (courses[o].schoolName === name) {
                let courseName = courses[o].name;
                let id = o + "c";
                const div = document.createElement('div');
                div.className = 's';
                div.innerHTML = ` 
            <a class="dropdown-content" id="${id}" onclick="ope('${courseName}')">${courseName}</a> 
            `;
                document.getElementById('myDropdown').appendChild(div);
                let but = document.getElementById("myDropdown");
                but.style.width = "200px";
                div.style.border = "2px solid black"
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
        localStorage.didDel = "no";
    }
    else if (doneIt === "no") {
        localStorage.didDel = "do";
        localStorage.couName = "";
        localStorage.couTeach = "";
        let students = JSON.parse(localStorage.students);
        localStorage.studentsOut = JSON.stringify(students);
        let studentsIn = [];
        localStorage.studentsIn = JSON.stringify(studentsIn);
        window.location = "admAC.html";
    }
}
export function ope(cn) {
    let courses = JSON.parse(localStorage.courses);
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let students = JSON.parse(localStorage.students);
    let name = 'none';
    let subBut = document.getElementById("submit");
    subBut.disabled = true;
    let upCha = document.getElementById("change");
    upCha.style.visibility = "visible";
    let deletee = document.getElementById("dele");
    deletee.style.visibility = "visible";
    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name.split(' ')[0];
            break;
        }
        i++;
    }
    let x = 0;
    let cName = "none";
    let teach = "none";
    let studsIn = "none";
    let studsOut = "none";
    while (courses.length > x) {
        if (courses[x].name === cn && courses[x].schoolName === name) {
            cName = courses[x].name;
            teach = courses[x].coTeach;
            studsIn = courses[x].coStudsIn.split(',');
            studsOut = courses[x].coStudsOut.split(',');
            break;
        }
        x++;
    }
    console.log(studsIn);
    console.log(studsOut);
    let nameE = document.getElementById("nameT");
    nameE.value = cName;
    let sI = [];
    let sO = [];
    let a = 0;
    let b = 0;
    while (studsIn.length > a) {
        b = 0;
        while (students.length > b) {
            if (students[b].name === studsIn[a]) {
                sI.push(students[b]);
            }
            b++;
        }
        a++;
    }
    a = 0;
    b = 0;
    while (studsOut.length > a) {
        b = 0;
        while (students.length > b) {
            if (students[b].name === studsOut[a]) {
                sO.push(students[b]);
                break;
            }
            b++;
        }
        a++;
    }
    console.log(sI);
    console.log(sO);
    localStorage.studentsOut = JSON.stringify(sO);
    localStorage.studentsIn = JSON.stringify(sI);
    let inS = document.getElementById("studsIn");
    inS.innerHTML = '';
    let outS = document.getElementById("studsOut");
    outS.innerHTML = '';
    studsMake();
    let radioTeach = document.getElementsByName("teacher");
    let realTeach = Array.from({ length: radioTeach.length });
    let y = 0;
    while (radioTeach.length > y) {
        realTeach[y] = radioTeach[y].value.substring(0, radioTeach[y].value.indexOf(">"));
        radioTeach[y].checked = false;
        y++;
    }
    y = 0;
    while (realTeach.length > y) {
        if (realTeach[y] === teach) {
            radioTeach[y].checked = true;
            break;
        }
        y++;
    }
    localStorage.setItem("courseChange", cName);
}
export function enterCou() {
    console.log("add");
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let studentsI = JSON.parse(localStorage.students);
    let studentsIn = JSON.parse(localStorage.studentsIn);
    let studentsOut = JSON.parse(localStorage.studentsOut);
    let schoolName = val.substring(0, val.length - 1);
    let courses = JSON.parse(localStorage.courses);
    let teachers = JSON.parse(localStorage.teachers);
    console.log(courses);
    const mess = document.getElementById("message");
    const nameT = document.getElementById("nameT").value;
    let x = 0;
    let good = "0";
    while (x < courses.length) {
        console.log(x);
        if (courses[x].name === nameT && courses[x].schoolName == schoolName) {
            mess.textContent = 'Course name already taken';
            mess.style.color = 'red';
            console.log("taken");
            good = "1";
            break;
        }
        x++;
    }
    if (good === "0") {
        let period = "none";
        let radioPeriod = document.getElementsByName("period");
        let w = 0;
        while (radioPeriod.length > w) {
            if (radioPeriod[w].checked) {
                period = radioPeriod[w].value;
                console.log(period);
                break;
            }
            w++;
        }
        let welp = 0;
        let teacher = "none";
        let radioTeach = document.getElementsByName("teacher");
        let y = 0;
        let o = 0;
        console.log(teachers[1].name);
        while (radioTeach.length > y) {
            if (radioTeach[y].checked) {
                let here2 = radioTeach[y].value.indexOf(">");
                teacher = radioTeach[y].value.substring(0, here2);
                o = 0;
                while (teachers.length > o) {
                    console.log(teachers[o].periods);
                    if (teachers[o].name === teacher) {
                        console.log(teachers[o].periods);
                        if (teachers[o].periods.includes(period)) {
                            welp = 1;
                            break;
                        }
                        else {
                            updateTeacher(o + 1, { name: teachers[o].name, periods: teachers[o].periods + period, teUser: teachers[o].teUser, tePass: teachers[o].tePass, schoolName: teachers[o].schoolName });
                            break;
                        }
                        console.log(teachers[o].name);
                        console.log(teachers[o].periods + " and " + period);
                    }
                    o++;
                }
                break;
            }
            y++;
        }
        let nope = 0;
        let s = 0;
        let students = "";
        let studentsO = "";
        if (studentsIn.length > 0) {
            let w = 0;
            while (studentsIn.length > w) {
                while (studentsI.length > s) {
                    if (studentsI[s].name === studentsIn[w].name) {
                        if (studentsI[s].periods.includes(period)) {
                            nope = 1;
                            break;
                        }
                        else {
                            students = students + studentsIn[w].name + ",";
                            updateStudent(s + 1, { name: studentsI[s].name, periods: studentsI[s].periods + period, stUser: studentsI[s].stUser, stPass: studentsI[s].stPass, schoolName: studentsI[s].schoolName });
                            break;
                        }
                        console.log(studentsI[s].periods + " and " + period);
                    }
                    s++;
                }
                s = 0;
                w++;
            }
            let q = 0;
            while (studentsOut.length > q) {
                if (studentsOut[q].schoolName === schoolName) {
                    studentsO = studentsO + studentsOut[q].name + ",";
                }
                q++;
            }
        }
        console.log(students);

        if (welp === 0 && nope === 0 && good === "0" && studentsIn.length > 0 && teacher !== "none") {
            console.log("good");
            addCourse(courses.length + 1, nameT, period, teacher, students, studentsO, schoolName);
            let c = {
                name: nameT,
                period: period,
                coTeach: teacher,
                coStudsIn: students,
                coStudsOut: studentsO,
                schoolName: schoolName
            }
            courses.push(c);
            let hi = [];
            localStorage.courses = JSON.stringify(courses);
            localStorage.studentsOut = JSON.stringify(studentsI);
            localStorage.studentsIn = JSON.stringify(hi);
            localStorage.couName = "";
            localStorage.couTeach = "";
            mess.textContent = 'Course Added (Refresh)';
            mess.style.color = 'green';
        }
        else if (nope === 1) {
            console.log("nope");
            mess.textContent = 'One of these students already has a ' + period + ' period';
            mess.style.color = 'red';
        }
        else if (welp === 1) {
            console.log("welp");
            mess.textContent = 'This teacher already has a ' + period + ' period';
            mess.style.color = 'red';
        }
        else {
            mess.textContent = 'Information missing';
            mess.style.color = 'red';
        }

    }

}
export function upCha() {
    let couName = localStorage.getItem("courseChange");
    let val = localStorage.getItem("school");
    let schoolName = val.substring(0, val.length - 1);
    let courses = JSON.parse(localStorage.courses);
    const mess = document.getElementById("message");
    const nameT = document.getElementById("nameT").value;
    let studentsI = JSON.parse(localStorage.students);
    let studentsIn = JSON.parse(localStorage.studentsIn);
    let studentsOut = JSON.parse(localStorage.studentsOut);
    let x = 0;
    let good = true;
    let once = 0;
    while (x < courses.length) {
        if (courses[x].name === nameT && courses[x].schoolName == schoolName && once === 0) {
            once++;
        }
        else if (courses[x].name === nameT && courses[x].schoolName == schoolName) {
            mess.textContent = 'Course name already taken';
            mess.style.color = 'red';
            good = false;
            break;
        }
        x++;
    }
    let students = "";
    let studentsO = "";
    if (studentsIn.length > 0) {
        let w = 0;
        while (studentsIn.length > w) {
            students = students + studentsIn[w].name + ",";
            w++;
        }
        let q = 0;
        while (studentsOut.length > q) {
            if (studentsOut[q].schoolName === schoolName) {
                studentsO = studentsO + studentsOut[q].name + ",";
            }
            q++;
        }
    }
    console.log(students);
    let teacher = "none";
    let radioTeach = document.getElementsByName("teacher");
    let y = 0;
    while (radioTeach.length > y) {
        if (radioTeach[y].checked) {
            let here2 = radioTeach[y].value.indexOf(">");
            teacher = radioTeach[y].value.substring(0, here2);
            break;
        }
        y++;
    }
    let w = 0;
    while (courses.length > w) {
        if (courses[w].name === couName && courses[w].schoolName === schoolName) {
            break;
        }
        w++;
    }
    if (good === true && students.length > 0 && teacher !== "none") {
        updateCourse(w + 1, { name: nameT, coTeach: teacher, coStudsIn: students, coStudsOut: studentsO, schoolName: schoolName });
        let hi = [];
        localStorage.courses = JSON.stringify(courses);
        localStorage.studentsOut = JSON.stringify(studentsI);
        localStorage.studentsIn = JSON.stringify(hi);
        localStorage.couName = "";
        localStorage.couTeach = "";
        window.location = "admAC.html";
    }
    else if (good === true) {
        mess.textContent = 'Information missing';
        mess.style.color = 'red';
    }
}
export function deletE() {
    let courses = JSON.parse(localStorage.courses);
    let o = 0;
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let studentsI = JSON.parse(localStorage.students);
    let name = 'none';
    let cn = localStorage.getItem("courseChange");
    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name.split(' ')[0];
            break;
        }
        i++;
    }
    while (courses.length > o) {
        if (courses[o].name === cn && courses[o].schoolName === name) {
            let a = 0;
            let coursess = JSON.parse(localStorage.courses);
            while (coursess.length > a) {
                deleteCourse(a + 1);
                a++;
            }
            let coursesss = JSON.parse(localStorage.courses);
            coursesss.splice(o, 1);
            let b = 0;
            while (coursesss.length > b) {
                addCourse(b + 1, coursesss[b].name, coursesss[b].coTeach, coursesss[b].coStudsIn, coursesss[b].coStudsOut, coursesss[b].schoolName);
                b++;
            }
            let hi = [];
            localStorage.courses = JSON.stringify(courses);
            localStorage.studentsOut = JSON.stringify(studentsI);
            localStorage.studentsIn = JSON.stringify(hi);
            localStorage.couName = "";
            localStorage.couTeach = "";
            window.location = "admAC.html";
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
export function removeIt() {
    let moStu = localStorage.getItem("thisOne");
    if (moStu !== " ") {
        console.log(moStu);
        let studentsOut = JSON.parse(localStorage.studentsOut);
        let studentsIn = JSON.parse(localStorage.studentsIn);
        let x = 0;
        while (studentsIn.length > x) {
            if (studentsIn[x].name === moStu) {
                studentsOut.push(studentsIn[x]);
                studentsIn.splice(x, 1);
                console.log(studentsOut);
                console.log(studentsIn);
                localStorage.studentsOut = JSON.stringify(studentsOut);
                localStorage.studentsIn = JSON.stringify(studentsIn);
                const coNa = document.getElementById('nameT');
                localStorage.couName = coNa.value;
                let teacher = "none";
                let radioTeach = document.getElementsByName("teacher");
                let y = 0;
                while (radioTeach.length > y) {
                    if (radioTeach[y].checked) {
                        let here2 = radioTeach[y].value.indexOf(">");
                        teacher = radioTeach[y].value.substring(0, here2);
                        break;
                    }
                    y++;
                }
                localStorage.couTeach = teacher;
                let inS = document.getElementById("studsIn");
                inS.innerHTML = '';
                let outS = document.getElementById("studsOut");
                outS.innerHTML = '';
                studsMake();
            }
            x++;
        }
    }

}
export function addIt() {
    let moStu = localStorage.getItem("thisOne");
    if (moStu !== " ") {
        console.log(moStu);
        let studentsOut = JSON.parse(localStorage.studentsOut);
        let studentsIn = JSON.parse(localStorage.studentsIn);
        let x = 0;
        while (studentsOut.length > x) {
            if (studentsOut[x].name === moStu) {
                studentsIn.push(studentsOut[x]);
                studentsOut.splice(x, 1);
                console.log(studentsOut);
                console.log(studentsIn);
                localStorage.studentsOut = JSON.stringify(studentsOut);
                localStorage.studentsIn = JSON.stringify(studentsIn);
                const coNa = document.getElementById('nameT');
                localStorage.couName = coNa.value;
                let teacher = "none";
                let radioTeach = document.getElementsByName("teacher");
                let y = 0;
                while (radioTeach.length > y) {
                    if (radioTeach[y].checked) {
                        let here2 = radioTeach[y].value.indexOf(">");
                        teacher = radioTeach[y].value.substring(0, here2);
                        break;
                    }
                    y++;
                }
                localStorage.couTeach = teacher;
                let inS = document.getElementById("studsIn");
                inS.innerHTML = '';
                let outS = document.getElementById("studsOut");
                outS.innerHTML = '';
                studsMake();
            }
            x++;
        }
    }
}
export function seaIt(side) {
    let students = JSON.parse(localStorage.students);
    let hi = [];
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let name = 'none';
    let i = 0;
    while (schools.length > i) {
        if (val.includes(schools[i].name.split(' ')[0])) {
            name = schools[i].name;
            break;
        }
        i++;
    }
    console.log(name);
    if (side === 'L') {
        console.log("Left");
        let inW = document.getElementById("whoO");
        let studentsIn = JSON.parse(localStorage.studentsIn);
        let here1 = 0;
        if (inW.value === "") {
            console.log("none");
            hi = [];
            localStorage.studentsOut = JSON.stringify(students);
            localStorage.studentsIn = JSON.stringify(hi);
            let inS = document.getElementById("studsIn");
            inS.innerHTML = '';
            let outS = document.getElementById("studsOut");
            outS.innerHTML = '';
            studsMake();
        }
        else {
            let x = 0;
            let heyyy = 0;
            while (students.length > x) {
                if (students[x].name === inW.value) {
                    let w = 0;
                    while (studentsIn.length > w) {
                        if (studentsIn[w].name === inW.value) {
                            here1 = 1;
                            break;
                        }
                        w++;
                    }
                    if (here1 === 0) {
                        hi.push(students[x]);
                        console.log(hi);
                        heyyy = 1;
                        break;
                    }
                }
                x++;
            }
            if (heyyy === 1) {
                console.log("hii");
                x = 0;
                while (students.length > x) {
                    console.log(x);
                    if (students[x].name === inW.value) {
                        console.log(students[x].name + "=" + inW.value);
                    }
                    else {
                        let y = 0;
                        let here = 0;
                        while (studentsIn.length > y) {
                            if (students[x].name === studentsIn[y].name) {
                                here = 1;
                            }
                            y++;
                        }
                        if (here === 0) {
                            hi.push(students[x]);
                            console.log(hi);

                        }
                    }
                    x++;
                }
                localStorage.studentsOut = JSON.stringify(hi);

            }
            else if (here1 === 1) {
                console.log("good");
            }
            else {
                hi = [];
                localStorage.studentsOut = JSON.stringify(students);
                localStorage.studentsIn = JSON.stringify(hi);
                let inS = document.getElementById("studsIn");
                inS.innerHTML = '';
                let outS = document.getElementById("studsOut");
                outS.innerHTML = '';
                studsMake();
            }
            let inS = document.getElementById("studsIn");
            inS.innerHTML = '';
            let outS = document.getElementById("studsOut");
            outS.innerHTML = '';
            studsMake();
        }
    }
    else if (side === 'R') {
        console.log("Right");
        let inW = document.getElementById("whoI");
        let studentsOut = JSON.parse(localStorage.studentsOut);
        let here1 = 0;

        if (inW.value === "") {
            console.log("none");
            hi = [];
            localStorage.studentsOut = JSON.stringify(students);
            localStorage.studentsIn = JSON.stringify(hi);
            let inS = document.getElementById("studsIn");
            inS.innerHTML = '';
            let outS = document.getElementById("studsOut");
            outS.innerHTML = '';
            studsMake();
        }
        else {
            let x = 0;
            let heyyy = 0;
            while (students.length > x) {
                if (students[x].name === inW.value) {
                    let w = 0;
                    while (studentsOut.length > w) {
                        if (studentsOut[w].name === inW.value) {
                            here1 = 1;
                            break;
                        }
                        w++;
                    }
                    if (here1 === 0) {
                        hi.push(students[x]);
                        console.log(hi);
                        heyyy = 1;
                        break;
                    }
                }
                x++;
            }
            if (heyyy === 1) {
                console.log("hii");
                x = 0;
                while (students.length > x) {
                    console.log(x);
                    if (students[x].name === inW.value) {
                        console.log(students[x].name + "=" + inW.value);
                    }
                    else {
                        let y = 0;
                        let here = 0;
                        while (studentsOut.length > y) {
                            if (students[x].name === studentsOut[y].name) {
                                here = 1;
                            }
                            y++;
                        }
                        if (here === 0) {
                            hi.push(students[x]);
                            console.log(hi);

                        }
                    }
                    x++;
                }
                localStorage.studentsIn = JSON.stringify(hi);
            }
            else if (here1 === 1) {
                console.log("good");
            }
            else {
                hi = [];
                localStorage.studentsOut = JSON.stringify(students);
                localStorage.studentsIn = JSON.stringify(hi);
                let inS = document.getElementById("studsIn");
                inS.innerHTML = '';
                let outS = document.getElementById("studsOut");
                outS.innerHTML = '';
                studsMake();
            }
            let inS = document.getElementById("studsIn");
            inS.innerHTML = '';
            let outS = document.getElementById("studsOut");
            outS.innerHTML = '';
            studsMake();
        }
    }
}
export function thisOne(nameS) {
    console.log(nameS);
    localStorage.thisOne = nameS;
}