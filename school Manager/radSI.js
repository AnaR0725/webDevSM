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
        window.location = "radminInfo.html";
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
    message.textContent = "Ravenswood High School";
    adSI.style.backgroundColor = 'rgb(89, 89, 151';
    console.log(val);
    let cO = localStorage.getItem("rcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("rcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("rlogo");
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
    const rlogoC = document.getElementById('logoC');
    if (lo === "treeLogo") {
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