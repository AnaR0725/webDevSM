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
    const message = document.getElementById('message');
    const adSI = document.getElementById('adSI');
    let val = localStorage.getItem("school");
    if (val === 'OA') {
        message.textContent = "Oakwook High School";
        adSI.style.backgroundColor = 'rgb(155, 173, 118)';
        console.log(val);
        let cO = localStorage.getItem("colorOne");
        console.log(cO);
        let cT = localStorage.getItem("colorTwo");
        console.log(cT);
        let lo = localStorage.getItem("logo");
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
        const logoC = document.getElementById('logoC');
        if (lo === 'treeLogo') {
            if (cO === 'red') {
                if (cT === 'red2') {
                    logoC.src = "trr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "tyr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "tgr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "tbr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'yellow') {
                if (cT === 'red2') {
                    logoC.src = "try.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "tyy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "tgy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "tby.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'green') {
                if (cT === 'red2') {
                    logoC.src = "trg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "tyg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "tgg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "tbg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'blue') {
                if (cT === 'red2') {
                    logoC.src = "trb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "tyb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "tgb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "tbb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
        }
        else if (lo === 'pawLogo') {
            if (cO === 'red') {
                if (cT === 'red2') {
                    logoC.src = "prr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "pyr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "pgr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "pbr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'yellow') {
                if (cT === 'red2') {
                    logoC.src = "pry.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "pyy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "pgy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "pby.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'green') {
                if (cT === 'red2') {
                    logoC.src = "prg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "pyg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "pgg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "pbg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'blue') {
                if (cT === 'red2') {
                    logoC.src = "prb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "pyb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "pgb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "pbb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
        }
        else if (lo === 'birdLogo') {
            if (cO === 'red') {
                if (cT === 'red2') {
                    logoC.src = "brr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "byr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "bgr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "bbr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'yellow') {
                if (cT === 'red2') {
                    logoC.src = "bry.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "byy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "bgy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "bby.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'green') {
                if (cT === 'red2') {
                    logoC.src = "brg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "byg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "bgg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "bbg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'blue') {
                if (cT === 'red2') {
                    logoC.src = "brb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "byb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "bgb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "bbb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
        }
        else if (lo === 'flowerLogo') {
            if (cO === 'red') {
                if (cT === 'red2') {
                    logoC.src = "frr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "fyr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "fgr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "fbr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'yellow') {
                if (cT === 'red2') {
                    logoC.src = "fry.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "fyy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "fgy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "fby.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'green') {
                if (cT === 'red2') {
                    logoC.src = "frg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "fyg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "fgg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "fbg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'blue') {
                if (cT === 'red2') {
                    logoC.src = "frb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "fyb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "fgb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "fbb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
        }
        else if (lo === 'starLogo') {
            if (cO === 'red') {
                if (cT === 'red2') {
                    logoC.src = "srr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "syr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "sgr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "sbr.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'yellow') {
                if (cT === 'red2') {
                    logoC.src = "sry.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "syy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "sgy.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "sby.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'green') {
                if (cT === 'red2') {
                    logoC.src = "srg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "syg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "sgg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "sbg.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
            else if (cO === 'blue') {
                if (cT === 'red2') {
                    logoC.src = "srb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'yellow2') {
                    logoC.src = "syb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'green2') {
                    logoC.src = "sgb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
                else if (cT === 'blue2') {
                    logoC.src = "sbb.png";
                    logoC.style.height = '100px';
                    logoC.style.width = '100px';
                }
            }
        }
        logoC.style.padding = "0px 7px 10px 0px";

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