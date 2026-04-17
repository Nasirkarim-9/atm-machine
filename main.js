alert("Welcome to ATM Machine");

var correctPin = 1234;
var balance = 10000;

function atmSystem() {
    var pin;
    var attempts = 3;

    for (var i = 1; i <= attempts; i++) {
        pin = parseInt(prompt("Enter your PIN:"));

        if (pin === correctPin) {
            alert("PIN Correct ✅");
            break;
        } else {
            alert("Wrong PIN ❌ Attempts left: " + (attempts - i));
        }

        if (i === attempts && pin !== correctPin) {
            alert("Card Blocked 🔒");
            return;
        }
    }

    var choice;

    do {
        choice = prompt(
            "ATM Menu:\n1. Check Balance\n2. Deposit\n3. Withdraw\n4. Exit"
        );

        if (choice == 1) {
            alert("Your Balance is: " + balance);
            console.log("Balance Checked: " + balance);

        } else if (choice == 2) {
            var deposit = parseFloat(prompt("Enter amount to deposit:"));

            if (deposit > 0) {
                balance += deposit;
                alert("Deposit Successful ✅");
                console.log("Deposited: " + deposit);
            } else {
                alert("Invalid amount ❌");
            }

        } else if (choice == 3) {
            var withdraw = parseFloat(prompt("Enter amount to withdraw:"));

            if (withdraw > 0 && withdraw <= balance) {
                balance -= withdraw;
                alert("Withdraw Successful ✅");
                console.log("Withdrawn: " + withdraw);
            } else {
                alert("Insufficient balance ❌");
            }

        } else if (choice == 4) {
            alert("Thank you for using ATM 👋");
        } else {
            alert("Invalid choice ❌");
        }

    } while (choice != 4); 
}

atmSystem();