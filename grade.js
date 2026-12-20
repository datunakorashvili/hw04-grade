
// Grade evaluation using if else

let score = 91;
let grade;

if (score >= 91) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >= 71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D";
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

let result = score >= 51 ? "passed" : "not passed";

console.log("Score: " + score);
console.log("Grade: " + grade);
console.log("Result: " + result);

switch (grade) {
    case "A":
        console.log("Excellent!");
        break;
    case "B":
        console.log("Very good!");
        break;
    case "C":
        console.log("Good!");
        break;
    case "D":
        console.log("Satisfactory!");
        break;
    case "E":
        console.log("Passed!");
        break;
    default:
        console.log("Failed!");
        break;
}

        break;
    default:
        console.log("Failed!");
        break;
}
