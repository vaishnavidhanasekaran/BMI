function calculateBMI() {
    let height = parseFloat(document.getElementById("height").value);
    let weight = parseFloat(document.getElementById("weight").value);
    height = height / 100;
    let bmi = weight / (height * height);
    bmi = bmi.toFixed(2);
    let result = "";
    if (bmi < 18.5) {
        result = "Underweight";
    } 
    else if (bmi >= 18.5 && bmi < 25) {
        result = "Normal weight";
    }
    else if (bmi >= 25 && bmi < 30) {
        result = "Overweight";
    }
    else {
        result = "Obese";
    }
    document.getElementById("result").innerText = "Your BMI is " + bmi + " (" + result + ")";
}