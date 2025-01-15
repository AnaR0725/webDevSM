function check() {
    let val = localStorage.getItem("school");
    console.log(val);
    if (val === 'OA') {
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
    else if (val === 'BA') {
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
    else if (val === 'RA') {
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
    else if (val === 'LA') {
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

}
function back() {
    let val = localStorage.getItem("school");
    console.log(val);
    if (val === 'OA') {
        let cO = localStorage.getItem("ocolorOne");
        console.log(cO);
        let cT = localStorage.getItem("ocolorTwo");
        console.log(cT);
        let lo = localStorage.getItem("ologo");
        console.log(lo);
        window.location = "adminSI.html";
    }
    else if (val === "BA") {
        let cO = localStorage.getItem("bcolorOne");
        console.log(cO);
        let cT = localStorage.getItem("bcolorTwo");
        console.log(cT);
        let lo = localStorage.getItem("blogo");
        console.log(lo);
        window.location = "adminSI.html";
    }
    else if (val === "RA") {
        let cO = localStorage.getItem("rcolorOne");
        console.log(cO);
        let cT = localStorage.getItem("rcolorTwo");
        console.log(cT);
        let lo = localStorage.getItem("rlogo");
        console.log(lo);
        window.location = "adminSI.html";
    }
    else if (val === "LA") {
        let cO = localStorage.getItem("lcolorOne");
        console.log(cO);
        let cT = localStorage.getItem("lcolorTwo");
        console.log(cT);
        let lo = localStorage.getItem("llogo");
        console.log(lo);
        window.location = "adminSI.html";
    }

}
function set() {
    let val = localStorage.getItem("school");
    console.log(val);
    if (val === 'OA') {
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
    else if (val === 'BA') {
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
    else if (val === 'RA') {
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
    else if (val === 'LA') {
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

}