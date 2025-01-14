function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'ivory';
    let cO = localStorage.getItem("lcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("lcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("llogo");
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
    const llogoC = document.getElementById('logoC');
    if (lo === 'treeLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                llogoC.src = "trr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "tyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "tgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "tbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                llogoC.src = "try.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "tyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "tgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "tby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                llogoC.src = "trg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "tyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "tgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "tbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                llogoC.src = "trb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "tyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "tgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "tbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'pawLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                llogoC.src = "prr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "pyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "pgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "pbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                llogoC.src = "pry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "pyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "pgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "pby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                llogoC.src = "prg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "pyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "pgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "pbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                llogoC.src = "prb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "pyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "pgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "pbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'birdLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                llogoC.src = "brr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "byr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "bgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "bbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                llogoC.src = "bry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "byy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "bgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "bby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                llogoC.src = "brg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "byg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "bgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "bbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                llogoC.src = "brb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "byb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "bgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "bbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'flowerLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                llogoC.src = "frr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "fyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "fgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "fbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                llogoC.src = "fry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "fyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "fgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "fby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                llogoC.src = "frg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "fyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "fgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "fbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                llogoC.src = "frb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "fyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "fgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "fbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'starLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                llogoC.src = "srr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "syr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "sgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "sbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                llogoC.src = "sry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "syy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "sgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "sby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                llogoC.src = "srg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "syg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "sgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "sbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                llogoC.src = "srb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                llogoC.src = "syb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                llogoC.src = "sgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                llogoC.src = "sbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    llogoC.style.padding = "0px 7px 10px 0px";
}
function back() {
    let cO = localStorage.getItem("lcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("lcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("llogo");
    console.log(lo);
    window.location = "ladminSI.html";
}
function set() {
    let val = localStorage.getItem("school");
    console.log(val);
    const radiosOne = document.getElementsByName('color#1');
    let lcolorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            lcolorOne = radiosOne[i].value;
            localStorage.setItem("lcolorOne", radiosOne[i].value);
            let cO = localStorage.getItem("lcolorOne");
            console.log(cO);
            break;

        }
    }
    console.log(lcolorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let lcolorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            lcolorTwo = radiosTwo[i].value;
            localStorage.setItem("lcolorTwo", radiosTwo[i].value);
            let cT = localStorage.getItem("lcolorTwo");
            console.log(cT);
            break;

        }
    }
    console.log(lcolorTwo);
    const radiosThree = document.getElementsByName('logos');
    let llogo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            llogo = radiosThree[i].value;
            localStorage.setItem("llogo", radiosThree[i].value);
            let lo = localStorage.getItem("llogo");
            console.log(lo);
            break;
        }
    }
    console.log(llogo);
    const adIn = document.getElementById('adIn');
    if (lcolorOne === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (lcolorOne === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (lcolorOne === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (lcolorOne === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const llogoC = document.getElementById('logoC');
    if (llogo === 'treeLogo') {
        if (lcolorOne === 'red') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "trr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "tyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "tgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "tbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'yellow') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "try.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "tyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "tgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "tby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'green') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "trg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "tyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "tgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "tbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'blue') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "trb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "tyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "tgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "tbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (llogo === 'pawLogo') {
        if (lcolorOne === 'red') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "prr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "pyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "pgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "pbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'yellow') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "pry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "pyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "pgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "pby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'green') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "prg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "pyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "pgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "pbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'blue') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "prb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "pyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "pgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "pbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (llogo === 'birdLogo') {
        if (lcolorOne === 'red') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "brr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "byr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "bgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "bbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'yellow') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "bry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "byy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "bgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "bby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'green') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "brg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "byg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "bgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "bbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'blue') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "brb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "byb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "bgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "bbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (llogo === 'flowerLogo') {
        if (lcolorOne === 'red') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "frr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "fyr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "fgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "fbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'yellow') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "fry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "fyy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "fgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "fby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'green') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "frg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "fyg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "fgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "fbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'blue') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "frb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "fyb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "fgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "fbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    else if (llogo === 'starLogo') {
        if (lcolorOne === 'red') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "srr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "syr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "sgr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "sbr.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'yellow') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "sry.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "syy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "sgy.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "sby.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'green') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "srg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "syg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "sgg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "sbg.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
        else if (lcolorOne === 'blue') {
            if (lcolorTwo === 'red2') {
                llogoC.src = "srb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'yellow2') {
                llogoC.src = "syb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'green2') {
                llogoC.src = "sgb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
            else if (lcolorTwo === 'blue2') {
                llogoC.src = "sbb.png";
                llogoC.style.height = '100px';
                llogoC.style.width = '100px';
            }
        }
    }
    llogoC.style.padding = "0px 7px 10px 0px";
}