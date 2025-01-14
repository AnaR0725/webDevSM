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
        window.location = "ladminInfo.html";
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
    const adSI = document.getElementById('ladSI');
    let val = localStorage.getItem("school");
    message.textContent = "Langford High School";
    adSI.style.backgroundColor = 'rgb(194, 114, 114)';
    console.log(val);
    let cO = localStorage.getItem("lcolorOne");
    console.log(cO);
    let cT = localStorage.getItem("lcolorTwo");
    console.log(cT);
    let lo = localStorage.getItem("llogo");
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
    const llogoC = document.getElementById('logoC');
    if (lo === "treeLogo") {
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