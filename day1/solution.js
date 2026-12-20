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

  let topNum1 = 0;
  let topNum2 = 0;
  let topNum3 = 0;
  const listOfValueCounts = Object.entries(valueCounts);
  for (let i = 0; i < 3; i++) {
    let highestCountForRound = 0;
    let indexOfhighestCount = 0;

    for (let j = 0; j < listOfValueCounts.length; j++) {
      if (listOfValueCounts[j][1] > highestCountForRound) {
        highestCountForRound = listOfValueCounts[j][1];
        indexOfhighestCount = j;
      }
    }
    const winningNum = listOfValueCounts[indexOfhighestCount][0];
    listOfValueCounts.splice(indexOfhighestCount, 1);
    if (i === 0) {
      topNum1 = winningNum;
    }
    if (i === 1) {
      topNum2 = winningNum;
    }
    if (i === 2) {
      topNum3 = winningNum;
    }
  }
  return topNum1 * topNum2 * topNum3;
}

console.log(solve(input));
