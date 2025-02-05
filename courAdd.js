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
export function enterStu() {
    console.log("hi");
    let val = localStorage.getItem("school");
    let schools = JSON.parse(localStorage.schools);
    let schoolName = val.substring(0, val.length - 1);
    let courses = JSON.parse(localStorage.courses);
    const mess = document.getElementById("message");
    const nameT = document.getElementById("nameT").value;
    // const userT = document.getElementById("userT").value;
    // const passT = document.getElementById("passT").value;
    console.log(nameT);
    // console.log(userT);
    // console.log(passT);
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

    // if (good === true) {
    //     x = 0;
    //     while (x < courses.length) {
    //         if (courses[x].coTeach === userT && courses[x].coStuds == passT) {
    //             mess.textContent = 'Password and Username already taken';
    //             mess.style.color = 'red';
    //             good = false;
    //             break;
    //         }
    //         x++;
    //     }
    //     if (good === true) {
    //         if (passT.length >= 8 && passT.includes('-') && letters.test(passT) && numbers.test(passT)) {
    //             mess.textContent = 'Password good';
    //             mess.style.color = 'green';
    //             addCourse(courses.length + 1, nameT, userT, passT, schoolName);
    //             window.location = "admAT.html";
    //         }
    //         else {
    //             mess.textContent = 'Password requires: 8 characters, letters, numbers, and - symbol';
    //             mess.style.color = 'red';
    //         }

    //     }
    // }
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
            // window.location = "schoolManager.html";

        } else {
            console.log('No data');
        }
    }).catch((error) => {
        console.error('Error getting data', error);
    })
}
export function goAll() {
    window.location = "adminAll.html";
}