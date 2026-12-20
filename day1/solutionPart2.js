const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, "data.txt");
const readFile = (p) => fs.readFileSync(p, { encoding: "utf-8" });
const input = readFile(inputPath);

function solve(input) {
  const inputList = input.split("\n");
  const integerList = inputList.map((str) => {
    return parseInt(str);
  });
  const valueCounts = {};
  for (const num of integerList) {
    if (valueCounts[num] === undefined) {
      //{57 : 0 , 42 : 1}
      valueCounts[num] = 0;
    }
    valueCounts[num]++;
  }
  const listOfValueCounts = Object.entries(valueCounts);
  const sortedList = listOfValueCounts.sort((a, b) => {
    return a[1] - b[1];
  });
  const listOfKeys = sortedList.map((el) => {
    return el[0]
  })
  return listOfKeys[0] * listOfKeys[1] * listOfKeys[2]
}

console.log(solve(input));
