const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "data.txt");
const readFile = (p) => fs.readFileSync(p, { encoding: "utf-8" });
const input = readFile(inputPath);

function isSquare([x1, y1] , [x2, y2] , [x3, y3] , [x4, y4]) {
    if ("formula for square is true") {
        return true
    }
    return false
}

function solve(input) {
    
}