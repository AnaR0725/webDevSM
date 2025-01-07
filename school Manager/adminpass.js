let username = "admin#1";
let passcode = "ohs1234-";
(function passcodeprotect() {
    let passin = request.getParameter("pass");
    while (passcode != passin) {
        alert("Password is incorrect");
        return passcodeprotect();
    }
}())