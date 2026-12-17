
const result = document.getElementById("result");
const samples = document.getElementById("samples");
const jsonResult = document.getElementById("jsonResult");
const language = document.getElementById("language");


// Function to calculate grade

function calculateGrade(marks)
{
    if (marks >= 80)
    {
        return "A";
    }
    else if (marks >= 60)
    {
        return "B";
    }
    else if (marks >= 40)
    {
        return "C";
    }
    else
    {
        return "Needs practice";
    }
}


// Display three sample marks using a loop

const sampleMarks = [85, 60, 40];

for (let i = 0; i < sampleMarks.length; i++)
{
    samples.textContent += sampleMarks[i] + " ";
}


// Display browser language using BOM

language.textContent = navigator.language;


// DOM event for Calculate button

document.getElementById("calculate")
.addEventListener("click", function()
{
    const name = document.getElementById("studentName").value.trim();

    const marksInput = document.getElementById("marks").value;

    // Check blank marks

    if (marksInput === "")
    {
        result.textContent = "Please enter marks.";
        jsonResult.textContent = "";
        return;
    }

    const marks = Number(marksInput);

    // Check invalid marks

    if (!Number.isFinite(marks) || marks < 0 || marks > 100)
    {
        result.textContent = "Invalid marks! Enter marks between 0 and 100.";
        jsonResult.textContent = "";
        return;
    }

    if (name === "")
    {
        result.textContent = "Please enter student name.";
        jsonResult.textContent = "";
        return;
    }

    const grade = calculateGrade(marks);

    result.textContent = name + " scored " + marks + " marks. Grade: " + grade;


    // Create student object

    const student = {
        name: name,
        marks: marks,
        grade: grade
    };


    // Convert object into JSON

    const text = JSON.stringify(student, null, 4);

    jsonResult.textContent = text;

});
