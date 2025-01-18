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
    localStorage.setItem("allHeight", 600);
}
function check() {
    localStorage.setItem("allHeight", 600);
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
        else {
            break;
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
    let o = 4;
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
                <a id="${stID}" class="hi" name= "${stID}" href="studentSI.html" onclick="whichSchool('OS')">Student</a> 
                <a id="${teID}" class="hi" name="${teID}" href="teacherSI.html" onclick="whichSchool('OT')">Teacher</a> 
                <a id="${adID}" class="hi" name="${adID}" onclick="whichSchool(${adID})">Admin</a> 
            </div> 
        `;
        document.getElementById('all').appendChild(div);
        console.log("done");
        hs = document.getElementById(sId);
        bhs = document.getElementById(fId);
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
        o++;
        all = document.getElementById('all');
        newheight = parseInt(localStorage.getItem("allHeight")) + 100;
        localStorage.allHeight = parseInt(localStorage.getItem("allHeight")) + 100;
        console.log(newheight);
        all.style.height = newheight + 'px';
    }

}

function addSchool() {
    console.log("hi");
    window.location = "addSchool.html";
    console.log("still Here");
}