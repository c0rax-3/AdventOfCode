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
      valueCounts[num] = [num, 0];
    }
    valueCounts[num][1]++;
  }
  let lowestCount1 = 0;
  let lowestCount2 = 0;
  let lowestCount3 = 0;
  let topNum1 = 0;
  let topNum2 = 0;
  let topNum3 = 0;
  const listOfValueCounts = [];
  for (const count in valueCounts) {
    listOfValueCounts.push(valueCounts[count]);
  }
  for (let i = 0; i < 3; i++) {
    let lowestCountForRound = listOfValueCounts[0][1];
    let indexOfLowestCount = 0;

    for (let j = 1; j < listOfValueCounts.length; j++) {
      if (listOfValueCounts[j][1] < lowestCountForRound) {
        lowestCountForRound = listOfValueCounts[j][1];
        indexOfLowestCount = j;
      }
    }
    const winningNum = listOfValueCounts[indexOfLowestCount][0];
    listOfValueCounts.splice(indexOfLowestCount, 1);
    if (i === 0) {
      lowestCount1 = lowestCountForRound;
      topNum1 = winningNum;
    }
    if (i === 1) {
      lowestCount1 = lowestCountForRound;
      topNum2 = winningNum;
    }
    if (i === 2) {
      lowestCount1 = lowestCountForRound;
      topNum3 = winningNum;
    }
  }
  return topNum1 * topNum2 * topNum3;
}

console.log(solve(input));
