// const { response } = require("express");

function whichSchool(who) {
    console.log("hi");
    localStorage.setItem("school", who);
}
function check() {
    let cO = localStorage.getItem("colorOne");
    console.log(cO);
    let cT = localStorage.getItem("colorTwo");
    console.log(cT);
    let lo = localStorage.getItem("logo");
    console.log(lo);
    const ohs = document.getElementById('OHS');
    const bohs = document.getElementById('bOHS');
    if (cO === 'red') {
        bohs.style.backgroundColor = '#c92727';
        ohs.style.backgroundColor = '#c27272';
    }
    else if (cO === 'yellow') {
        bohs.style.backgroundColor = '#ffa500';
        ohs.style.backgroundColor = '##d8b065';
    }
    else if (cO === 'green') {
        bohs.style.backgroundColor = '#6b8e23';
        ohs.style.backgroundColor = '#9bad76';
    }
    else if (cO === 'blue') {
        bohs.style.backgroundColor = '#191970';
        ohs.style.backgroundColor = '#595997';
    }
}
// function importData() {
//     const data = {};
//     fetch('/import', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(data),
//     })
//         .then(response => response.text())
//         .then(data => console.log(data))
//         .catch(error => console.error('Error', error));
// }