// Write a function that searches for an element in an array and return the index, if the element is not present then just return -1

let arr = [4, 2, 0, 10, 8, 30];

function findElements(arr, num) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === num) {
      return i;
    }
  }
  return -1;
}

// console.log(findElements(arr, 49));

// write a function that returns the number of negative numbers in an array

function countNegativeNumber(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
      count++;
    }
  }
  return count;
}

// console.log(countNegativeNumber([2, -6, 9, 23, -8, 40, 30, -76, -4]));

// Write a function that returns the largest number in an array

function largestNumber(arr) {
  let big = 0;
  for (let i = 0; i < arr.length; i++) {
    if (big < arr[i]) {
      big = arr[i];
    }
  }
  return big;
}

console.log(largestNumber([5, 10, 30, 55, 222, 66, 32, 84, 41]));
