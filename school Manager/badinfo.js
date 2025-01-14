function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'ivory';
    let cO = localStorage.getItem("bcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("bcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("blogo");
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
    const blogoC = document.getElementById('logoC');
    if (lo === 'treeLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                blogoC.src = "trr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "tyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "tgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "tbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                blogoC.src = "try.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "tyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "tgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "tby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                blogoC.src = "trg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "tyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "tgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "tbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                blogoC.src = "trb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "tyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "tgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "tbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'pawLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                blogoC.src = "prr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "pyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "pgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "pbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                blogoC.src = "pry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "pyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "pgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "pby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                blogoC.src = "prg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "pyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "pgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "pbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                blogoC.src = "prb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "pyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "pgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "pbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'birdLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                blogoC.src = "brr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "byr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "bgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "bbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                blogoC.src = "bry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "byy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "bgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "bby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                blogoC.src = "brg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "byg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "bgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "bbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                blogoC.src = "brb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "byb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "bgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "bbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'flowerLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                blogoC.src = "frr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "fyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "fgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "fbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                blogoC.src = "fry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "fyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "fgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "fby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                blogoC.src = "frg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "fyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "fgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "fbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                blogoC.src = "frb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "fyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "fgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "fbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'starLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                blogoC.src = "srr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "syr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "sgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "sbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                blogoC.src = "sry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "syy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "sgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "sby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                blogoC.src = "srg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "syg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "sgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "sbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                blogoC.src = "srb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                blogoC.src = "syb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                blogoC.src = "sgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                blogoC.src = "sbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    blogoC.style.padding = "0px 7px 10px 0px";
}
function back() {
    let cO = localStorage.getItem("bcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("bcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("blogo");
    console.log(lo);
    window.location = "badminSI.html";
}
function set() {
    let val = localStorage.getItem("school");
    console.log(val);
    const radiosOne = document.getElementsByName('color#1');
    let bcolorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            bcolorOne = radiosOne[i].value;
            localStorage.setItem("bcolorOne", radiosOne[i].value);
            let cO = localStorage.getItem("bcolorOne");
            console.log(cO);
            break;

        }
    }
    console.log(bcolorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let bcolorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            bcolorTwo = radiosTwo[i].value;
            localStorage.setItem("bcolorTwo", radiosTwo[i].value);
            let cT = localStorage.getItem("bcolorTwo");
            console.log(cT);
            break;

        }
    }
    console.log(bcolorTwo);
    const radiosThree = document.getElementsByName('logos');
    let blogo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            blogo = radiosThree[i].value;
            localStorage.setItem("blogo", radiosThree[i].value);
            let lo = localStorage.getItem("blogo");
            console.log(lo);
            break;
        }
    }
    console.log(blogo);
    const adIn = document.getElementById('adIn');
    if (bcolorOne === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (bcolorOne === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (bcolorOne === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (bcolorOne === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const blogoC = document.getElementById('logoC');
    if (blogo === 'treeLogo') {
        if (bcolorOne === 'red') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "trr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "tyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "tgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "tbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'yellow') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "try.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "tyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "tgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "tby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'green') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "trg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "tyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "tgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "tbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'blue') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "trb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "tyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "tgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "tbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (blogo === 'pawLogo') {
        if (bcolorOne === 'red') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "prr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "pyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "pgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "pbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'yellow') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "pry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "pyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "pgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "pby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'green') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "prg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "pyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "pgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "pbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'blue') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "prb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "pyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "pgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "pbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (blogo === 'birdLogo') {
        if (bcolorOne === 'red') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "brr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "byr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "bgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "bbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'yellow') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "bry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "byy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "bgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "bby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'green') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "brg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "byg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "bgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "bbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'blue') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "brb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "byb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "bgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "bbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (blogo === 'flowerLogo') {
        if (bcolorOne === 'red') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "frr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "fyr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "fgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "fbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'yellow') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "fry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "fyy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "fgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "fby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'green') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "frg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "fyg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "fgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "fbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'blue') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "frb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "fyb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "fgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "fbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    else if (blogo === 'starLogo') {
        if (bcolorOne === 'red') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "srr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "syr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "sgr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "sbr.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'yellow') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "sry.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "syy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "sgy.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "sby.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'green') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "srg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "syg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "sgg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "sbg.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
        else if (bcolorOne === 'blue') {
            if (bcolorTwo === 'red2') {
                blogoC.src = "srb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'yellow2') {
                blogoC.src = "syb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'green2') {
                blogoC.src = "sgb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
            else if (bcolorTwo === 'blue2') {
                blogoC.src = "sbb.png";
                blogoC.style.height = '100px';
                blogoC.style.width = '100px';
            }
        }
    }
    blogoC.style.padding = "0px 7px 10px 0px";
}