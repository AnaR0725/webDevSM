function whichSchool(who) {
    console.log("hi");
    localStorage.setItem("school", who);
    window.location = "adminSI.html";
}
function reset() {
    let schools = [
        {
            "name": "Oakwook High School",
            "adUser": "admin#1",
            "adPass": "ohs1234-",
            "color1": "green",
            "color2": "yellow2",
            "logo": "treeLogo",
        },
        {
            "name": "Brookstone High School",
            "adUser": "admin#2",
            "adPass": "bhs1234-",
            "color1": "red",
            "color2": "green2",
            "logo": "pawLogo",
        },
        {
            "name": "Ravenswood High School",
            "adUser": "admin#3",
            "adPass": "rhs1234-",
            "color1": "blue",
            "color2": "green2",
            "logo": "birdLogo",
        },
        {
            "name": "Langford High School",
            "adUser": "admin#4",
            "adPass": "lhs1234-",
            "color1": "yellow",
            "color2": "red2",
            "logo": "starLogo",
        },
    ]
    localStorage.schools = JSON.stringify(schools);
}
function check() {
    let school = null;
    if (localStorage.getItem("schools") === null) {
        reset();
    }
    else {
        schools = JSON.parse(localStorage.schools);
    }
    let cO = 'none';
    let cT = 'none';
    let lo = 'none';
    let hs = 'none';
    let bhs = 'none';
    let i = 0;
    while (i < schools.length) {
        console.log(schools[i].name);
        cO = schools[i].color1;
        console.log(cO);
        cT = schools[i].color2;
        console.log(cT);
        lo = schools[i].logo;
        console.log(lo);
        if (schools[i].name === "Oakwook High School") {
            hs = document.getElementById('OHS');
            bhs = document.getElementById('bOHS');
        }
        else if (schools[i].name === "Brookstone High School") {
            hs = document.getElementById('BHS');
            bhs = document.getElementById('bBHS');
        }
        else if (schools[i].name === "Ravenswood High School") {
            hs = document.getElementById('RHS');
            bhs = document.getElementById('bRHS');
        }
        else if (schools[i].name === "Langford High School") {
            hs = document.getElementById('LHS');
            bhs = document.getElementById('bLHS');
        }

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

        i++
    }


    // let bcO = localStorage.getItem("bcolorOne");
    // console.log(bcO);
    // let bcT = localStorage.getItem("bcolorTwo");
    // console.log(bcT);
    // let blo = localStorage.getItem("blogo");
    // console.log(blo);
    // const bhs = document.getElementById('BHS');
    // const bbhs = document.getElementById('bBHS');
    // if (bcO === 'red') {
    //     bbhs.style.backgroundColor = '#c92727';
    //     bhs.style.backgroundColor = '#c27272';
    // }
    // else if (bcO === 'yellow') {
    //     bbhs.style.backgroundColor = '#ffa500';
    //     bhs.style.backgroundColor = '#d8b065';
    // }
    // else if (bcO === 'green') {
    //     bbhs.style.backgroundColor = '#6b8e23';
    //     bhs.style.backgroundColor = '#9bad76';
    // }
    // else if (bcO === 'blue') {
    //     bbhs.style.backgroundColor = '#191970';
    //     bhs.style.backgroundColor = '#595997';
    // }
    // let rcO = localStorage.getItem("rcolorOne");
    // console.log(rcO);
    // let rcT = localStorage.getItem("rcolorTwo");
    // console.log(rcT);
    // let rlo = localStorage.getItem("rlogo");
    // console.log(blo);
    // const rhs = document.getElementById('RHS');
    // const brhs = document.getElementById('bRHS');
    // if (rcO === 'red') {
    //     brhs.style.backgroundColor = '#c92727';
    //     rhs.style.backgroundColor = '#c27272';
    // }
    // else if (rcO === 'yellow') {
    //     brhs.style.backgroundColor = '#ffa500';
    //     rhs.style.backgroundColor = '#d8b065';
    // }
    // else if (rcO === 'green') {
    //     brhs.style.backgroundColor = '#6b8e23';
    //     rhs.style.backgroundColor = '#9bad76';
    // }
    // else if (rcO === 'blue') {
    //     brhs.style.backgroundColor = '#191970';
    //     rhs.style.backgroundColor = '#595997';
    // }
    // let lcO = localStorage.getItem("lcolorOne");
    // console.log(lcO);
    // let lcT = localStorage.getItem("lcolorTwo");
    // console.log(lcT);
    // let llo = localStorage.getItem("llogo");
    // console.log(llo);
    // const lhs = document.getElementById('LHS');
    // const blhs = document.getElementById('bLHS');
    // if (lcO === 'red') {
    //     blhs.style.backgroundColor = '#c92727';
    //     lhs.style.backgroundColor = '#c27272';
    // }
    // else if (lcO === 'yellow') {
    //     blhs.style.backgroundColor = '#ffa500';
    //     lhs.style.backgroundColor = '#d8b065';
    // }
    // else if (lcO === 'green') {
    //     blhs.style.backgroundColor = '#6b8e23';
    //     lhs.style.backgroundColor = '#9bad76';
    // }
    // else if (lcO === 'blue') {
    //     blhs.style.backgroundColor = '#191970';
    //     lhs.style.backgroundColor = '#595997';
    // }
}

function addSchool() {
    console.log("hi");
    window.location = "addSchool.html";
    console.log("still Here");
}