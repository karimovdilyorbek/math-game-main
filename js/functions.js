export function getRandomNumber(num) {
  return Math.trunc(Math.random() * num);
}

export function getRandomNumberArray(num, res) {
  const result = [];

  while (true) {
    let randomNum = getRandomNumber(99);
    while (randomNum === res) {
      randomNum = getRandomNumber(99);
    }
    result.push(randomNum);
    if (result.length === num) break;
  }
  return result;
}

export function readyRandomNumbers(array, res) {
  const randomIndex = getRandomNumber(array.length);
  array[randomIndex] = res;
  return array;
}

export function calc(expression) {
  let result = 0;
  eval(`result = ${expression}`);
  return result;
}
