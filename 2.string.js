// Reverse a String
// Hello -> olleH

// function reverseString(str) {
//   let reversed = "";
//   for (let i = 0; i < str.length; i++) {
//     reversed = str[i] + reversed;
//     console.log(str[i]);
//   }
//   return reversed;
// }

// function reverseString(str) {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//     console.log(str[i]);
//   }
//   return reversed;
// }

// const reverseString = (str) => str.split("").reverse().join("");
// console.log(reverseString("Hello"));

// Palindrome
// function isPalindrome(str) {
//   let reversed = "";
//   for (let i = str.length - 1; i >= 0; i--) {
//     reversed += str[i];
//   }
//   if (str == reversed) {
//     return `${str} is palindrome`;
//   } else return `${str} is not palindrome`;
// }

const isPalindrome = (str) => {
  if (typeof str !== "string") return "Enter a valid string";
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return `${str} is not a palindrome`;
    }
    left++;
    right--;
  }
  return `${str} is a palindrome`;
};
// console.log(isPalindrome("abhijeet"));
// console.log(isPalindrome("racecar"));

// sentence capitalization

const capitalize = (str) => {
  return str
    .toLowerCase()
    .split(" ")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
};

// console.log(capitalize("Hello my name is akarsh"));

const fizBuzz = (number) => {
  for (let i = 1; i <= number; i++) {
    if (i % 3 == 0 && i % 5 == 0) {
      console.log("FizzBuzz");
    } else if (i % 3 == 0) {
      console.log("Fizz");
    } else if (i % 5 == 0) {
      console.log("Buzz");
    } else console.log(i);
  }
};

fizBuzz(100);
