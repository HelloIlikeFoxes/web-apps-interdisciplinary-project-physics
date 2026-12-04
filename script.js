let solveVariable= "";

function findWork() {
    solveVariable="work";
    document.getElementById("label1").textContent = "Force";
    document.getElementById("label2").textContent = "Distance";
    document.getElementById("label3").textContent = "Angle";

    document.getElementById("label1").hidden=false;
    document.getElementById("label2").hidden=false;
    document.getElementById("label3").hidden=false;

    document.getElementById("input1").hidden=false;
    document.getElementById("input2").hidden=false;
    document.getElementById("input3").hidden=false;

    document.getElementById("calculate button").hidden=false;

    document.getElementById("input variables").textContent = "Please enter force, distance and the angle";
}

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

function calculate() {
    let input1 = parseFloat(document.getElementById("input1").value);
    let input2 = parseFloat(document.getElementById("input2").value);
    let input3 = parseFloat(document.getElementById("input3").value);
    let result;

    if (solveVariable === "work") {
        result = input1 * input2 * Math.cos(input3 * (Math.PI / 180));
    } else if (solveVariable === "force") {
        result = input1 / (input2 * Math.cos(input3 * (Math.PI / 180)));
    } else if (solveVariable === "distance") {
        result = input1 / (input2 * Math.cos(input3 * (Math.PI / 180)));
    } else if (solveVariable === "angle") {
        result = Math.acos(input3 / (input1 * input2)) * (180 / Math.PI);
    }

    document.getElementById("result").textContent = "Result: " + result;
    document.getElementById("result").hidden=false;
}

function checkAnswer(question, variable) {
    document.getElementById("answer1").hidden=false;
    
    // Define hints for each variable 
    const hints = {
       work: "Close! Remember to use the formula W = F * d * cos(θ)",
       force: "Close! Remember to use the formula F = W / (d * cos(θ))",
       distance: "Close! Remember to use the formula d = W / (F * cos(θ))",
       angle: "Close! Remember to use the formula θ = arccos(W / (F * d))"
   };
  
   // Define correct answers for each question
    const answers = {
       1: 43.301
        
    };

    const correctAnswer = answers[question];
    const userInput = document.querySelector(`#userAnswer${question}`).value;
    const userAnswer = parseFloat(userInput);
    const feedbackEl = document.querySelector(`#answer${question}`);

    feedbackEl.hidden = false;
  
    if (isNaN(userAnswer)) {
       feedbackEl.textContent = "Please enter a number first.";
       feedbackEl.style.color = "orange";
       return;
    }
  
    if (Math.abs(userAnswer - correctAnswer) <= 0.05) {
       feedbackEl.textContent = "Correct! Good job!";
       feedbackEl.style.color = "green";
    } else {
       feedbackEl.textContent = hints[variable] || "Incorrect, try again!";
       feedbackEl.style.color = "red";
    }
}