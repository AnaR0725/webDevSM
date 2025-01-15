function whichSchool(who) {
    console.log("hi");
    localStorage.setItem("school", who);
    window.location = "adminSI.html";
    // if (who === 'OA') {
    //     window.location = "adminSI.html";
    // }
    // else if (who === 'BA') {
    //     window.location = "badminSI.html";
    // }
    // else if (who === 'RA') {
    //     window.location = "radminSI.html";
    // }
    // else if (who === 'LA') {
    //     window.location = "ladminSI.html";
    // }
}
function check() {
    let cO = localStorage.getItem("ocolorOne");
    console.log(cO);
    let cT = localStorage.getItem("ocolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("ologo");
    console.log(lo);
    const ohs = document.getElementById('OHS');
    const bohs = document.getElementById('bOHS');
    if (cO === 'red') {
        bohs.style.backgroundColor = '#c92727';
        ohs.style.backgroundColor = '#c27272';
    }
    else if (cO === 'yellow') {
        bohs.style.backgroundColor = '#ffa500';
        ohs.style.backgroundColor = '#d8b065';
    }
    else if (cO === 'green') {
        bohs.style.backgroundColor = '#6b8e23';
        ohs.style.backgroundColor = '#9bad76';
    }
    else if (cO === 'blue') {
        bohs.style.backgroundColor = '#191970';
        ohs.style.backgroundColor = '#595997';
    }
    let bcO = localStorage.getItem("bcolorOne");
    console.log(bcO);
    let bcT = localStorage.getItem("bcolorTwo");
    console.log(bcT);
    let blo = localStorage.getItem("blogo");
    console.log(blo);
    const bhs = document.getElementById('BHS');
    const bbhs = document.getElementById('bBHS');
    if (bcO === 'red') {
        bbhs.style.backgroundColor = '#c92727';
        bhs.style.backgroundColor = '#c27272';
    }
    else if (bcO === 'yellow') {
        bbhs.style.backgroundColor = '#ffa500';
        bhs.style.backgroundColor = '#d8b065';
    }
    else if (bcO === 'green') {
        bbhs.style.backgroundColor = '#6b8e23';
        bhs.style.backgroundColor = '#9bad76';
    }
    else if (bcO === 'blue') {
        bbhs.style.backgroundColor = '#191970';
        bhs.style.backgroundColor = '#595997';
    }
    let rcO = localStorage.getItem("rcolorOne");
    console.log(rcO);
    let rcT = localStorage.getItem("rcolorTwo");
    console.log(rcT);
    let rlo = localStorage.getItem("rlogo");
    console.log(blo);
    const rhs = document.getElementById('RHS');
    const brhs = document.getElementById('bRHS');
    if (rcO === 'red') {
        brhs.style.backgroundColor = '#c92727';
        rhs.style.backgroundColor = '#c27272';
    }
    else if (rcO === 'yellow') {
        brhs.style.backgroundColor = '#ffa500';
        rhs.style.backgroundColor = '#d8b065';
    }
    else if (rcO === 'green') {
        brhs.style.backgroundColor = '#6b8e23';
        rhs.style.backgroundColor = '#9bad76';
    }
    else if (rcO === 'blue') {
        brhs.style.backgroundColor = '#191970';
        rhs.style.backgroundColor = '#595997';
    }
    let lcO = localStorage.getItem("lcolorOne");
    console.log(lcO);
    let lcT = localStorage.getItem("lcolorTwo");
    console.log(lcT);
    let llo = localStorage.getItem("llogo");
    console.log(llo);
    const lhs = document.getElementById('LHS');
    const blhs = document.getElementById('bLHS');
    if (lcO === 'red') {
        blhs.style.backgroundColor = '#c92727';
        lhs.style.backgroundColor = '#c27272';
    }
    else if (lcO === 'yellow') {
        blhs.style.backgroundColor = '#ffa500';
        lhs.style.backgroundColor = '#d8b065';
    }
    else if (lcO === 'green') {
        blhs.style.backgroundColor = '#6b8e23';
        lhs.style.backgroundColor = '#9bad76';
    }
    else if (lcO === 'blue') {
        blhs.style.backgroundColor = '#191970';
        lhs.style.backgroundColor = '#595997';
    }
}