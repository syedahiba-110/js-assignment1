
var length = parseInt(prompt("Enter password length:"));

if (length < 8) {
    alert("Password must be at least 8 characters.");
}
else if (length > 20) {
    alert("Maximum 20 characters allowed.");
}
else {

    var lowercase = "abcdefghijklmnopqrstuvwxyz".split("");
    var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    var numbers = "0123456789".split("");
    var symbols = "!@#$%&*".split("");

    var allArrays = [lowercase, uppercase, numbers, symbols];

    var password = "";

    for (var i = 0; i < length; i++) {

        var randomArray = Math.floor(Math.random() * 4);

        var selectedArray = allArrays[randomArray];

        var randomCharacter = Math.floor(Math.random() * selectedArray.length);

        password += selectedArray[randomCharacter];
    }

    alert("Your password is: " + password + 
          " (Length: " + password.length + ")");
}
