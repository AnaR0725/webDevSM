let username = "admin#1";
let passcode = "ohs1234-";
(function passcodeprotect() {
    let passin = request.getParameter("pass");
    let userin = request.getParameter("user");
    while (passcode != passin && username != userin) {
        alert("Password or Username is incorrect");
        return passcodeprotect();
    }
}())
window.open("adminInfo.html")