var length = parseInt(prompt("Enter password length:"));

if (length < 8) {
    alert("Password must be at least 8 characters.");
}
else if (length > 20) {
    alert("Maximum 20 characters allowed.");
}
else if (isNaN(length)) {
    alert("Please enter a valid number.");
}
else {

    var lowercase = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"];

    var uppercase = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J"];

    var numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

    var symbols = ["!", "@", "#", "$", "%", "&", "*"];

    var allArrays = [lowercase, uppercase, numbers, symbols];

    var password = "";

    for (var i = 0; i < length; i++) {

        var randomArray = Math.floor(Math.random() * allArrays.length);

        var selectedArray = allArrays[randomArray];

        var randomIndex = Math.floor(Math.random() * selectedArray.length);

        password += selectedArray[randomIndex];
    }

    alert("Your password is: " + password +
        "\nLength: " + password.length);
}