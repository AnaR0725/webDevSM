function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'ivory';
    let cO = localStorage.getItem("ocolorOne");
    console.log(cO);
    let cT = localStorage.getItem("ocolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("ologo");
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
    const ologoC = document.getElementById('logoC');
    if (lo === 'treeLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "trr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "try.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "trg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "trb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "tyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "tgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "tbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'pawLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "prr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "pry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "prg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "prb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "pyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "pgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "pbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'birdLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "brr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "bry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "brg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "brb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "byb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "bgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "bbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'flowerLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "frr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "fry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "frg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "frb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "fyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "fgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "fbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (lo === 'starLogo') {
        if (cO === 'red') {
            if (cT === 'red2') {
                ologoC.src = "srr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'yellow') {
            if (cT === 'red2') {
                ologoC.src = "sry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'green') {
            if (cT === 'red2') {
                ologoC.src = "srg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (cO === 'blue') {
            if (cT === 'red2') {
                ologoC.src = "srb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'yellow2') {
                ologoC.src = "syb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'green2') {
                ologoC.src = "sgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (cT === 'blue2') {
                ologoC.src = "sbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    ologoC.style.padding = "0px 7px 10px 0px";
}
function back() {
    let cO = localStorage.getItem("ocolorOne");
    console.log(cO);
    let cT = localStorage.getItem("ocolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("ologo");
    console.log(lo);
    window.location = "adminSI.html";
}
function set() {
    let val = localStorage.getItem("school");
    console.log(val);
    const radiosOne = document.getElementsByName('color#1');
    let ocolorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            ocolorOne = radiosOne[i].value;
            localStorage.setItem("ocolorOne", radiosOne[i].value);
            let cO = localStorage.getItem("ocolorOne");
            console.log(cO);
            break;

        }
    }
    console.log(ocolorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let ocolorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            ocolorTwo = radiosTwo[i].value;
            localStorage.setItem("ocolorTwo", radiosTwo[i].value);
            let cT = localStorage.getItem("ocolorTwo");
            console.log(cT);
            break;

        }
    }
    console.log(ocolorTwo);
    const radiosThree = document.getElementsByName('logos');
    let ologo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            ologo = radiosThree[i].value;
            localStorage.setItem("ologo", radiosThree[i].value);
            let lo = localStorage.getItem("ologo");
            console.log(lo);
            break;
        }
    }
    console.log(ologo);
    const adIn = document.getElementById('adIn');
    if (ocolorOne === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (ocolorOne === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (ocolorOne === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (ocolorOne === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const ologoC = document.getElementById('logoC');
    if (ologo === 'treeLogo') {
        if (ocolorOne === 'red') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "trr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "tyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "tgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "tbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'yellow') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "try.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "tyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "tgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "tby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'green') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "trg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "tyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "tgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "tbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'blue') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "trb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "tyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "tgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "tbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (ologo === 'pawLogo') {
        if (ocolorOne === 'red') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "prr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "pyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "pgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "pbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'yellow') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "pry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "pyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "pgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "pby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'green') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "prg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "pyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "pgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "pbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'blue') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "prb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "pyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "pgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "pbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (ologo === 'birdLogo') {
        if (ocolorOne === 'red') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "brr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "byr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "bgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "bbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'yellow') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "bry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "byy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "bgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "bby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'green') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "brg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "byg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "bgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "bbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'blue') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "brb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "byb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "bgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "bbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (ologo === 'flowerLogo') {
        if (ocolorOne === 'red') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "frr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "fyr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "fgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "fbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'yellow') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "fry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "fyy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "fgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "fby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'green') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "frg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "fyg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "fgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "fbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'blue') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "frb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "fyb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "fgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "fbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    else if (ologo === 'starLogo') {
        if (ocolorOne === 'red') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "srr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "syr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "sgr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "sbr.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'yellow') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "sry.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "syy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "sgy.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "sby.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'green') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "srg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "syg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "sgg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "sbg.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
        else if (ocolorOne === 'blue') {
            if (ocolorTwo === 'red2') {
                ologoC.src = "srb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'yellow2') {
                ologoC.src = "syb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'green2') {
                ologoC.src = "sgb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
            else if (ocolorTwo === 'blue2') {
                ologoC.src = "sbb.png";
                ologoC.style.height = '100px';
                ologoC.style.width = '100px';
            }
        }
    }
    ologoC.style.padding = "0px 7px 10px 0px";
}