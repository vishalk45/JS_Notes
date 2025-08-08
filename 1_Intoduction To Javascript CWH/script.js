  alert("hello world");

        console.log("Hello, this is a console log message!");
        console.log("Another log message for debugging purposes.");
        // console.error("This is an error message for debugging.");
        // console.warn("This is a warning message for caution.");

        let a = prompt("Enter your name:");
        console.log("User's name is: " + a);

        let b = confirm("Do you want to proceed?");
        console.log("User's confirmation: " + b);

        if (b) {
            console.log("User chose to proceed.");
        }

         else {
            console.log("User chose not to proceed.");
        }
        
        