let solveVariable= "";

function findWork() {
    // letting it know we are solving for work
    solveVariable="work";
    //decide what each element represents which variable
    document.getElementById("label1").textContent = "Force";
    document.getElementById("label2").textContent = "Distance";
    document.getElementById("label3").textContent = "Angle";

    //showing the different variables
    document.getElementById("label1").hidden=false;
    document.getElementById("label2").hidden=false;
    document.getElementById("label3").hidden=false;

    //showing different variables
    document.getElementById("input1").hidden=false;
    document.getElementById("input2").hidden=false;
    document.getElementById("input3").hidden=false;

    //showing the calculate button
    document.getElementById("calculate button").hidden=false;

    //asking the user to input the variables
    document.getElementById("input variables").textContent = "Please enter force, distance and the angle";
}

//basilcy the same as findWork but for force
function findForce() {
    solveVariable="force";
    document.getElementById("label1").textContent = "Work";
    document.getElementById("label2").textContent = "Distance";
    document.getElementById("label3").textContent = "Angle";

    document.getElementById("label1").hidden=false;
    document.getElementById("label2").hidden=false;
    document.getElementById("label3").hidden=false;

    document.getElementById("input1").hidden=false;
    document.getElementById("input2").hidden=false;
    document.getElementById("input3").hidden=false;

    document.getElementById("calculate button").hidden=false;

    document.getElementById("input variables").textContent = "Please enter work, distance and the angle";
}

//basilcy the same as findWork but for distance
function findDistance() {
    solveVariable="distance";
    document.getElementById("label1").textContent = "Force";
    document.getElementById("label2").textContent = "Work";
    document.getElementById("label3").textContent = "Angle";

    document.getElementById("label1").hidden=false;
    document.getElementById("label2").hidden=false;
    document.getElementById("label3").hidden=false;

    document.getElementById("input1").hidden=false;
    document.getElementById("input2").hidden=false;
    document.getElementById("input3").hidden=false;

    document.getElementById("calculate button").hidden=false;

    document.getElementById("input variables").textContent = "Please enter force, work and the angle";
}

//basilcy the same as findWork but for the angle
function findAngle() {
    solveVariable="angle";
    document.getElementById("label1").textContent = "Force";
    document.getElementById("label2").textContent = "Distance";
    document.getElementById("label3").textContent = "Work";

    document.getElementById("label1").hidden=false;
    document.getElementById("label2").hidden=false;
    document.getElementById("label3").hidden=false;

    document.getElementById("input1").hidden=false;
    document.getElementById("input2").hidden=false;
    document.getElementById("input3").hidden=false;

    document.getElementById("calculate button").hidden=false;

    document.getElementById("input variables").textContent = "Please enter force, distance and work";
}

//calculating the variable based on what the user is solving for
function calculate() {
    //geting the vaules form the user
    let input1 = parseFloat(document.getElementById("input1").value);
    let input2 = parseFloat(document.getElementById("input2").value);
    let input3 = parseFloat(document.getElementById("input3").value);
    let result;

    //calculating for the variable
    if (solveVariable === "work") {
        result = input1 * input2 * Math.cos(input3 * (Math.PI / 180));
    } else if (solveVariable === "force") {
        result = input1 / (input2 * Math.cos(input3 * (Math.PI / 180)));
    } else if (solveVariable === "distance") {
        result = input1 / (input2 * Math.cos(input3 * (Math.PI / 180)));
    } else if (solveVariable === "angle") {
        result = Math.acos(input3 / (input1 * input2)) * (180 / Math.PI);
    }

    //showing the result
    document.getElementById("result").textContent = "Result: " + result;
    document.getElementById("result").hidden=false;
}

function checkAnswer(question, variable) {
    document.getElementById("answer1").hidden=false;
    
    // Define hints for each variable 
    const hints = {
       work: "Close! Remember to use the formula W = F * d * cos(θ).",
       force: "Close! Remember to use the formula F = W / (d * cos(θ)).",
       distance: "Close! Remember to use the formula d = W / (F * cos(θ)).",
       angle: "Close! Remember to use the formula θ = arccos(W / (F * d))."
   };
  
   // Define correct answers for each question
    const answers = {
       1: 43.301,
       2: 5,
       3: 1.667,
       4: 60,
       5: 21.284,
    };

    //i used ai to do this so the code was much more clean and easy to understand
    // getting the correct answer
    const correctAnswer = answers[question];
    //getting user input for this question
    const userInput = document.querySelector(`#userAnswer${question}`).value;
    const userAnswer = parseFloat(userInput);
    // getting the feedback part for this question
    const feedbackEl = document.querySelector(`#answer${question}`);

    feedbackEl.hidden = false;
  
    //making sure the user inputed a number
    if (isNaN(userAnswer)) {
       feedbackEl.textContent = "Please enter a number.";
       feedbackEl.style.color = "orange";
       return;
    }
  
    // checking if the user is correct
    if (userAnswer == correctAnswer) {
       feedbackEl.textContent = "Correct! Good job!";
       feedbackEl.style.color = "green";
    } else {
       feedbackEl.textContent = hints[variable] + " Incorrect, try again!";
       feedbackEl.style.color = "red";
    }
}