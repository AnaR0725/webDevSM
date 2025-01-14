function passcodeprotect() {

    let val = localStorage.getItem("school");
    console.log(val);
    let username = "hi";
    let passcode = "hello"
    if (val === 'OA') {
        username = "admin#1";
        passcode = "ohs1234-";
    }
    else if (val === 'BA') {
        username = "admin#2";
        passcode = "bhs1234-";
    }
    else if (val === 'RA') {
        username = "admin#3";
        passcode = "rhs1234-";
    }
    else if (val === 'LA') {
        username = "admin#4";
        passcode = "lhs1234-";
    }
    const passin = document.getElementById("pass").value;
    const userin = document.getElementById("user").value;
    const message = document.getElementById('message');
    if (userin === username && passcode === passin) {
        window.location = "badminInfo.html";
        console.log("still here");
    }
    else if (passcode === passin && userin !== username) {
        message.textContent = 'Username incorrect';
        message.style.color = 'red';
    }
    else if (passcode !== passin && userin === username) {
        message.textContent = 'Password incorrect';
        message.style.color = 'red';

    }
    else {
        message.textContent = "Password and Username incorrect";
        message.style.color = 'red';

    }
}
function pract() {
    console.log("hello?");
    const message = document.getElementById('message');
    const adSI = document.getElementById('adSI');
    let val = localStorage.getItem("school");
    message.textContent = "Brookstone High School";
    adSI.style.backgroundColor = '#d8b065';
    console.log(val);
    let cO = localStorage.getItem("bcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("bcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("blogo");
    console.log(lo);
    if (cO === 'red') {
        adSI.style.backgroundColor = '#c92727';
    }
    else if (cO === 'yellow') {
        adSI.style.backgroundColor = '#ffa500';
    }
    else if (cO === 'green') {
        adSI.style.backgroundColor = '#6b8e23';
    }
    else if (cO === 'blue') {
        adSI.style.backgroundColor = '#191970';
    }
    const blogoC = document.getElementById('logoC');
    if (lo === "treeLogo") {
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