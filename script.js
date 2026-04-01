 const statementBox = document.getElementById('statementBox');
        const outputBox = document.getElementById('outputBox');

        function printStatement(msg) {
            statementBox.innerHTML = msg;
        }

        function printOutput(msg) {
            outputBox.innerHTML = msg;
        }

        function clearStatement() {
            statementBox.innerHTML = "";
        }

        function clearOutput() {
            outputBox.innerHTML = "";
        }

        // 1. Concatenate Some Strings
        function concatStrings() {
            let str1 = "JavaScript";
            let str2 = "is";
            let str3 = "Awesome!";
            
            printStatement(`let message = "${str1}" + " " + "${str2}" + " " + "${str3}";`);
            
            let result = str1 + " " + str2 + " " + str3;
            printOutput(`<strong>${result}</strong>`);
        }

        // 2. Ask Name From User
        function askName() {
            printStatement('prompt("Please enter your name:", "Husnain");');
            
            let userName = prompt("Please enter your name:", "Husnain");
            if (userName) {
                printOutput(`Hello, <strong>${userName}</strong>! Welcome to the Website.`);
            } else {
                printOutput("<span class='text-danger'>User cancelled the prompt.</span>");
            }
        }

        // 3. Comparison Operators
        function compOperators() {
            let a = 10;
            let b = "10";
            
            printStatement(`a = 10 (number), b = "10" (string). Check: a === b`);
            
            if (a === b) {
                printOutput("Result: <strong>True</strong> (Strict Equality)");
            } else {
                printOutput("Result: <strong>False</strong> (Strict Equality checks type as well)");
            }
        }

        // 4. if else if
        function ifElseIf() {
            printStatement("Checking marks to determine grade using if...else if...");
            
            let marks = prompt("Enter your marks (0-100):");
            marks = Number(marks);

            if (isNaN(marks)) {
                printOutput("<span class='text-danger'>Invalid input. Please enter a number.</span>");
            } else if (marks >= 80) {
                printOutput("Grade: <strong>A+</strong>");
            } else if (marks >= 70) {
                printOutput("Grade: <strong>A</strong>");
            } else if (marks >= 60) {
                printOutput("Grade: <strong>B</strong>");
            } else {
                printOutput("Grade: <strong>Fail / Needs Improvement</strong>");
            }
        }

        // 5. Testing Sets of Conditions (&& and ||)
        function testSetsOfConditions() {
            let age = 22;
            let hasTicket = true;
            
            printStatement(`if (age >= 18 && hasTicket === true) { ... }`);
            
            if (age >= 18 && hasTicket) {
                printOutput("Access <strong>Granted</strong>. You are an adult with a ticket.");
            } else {
                printOutput("Access <strong>Denied</strong>.");
            }
        }

        // 6. if Statements Nested
        function nestedIf() {
            printStatement("Nested if: Checking password length, then checking for spaces.");
            
            let pwd = prompt("Create a password (min 6 chars, no spaces):");
            
            if (pwd) {
                if (pwd.length >= 6) {
                    if (pwd.indexOf(' ') === -1) {
                        printOutput("<span class='text-success'><strong>Valid Password!</strong> Length is good and no spaces found.</span>");
                    } else {
                        printOutput("<span class='text-danger'>Invalid: Password cannot contain spaces.</span>");
                    }
                } else {
                    printOutput("<span class='text-danger'>Invalid: Password is too short (less than 6 characters).</span>");
                }
            } else {
                printOutput("Operation cancelled.");
            }
        }

        // 7. Login
        function loginCheck() {
            printStatement("Simple Login Authentication.");
            
            let username = prompt("Enter Username (hint: admin):");
            
            if (username === "admin") {
                let password = prompt("Enter Password (hint: 12345):");
                if (password === "12345") {
                    printOutput("<span class='text-success'><strong>Login Successful!</strong> Welcome Admin.</span>");
                } else {
                    printOutput("<span class='text-danger'>Incorrect Password!</span>");
                }
            } else {
                printOutput("<span class='text-danger'>User not found!</span>");
            }
        }

        // 8. Check
        function simpleCheck() {
            printStatement("Checking if a number is Even or Odd.");
            
            let num = prompt("Enter a number to check:");
            num = Number(num);
            
            if (!isNaN(num)) {
                if (num % 2 === 0) {
                    printOutput(`The number ${num} is <strong>Even</strong>.`);
                } else {
                    printOutput(`The number ${num} is <strong>Odd</strong>.`);
                }
            } else {
                printOutput("<span class='text-danger'>Please enter a valid number.</span>");
            }
        }