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

const reverseString = (str) => str.split("").reverse().join("");
console.log(reverseString("Hello"));
