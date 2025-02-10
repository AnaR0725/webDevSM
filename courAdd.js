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

export function addCourse(courseId, name, coTeach, coStuds, schoolName) {
    set(ref(database, 'courses/' + courseId), {
        name: name,
        coTeach: coTeach,
        coStuds: coStuds,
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
export function addStudent(studentId, name, stUser, stPass, schoolName) {
    set(ref(database, 'students/' + studentId), {
        name: name,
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
export function addTeacher(teacherId, name, teUser, tePass, schoolName) {
    set(ref(database, 'teachers/' + teacherId), {
        // teacherId: teacherId,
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
export function enterCou() {
    console.log("hi");
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let schoolName = val.substring(0, val.length - 1);
    let courses = JSON.parse(localStorage.courses);
    const mess = document.getElementById("message");
    const nameT = document.getElementById("nameT").value;
    console.log(nameT);
    const letters = /[a-zA-Z]/;
    const numbers = /[0-9]/;
    let x = 0;
    let good = true;
    while (x < courses.length) {
        if (courses[x].name === nameT && courses[x].schoolName == schoolName) {
            mess.textContent = 'Course name already taken';
            mess.style.color = 'red';
            good = false;
            break;
        }
        x++;
    }
    const doneItS = localStorage.getItem("didDelS");
    console.log(doneItS);
    let studentss = "";
    if (doneItS === "no") {
        let radioStuds = document.querySelectorAll('input[name="students"]:checked');
        let x = 0;
        while (radioStuds.length > x) {
            if (radioStuds[x].checked) {
                let here = radioStuds[x].value.indexOf(">");
                console.log(radioStuds[x].value.substring(0, here));
                studentss = studentss + "" + radioStuds[x].value.substring(0, here) + ",";
            }
            x++;
        }
        console.log(studentss);
    }
    const doneItT = localStorage.getItem("didDelT");
    console.log(doneItT);
    let teacher = "none";
    if (doneItT === "no") {
        let radioTeach = document.getElementsByName("teacher");
        let y = 0;
        while (radioTeach.length > y) {
            if (radioTeach[y].checked) {
                let here2 = radioTeach[y].value.indexOf(">");
                console.log(radioTeach[y].value.substring(0, here2));
                teacher = radioTeach[y].value.substring(0, here2);
                break;
            }
            y++;
        }
        console.log(teacher);
    }
    if (good === true && studentss.length > 0 && teacher !== "none") {
        addCourse(courses.length + 1, nameT, teacher, studentss, schoolName);
        window.location = "admAC.html";
    }
    else if (good === true) {
        mess.textContent = 'Information missing';
        mess.style.color = 'red';
    }
}
export function check() {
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
    sl.style.margin = "25px 7px 10px 7px";
    as.style.margin = "25px 7px 10px 7px";
    at.style.margin = "25px 7px 10px 7px";
    ac.style.margin = "25px 7px 10px 7px";
    back.style.margin = "25px 7px 10px 7px";

    if (cT === 'red2') {
        sl.style.backgroundColor = '#c92727';
        as.style.backgroundColor = '#c92727';
        at.style.backgroundColor = '#c92727';
        ac.style.backgroundColor = '#c92727';
        back.style.backgroundColor = '#c92727';
    }
    else if (cT === 'yellow2') {
        sl.style.backgroundColor = '#ffa500';
        as.style.backgroundColor = '#ffa500';
        at.style.backgroundColor = '#ffa500';
        ac.style.backgroundColor = '#ffa500';
        back.style.backgroundColor = '#ffa500';
    }
    else if (cT === 'green2') {
        sl.style.backgroundColor = '#6b8e23';
        as.style.backgroundColor = '#6b8e23';
        at.style.backgroundColor = '#6b8e23';
        ac.style.backgroundColor = '#6b8e23';
        back.style.backgroundColor = '#6b8e23';
    }
    else if (cT === 'blue2') {
        sl.style.backgroundColor = '#191970';
        as.style.backgroundColor = '#191970';
        at.style.backgroundColor = '#191970';
        ac.style.backgroundColor = '#191970';
        back.style.backgroundColor = '#191970';
    }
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
    // localStorage.setItem("didDelS", "do");
    // localStorage.setItem("didDelT", "do");
    localStorage.setItem("didDel", "do");
    let students = [];
    students = JSON.parse(localStorage.students);
    console.log(students);
    name = name.split(" ")[0];
    let o = 0;
    while (students.length > o) {
        if (students[o].schoolName === name) {
            console.log(name)
            console.log(students[o].schoolName)
            let studensname = students[o].name;
            console.log(studensname);
            let id = o + "s";
            const div = document.createElement('div');
            div.className = 's';
            div.innerHTML = ` 
                    <input type="checkbox" id="${id}" name="students" value="${studensname}>
                    <label for="${id} id="lab${id}">${studensname}</label> 
                    `;
            document.getElementById('studs').appendChild(div);
            let but = document.getElementById('cs');
            but.style.visibility = "hidden";
        }
        o++;
    }
    let teachers = [];
    teachers = JSON.parse(localStorage.teachers);
    console.log(teachers);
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
            let but = document.getElementById('ct');
            but.style.visibility = "hidden";
        }
        a++;
    }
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
        } else {
            console.log('No data');
        }

    }).catch((error) => {
        console.error('Error getting data', error);
    })
}
// export function stuCheck() {
//     const doneItS = localStorage.getItem("didDelS");
//     console.log(doneItS);
//     let val = localStorage.getItem("school");
//     console.log(val);
//     let schools = JSON.parse(localStorage.schools);
//     let name = 'none';
//     let cO = 'none';
//     let cT = 'none';
//     let lo = 'none';

//     let i = 0;
//     while (schools.length > i) {
//         if (val.includes(schools[i].name.split(' ')[0])) {
//             name = schools[i].name.split(' ')[0];
//             console.log(name);
//             cO = schools[i].color1;
//             console.log(cO);
//             cT = schools[i].color2;
//             console.log(cT);
//             lo = schools[i].logo;
//             console.log(lo);
//             break;
//         }
//         i++;
//     }
//     localStorage.didDelS = "no";
//     let students = [];
//     localStorage.students = JSON.stringify(students);
//     const dbRef = ref(database, 'students/');
//     return get(dbRef).then((snapshot) => {
//         if (snapshot.exists()) {
//             snapshot.forEach(childSnapshot => {
//                 students.push(childSnapshot.val());
//             });
//             console.log(students);
//             localStorage.students = JSON.stringify(students);
//             students = JSON.parse(localStorage.students);
//             let o = 0;
//             while (students.length > o) {
//                 if (students[o].schoolName === name) {
//                     console.log(name)
//                     console.log(students[o].schoolName)
//                     let studensname = students[o].name;
//                     console.log(studensname);
//                     let id = o + "s";
//                     const div = document.createElement('div');
//                     div.className = 's';
//                     div.innerHTML = ` 
//                     <input type="checkbox" id="${id}" name="students" value="${studensname}>
//                     <label for="${id} id="lab${id}">${studensname}</label> 
//                     `;
//                     document.getElementById('studs').appendChild(div);
//                     let but = document.getElementById('cs');
//                     but.style.visibility = "hidden";
//                 }
//                 o++;
//             }
//         } else {
//             console.log('No data');
//         }
//     }).catch((error) => {
//         console.error('Error getting data', error);
//     })
// }
// export function teaCheck() {
//     const doneItT = localStorage.getItem("didDelT");
//     console.log(doneItT);
//     let val = localStorage.getItem("school");
//     console.log(val);
//     let schools = JSON.parse(localStorage.schools);
//     let name = 'none';
//     let cO = 'none';
//     let cT = 'none';
//     let lo = 'none';

//     let i = 0;
//     while (schools.length > i) {
//         if (val.includes(schools[i].name.split(' ')[0])) {
//             name = schools[i].name.split(' ')[0];
//             console.log(name);
//             cO = schools[i].color1;
//             console.log(cO);
//             cT = schools[i].color2;
//             console.log(cT);
//             lo = schools[i].logo;
//             console.log(lo);
//             break;
//         }
//         i++;
//     }
//     localStorage.didDelT = "no";
//     let teachers = [];
//     localStorage.teachers = JSON.stringify(teachers);
//     const dbRef = ref(database, 'teachers/');
//     return get(dbRef).then((snapshot) => {
//         if (snapshot.exists()) {
//             snapshot.forEach(childSnapshot => {
//                 teachers.push(childSnapshot.val());
//             });
//             console.log(teachers);
//             localStorage.teachers = JSON.stringify(teachers);
//             teachers = JSON.parse(localStorage.teachers);
//             let o = 0;
//             while (teachers.length > o) {
//                 if (teachers[o].schoolName === name) {
//                     console.log(name)
//                     console.log(teachers[o].schoolName)
//                     let teacherName = teachers[o].name;
//                     console.log(teacherName);
//                     let id = o + "t";
//                     const div = document.createElement('div');
//                     div.className = 's';
//                     div.innerHTML = ` 
//                     <input type="radio" id="${id}" name="teacher" value="${teacherName}>
//                     <label for="${id} id="lab${id}">${teacherName}</label> 
//                     `;
//                     document.getElementById('teach').appendChild(div);
//                     let but = document.getElementById('ct');
//                     but.style.visibility = "hidden";
//                 }
//                 o++;
//             }
//         } else {
//             console.log('No data');
//         }
//     }).catch((error) => {
//         console.error('Error getting data', error);
//     })
// }
export function remi() {
    const doneIt = localStorage.getItem("didDel");
    console.log(doneIt);
    if (doneIt === "do") {
        console.log("remi");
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
        const courses = JSON.parse(localStorage.courses);
        console.log(courses);
        let o = 0;
        while (courses.length > o) {
            if (courses[o].schoolName === name) {
                console.log(name)
                console.log(courses[o].schoolName)
                let courseName = courses[o].name;
                console.log(courseName);
                let id = o + "c";
                const div = document.createElement('div');
                div.className = 's';
                div.innerHTML = ` 
            <button class="sc" type="button" id="${id}" onclick="ope('${courseName}')">${courseName}</button> 
            `;
                document.getElementById('formT').appendChild(div);
                let but = document.getElementById(id);
                but.style.width = "200px";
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
        window.location = "admAC.html";
    }
    console.log("hi wtf");
}
export function ope(cn) {
    console.log(cn);
    let courses = JSON.parse(localStorage.courses);
    console.log(courses);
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
    let x = 0;
    let cName = "none";
    let teach = "none";
    let studs = "none";
    while (courses.length > x) {
        if (courses[x].name === cn && courses[x].schoolName === name) {
            cName = courses[x].name;
            teach = courses[x].coTeach;
            studs = courses[x].coStuds.split(',');
            break;
        }
        x++;
    }
    let nameE = document.getElementById("nameT");
    nameE.value = cName;

}
export function deletE(cn) {
    console.log(cn);
    let courses = JSON.parse(localStorage.courses);
    console.log(courses);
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
    while (courses.length > o) {
        if (courses[o].name === cn && courses[o].schoolName === name) {
            let a = 0;
            let coursess = JSON.parse(localStorage.courses);
            while (coursess.length > a) {
                console.log(coursess.length + ", " + a);
                deleteCourse(a + 1);
                a++;
            }
            let coursesss = JSON.parse(localStorage.courses);
            console.log("delete: " + coursesss[o].name);
            console.log(coursesss);
            coursesss.splice(o, 1);
            console.log(coursesss);
            let b = 0;
            while (coursesss.length > b) {
                console.log(coursesss[b].name);
                addCourse(b + 1, coursesss[b].name, coursesss[b].coTeach, coursesss[b].coStuds, coursesss[b].schoolName);
                b++;
            }
            window.location = "admAC.html";
            break
        }
        o++;
    }
}
export function goAll() {
    window.location = "adminAll.html";
}