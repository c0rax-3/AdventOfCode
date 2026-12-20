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
  let highestCount1 = 0;
  let highestCount2 = 0;
  let highestCount3 = 0;
  let topNum1 = 0;
  let topNum2 = 0;
  let topNum3 = 0;
  const listOfValueCounts = [];
  for (const count in valueCounts) {
    listOfValueCounts.push(valueCounts[count]);
  }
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
      highestCount1 = highestCountForRound;
      topNum1 = winningNum;
    }
    if (i === 1) {
      highestCount2 = highestCountForRound;
      topNum2 = winningNum;
    }
    if (i === 2) {
      highestCount3 = highestCountForRound;
      topNum3 = winningNum;
    }
  }
  return topNum1 * topNum2 * topNum3;
}

console.log(solve(input));
