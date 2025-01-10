function check() {
    const adIn = document.getElementById('adIn');
    adIn.style.backgroundColor = 'pink';
}
function set() {
    const radiosOne = document.getElementsByName('color#1');
    let colorOne = 'none';
    for (var i = 0, length = radiosOne.length; i < length; i++) {
        if (radiosOne[i].checked) {
            colorOne = radiosOne[i].value;
            break;
        }
    }
    console.log(colorOne);
    const radiosTwo = document.getElementsByName('color#2');
    let colorTwo = 'none';
    for (var i = 0, length = radiosTwo.length; i < length; i++) {
        if (radiosTwo[i].checked) {
            colorTwo = radiosTwo[i].value;
            break;
        }
    }
    console.log(colorTwo);
    const radiosThree = document.getElementsByName('logos');
    let logo = 'none';
    for (var i = 0, length = radiosThree.length; i < length; i++) {
        if (radiosThree[i].checked) {
            logo = radiosThree[i].value;
            break;
        }
    }
    console.log(logo);
    const adIn = document.getElementById('adIn');
    if (colorOne === 'red') {
        adIn.style.backgroundColor = 'rgb(201, 39, 39)';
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
    logoC

}