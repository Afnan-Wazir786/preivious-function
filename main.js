



function studentSystem() {

   
    var correctUser = "Afnan";
    var correctPass = "786786";

    var user = prompt("Enter Username:");
    var pass = prompt("Enter Password:");

   
    if (user === correctUser && pass === correctPass) {

        alert("Login Successful ");

        var marks = [85, 45, 60, 30, 75];

      
        for (var i = 0; i < marks.length; i++) {

            var score = marks[i];


            if (score >= 80 && score <= 100) {
                alert("Student " + (i + 1) + ": A Grade  (" + score + ")");
            }
            else if (score >= 60 && score < 80) {
                alert("Student " + (i + 1) + ": B Grade  (" + score + ")");
            }
            else if (score >= 50 && score < 60) {
                alert("Student " + (i + 1) + ": C Grade  (" + score + ")");
            }
            else if (score < 50 && score >= 0) {
                alert("Student " + (i + 1) + ": Fail  (" + score + ")");
            }
            else {
                alert("Student " + (i + 1) + ": Invalid Marks ");
            }
        }

    } 
    else {
        alert("Login Failed ");
    }
}


studentSystem();