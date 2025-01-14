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
        window.location = "adminInfo.html";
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
    if (val === 'OA') {
        message.textContent = "Oakwook High School";
        adSI.style.backgroundColor = 'rgb(155, 173, 118)';
        console.log(val);
        let cO = localStorage.getItem("ocolorOne");
        console.log(cO);
        let cT = localStorage.getItem("ocolorTwo");
        console.log(cT);
        let lo = localStorage.getItem("ologo");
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
        const ologoC = document.getElementById('logoC');
        if (lo === "treeLogo") {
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
    else if (val === 'BA') {
        message.textContent = "Brookstone High School";
        adSI.style.backgroundColor = 'rgb(216, 176, 101)';
    }
    else if (val === 'RA') {
        message.textContent = "Ravenswood High School";
        adSI.style.backgroundColor = 'rgb(89, 89, 151)';
    }
    else if (val === 'LA') {
        message.textContent = "Langford High School";
        adSI.style.backgroundColor = 'rgb(194, 114, 114)';
    }

}