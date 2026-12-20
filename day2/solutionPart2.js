const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "data.txt");
const readFile = (p) => fs.readFileSync(p, { encoding: "utf-8" });
const input = readFile(inputPath);

function solve(input) {
    const r = 0
    const o = 1
    const y = 2
    const g = 3
    const b = 4
    const v = 5
    let distanceTravelled = 0
    const arrayInput = [r]
    const newArrayInput = []
    for (const char of input) {
        if (char === "r") {
            arrayInput.push(r)
        }
        if (char === "o") {
            arrayInput.push(o)
        }
        if (char === "y") {
            arrayInput.push(y)
        }
        if (char === "g") {
            arrayInput.push(g)
        }
        if (char === "b") {
            arrayInput.push(b)
        }
        if (char === "v") {
            arrayInput.push(v)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === r) {
            newArrayInput.push(r)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === v) {
            newArrayInput.push(v)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === b) {
            newArrayInput.push(b)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === g) {
            newArrayInput.push(g)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === y) {
            newArrayInput.push(y)
        }
    }
    for (let i = 0; i < arrayInput.length; i++) {
        if (arrayInput[i] === o) {
            newArrayInput.push(o)
        }
    }
    for (let i = 0; i < newArrayInput.length; i++) {
        let distancePerChar = 0
        let nextChar = newArrayInput[i + 1]
        let char = newArrayInput[i]
        if ((nextChar - char) > 0) {
            distancePerChar = nextChar - char
            distanceTravelled = distanceTravelled + distancePerChar
        }
        if ((nextChar - char) <= 0) {
            distancePerChar = nextChar - char + 6
            distanceTravelled = distanceTravelled + distancePerChar
        }
    }
    return distanceTravelled
}

console.log(solve(input))