function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'ivory';
    let oneColor = localStorage.getItem("colorOne");
    let twoColor = localStorage.getItem("colorTwo");
    let theLogo = localStorage.getItem("logo");
    adIn.style.backgroundColor = 'oneColor';
}
function set() {
    const radiosOne = document.getElementsByName('color#1');
    let colorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            colorOne = radiosOne[i].value;
            localStorage.setItem("colorOne", radiosOne[i].value);
            break;
        }
    }
    console.log(colorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let colorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            colorTwo = radiosTwo[i].value;
            localStorage.setItem("colorTwo", radiosTwo[i].value);
            break;
        }
    }
    console.log(colorTwo);
    const radiosThree = document.getElementsByName('logos');
    let logo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            logo = radiosThree[i].value;
            localStorage.setItem("logo", radiosThree[i].value);
            break;
        }
    }
    console.log(logo);
    const adIn = document.getElementById('adIn');
    if (colorOne === 'red') {
        adIn.style.backgroundColor = '#c92727';
    }
    else if (colorOne === 'yellow') {
        adIn.style.backgroundColor = '#ffa500';
    }
    else if (colorOne === 'green') {
        adIn.style.backgroundColor = '#6b8e23';
    }
    else if (colorOne === 'blue') {
        adIn.style.backgroundColor = '#191970';
    }
    const logoC = document.getElementById('logoC');
    if (logo === 'treeLogo') {
        if (colorOne === 'red') {
            if (colorTwo === 'red2') {
                logoC.src = "trr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "try.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "trg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "trb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'yellow') {
            if (colorTwo === 'red2') {
                logoC.src = "tyr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "tyy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "tyg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "tyb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'green') {
            if (colorTwo === 'red2') {
                logoC.src = "tgr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "tgy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "tgg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "tgb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'blue') {
            if (colorTwo === 'red2') {
                logoC.src = "tbr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "tby.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "tbg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "tbb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
    }
    else if (logo === 'pawLogo') {
        if (colorOne === 'red') {
            if (colorTwo === 'red2') {
                logoC.src = "prr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "pry.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "prg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "prb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'yellow') {
            if (colorTwo === 'red2') {
                logoC.src = "pyr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "pyy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "pyg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "pyb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'green') {
            if (colorTwo === 'red2') {
                logoC.src = "pgr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "pgy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "pgg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "pgb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'blue') {
            if (colorTwo === 'red2') {
                logoC.src = "pbr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "pby.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "pbg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "pbb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
    }
    else if (logo === 'birdLogo') {
        if (colorOne === 'red') {
            if (colorTwo === 'red2') {
                logoC.src = "brr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "bry.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "brg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "brb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'yellow') {
            if (colorTwo === 'red2') {
                logoC.src = "byr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "byy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "byg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "byb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'green') {
            if (colorTwo === 'red2') {
                logoC.src = "bgr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "bgy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "bgg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "bgb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'blue') {
            if (colorTwo === 'red2') {
                logoC.src = "bbr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "bby.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "bbg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "bbb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
    }
    else if (logo === 'flowerLogo') {
        if (colorOne === 'red') {
            if (colorTwo === 'red2') {
                logoC.src = "frr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "fry.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "frg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "frb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'yellow') {
            if (colorTwo === 'red2') {
                logoC.src = "fyr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "fyy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "fyg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "fyb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'green') {
            if (colorTwo === 'red2') {
                logoC.src = "fgr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "fgy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "fgg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "fgb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'blue') {
            if (colorTwo === 'red2') {
                logoC.src = "fbr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "fby.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "fbg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "fbb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
    }
    else if (logo === 'starLogo') {
        if (colorOne === 'red') {
            if (colorTwo === 'red2') {
                logoC.src = "srr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "sry.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "srg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "srb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'yellow') {
            if (colorTwo === 'red2') {
                logoC.src = "syr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "syy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "syg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "syb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'green') {
            if (colorTwo === 'red2') {
                logoC.src = "sgr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "sgy.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "sgg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "sgb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
        else if (colorOne === 'blue') {
            if (colorTwo === 'red2') {
                logoC.src = "sbr.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'yellow2') {
                logoC.src = "sby.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'green2') {
                logoC.src = "sbg.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
            else if (colorTwo === 'blue2') {
                logoC.src = "sbb.png";
                logoC.style.height = '100px';
                logoC.style.width = '100px';
            }
        }
    }
    logoC.style.padding = "0px 7px 10px 0px";
    // else if (colorOne === 'yellow') {
    //     adIn.style.backgroundColor = '#ffa500';
    // }
    // else if (colorOne === 'green') {
    //     adIn.style.backgroundColor = '#6b8e23';
    // }
    // else if (colorOne === 'blue') {
    //     adIn.style.backgroundColor = '#191970';
    // }

}