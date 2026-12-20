// if else is gamoyenebit qulebis shefaseba
let score = 93;
let grade;

if (score >= 92) {
    grade = "A";
} else if (score >= 82) {
    grade = "B";
} else if (score >= 72) {
    grade = "C";
} else if (score >= 62) {
    grade = "D";
} else if (score >= 52) {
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