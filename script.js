// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-analytics.js";
import { getDatabase, ref, set, get, child, update, remove } from "https://www.gstatic.com/firebasejs/11.2.0/firebase-database.js";

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCLxzuiu6toy7amlVaz6_J50BJfrk4c290",
    authDomain: "webdevsm-bb45e.firebaseapp.com",
    projectId: "webdevsm-bb45e",
    storageBucket: "webdevsm-bb45e.firebasestorage.app",
    messagingSenderId: "536404388124",
    appId: "1:536404388124:web:118ac352e0a6e6687ab2d9",
    measurementId: "G-C9GBXRL8PW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const database = getDatabase(app);

// Function to add a student to the database
export function addStudent(studentId, name, age, classId) {
    set(ref(database, 'students/' + studentId), {
        name: name,
        age: age,
        classId: classId
    }).then(() => {
        console.log('Student added successfully');
    }).catch((error) => {
        console.error('Error adding student:', error);
    });
}

// Function to fetch student data
export function getStudent(studentId) {
    const dbRef = ref(database);
    get(child(dbRef, `students/${studentId}`)).then((snapshot) => {
        if (snapshot.exists()) {
            const studentData = snapshot.val();
            console.log('Fetched student data:', studentData);
            document.getElementById('student-info').innerText = JSON.stringify(studentData, null, 2);
        } else {
            console.log('No data available');
        }
    }).catch((error) => {
        console.error('Error fetching student data:', error);
    });
}

// Function to update student data
export function updateStudent(studentId, updatedData) {
    update(ref(database, 'students/' + studentId), updatedData).then(() => {
        console.log('Student updated successfully');
    }).catch((error) => {
        console.error('Error updating student:', error);
    });
}

// Function to delete student data
export function deleteStudent(studentId) {
    remove(ref(database, 'students/' + studentId)).then(() => {
        console.log('Student deleted successfully');
    }).catch((error) => {
        console.error('Error deleting student:', error);
    });
}
