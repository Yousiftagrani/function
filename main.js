
let studentName = "Yousif";
let rollNumber = 1234;


function checkResult() {

    
    let marks = 80;
    let totalMarks = 100;
    let percentage = (marks / totalMarks) * 100;

    console.log("Student Name: " + studentName);
    console.log("Roll Number: " + rollNumber);
    console.log("Percentage: " + percentage + "%");

    alert("Hello " + studentName +
          "\nRoll No: " + rollNumber +
          "\nPercentage: " + percentage + "%");
}


checkResult();