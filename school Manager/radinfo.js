function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'ivory';
    let cO = localStorage.getItem("rcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("rcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("rlogo");
    console.log(lo);
    if (cO === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (cO === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (cO === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (cO === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const rlogoC = document.getElementById('logoC');
    if (lo === 'treeLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                rlogoC.src = "trr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "tyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "tgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "tbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                rlogoC.src = "try.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "tyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "tgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "tby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                rlogoC.src = "trg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "tyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "tgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "tbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                rlogoC.src = "trb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "tyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "tgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "tbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'pawLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                rlogoC.src = "prr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "pyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "pgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "pbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                rlogoC.src = "pry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "pyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "pgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "pby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                rlogoC.src = "prg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "pyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "pgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "pbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                rlogoC.src = "prb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "pyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "pgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "pbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'birdLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                rlogoC.src = "brr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "byr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "bgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "bbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                rlogoC.src = "bry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "byy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "bgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "bby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                rlogoC.src = "brg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "byg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "bgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "bbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                rlogoC.src = "brb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "byb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "bgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "bbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'flowerLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                rlogoC.src = "frr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "fyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "fgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "fbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                rlogoC.src = "fry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "fyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "fgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "fby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                rlogoC.src = "frg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "fyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "fgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "fbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                rlogoC.src = "frb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "fyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "fgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "fbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'starLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                rlogoC.src = "srr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "syr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "sgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "sbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                rlogoC.src = "sry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "syy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "sgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "sby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                rlogoC.src = "srg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "syg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "sgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "sbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                rlogoC.src = "srb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                rlogoC.src = "syb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                rlogoC.src = "sgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                rlogoC.src = "sbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    rlogoC.style.padding = "0px 7px 10px 0px";
}
function back() {
    let cO = localStorage.getItem("rcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("rcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("rlogo");
    console.log(lo);
    window.location = "radminSI.html";
}
function set() {
    let val = localStorage.getItem("school");
    console.log(val);
    const radiosOne = document.getElementsByName('color#1');
    let rcolorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            rcolorOne = radiosOne[i].value;
            localStorage.setItem("rcolorOne", radiosOne[i].value);
            let cO = localStorage.getItem("rcolorOne");
            console.log(cO);
            break;

        }
    }
    console.log(rcolorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let rcolorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            rcolorTwo = radiosTwo[i].value;
            localStorage.setItem("rcolorTwo", radiosTwo[i].value);
            let cT = localStorage.getItem("rcolorTwo");
            console.log(cT);
            break;

        }
    }
    console.log(rcolorTwo);
    const radiosThree = document.getElementsByName('logos');
    let rlogo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            rlogo = radiosThree[i].value;
            localStorage.setItem("rlogo", radiosThree[i].value);
            let lo = localStorage.getItem("rlogo");
            console.log(lo);
            break;
        }
    }
    console.log(rlogo);
    const adIn = document.getElementById('adIn');
    if (rcolorOne === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (rcolorOne === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (rcolorOne === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (rcolorOne === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const rlogoC = document.getElementById('logoC');
    if (rlogo === 'treeLogo') {
        if (rcolorOne === 'red') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "trr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "tyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "tgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "tbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'yellow') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "try.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "tyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "tgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "tby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'green') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "trg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "tyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "tgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "tbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'blue') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "trb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "tyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "tgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "tbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (rlogo === 'pawLogo') {
        if (rcolorOne === 'red') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "prr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "pyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "pgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "pbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'yellow') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "pry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "pyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "pgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "pby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'green') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "prg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "pyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "pgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "pbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'blue') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "prb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "pyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "pgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "pbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (rlogo === 'birdLogo') {
        if (rcolorOne === 'red') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "brr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "byr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "bgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "bbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'yellow') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "bry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "byy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "bgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "bby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'green') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "brg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "byg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "bgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "bbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'blue') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "brb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "byb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "bgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "bbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (rlogo === 'flowerLogo') {
        if (rcolorOne === 'red') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "frr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "fyr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "fgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "fbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'yellow') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "fry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "fyy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "fgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "fby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'green') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "frg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "fyg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "fgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "fbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'blue') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "frb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "fyb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "fgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "fbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    else if (rlogo === 'starLogo') {
        if (rcolorOne === 'red') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "srr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "syr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "sgr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "sbr.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'yellow') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "sry.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "syy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "sgy.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "sby.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'green') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "srg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "syg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "sgg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "sbg.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
        else if (rcolorOne === 'blue') {
            if (rcolorTwo === 'red2') {
                rlogoC.src = "srb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'yellow2') {
                rlogoC.src = "syb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'green2') {
                rlogoC.src = "sgb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
            else if (rcolorTwo === 'blue2') {
                rlogoC.src = "sbb.png";
                rlogoC.style.height = '100px';
                rlogoC.style.width = '100px';
            }
        }
    }
    rlogoC.style.padding = "0px 7px 10px 0px";
}