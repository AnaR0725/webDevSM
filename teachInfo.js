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
    // let name = teacher.name;
    // let user = teacher.teUser;
    // let pass = teacher.tePass;
    // let school = teacher.schoolName;
    mess.textContent = teacher;
}