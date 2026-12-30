// const str = "hello divyansh"

// const axios = require("axios")

// console.log(/divyansh/.test(str));
// // true
// console.log(str.match(/divyansh/));
// // [ 'divyansh', index: 6, input: 'hello divyansh', groups: undefined ]
// console.log(str.search(/divyansh/));
// //index : 6
// console.log(str.replace(/divyansh/, "world"));
// // hello world
// console.log(str.split(/\s/));
// // ["Hello", "JavaScript"]
// const str = "My age is 25";
// console.log(str.match(/\d/));
// // [ '2', index: 10, input: 'My age is 25', groups: undefined ]
// console.log(str.match(/\d/g));
// // [ '2', '5' ]
// console.log(str.match(/\D/g));
// // [
// //   'M', 'y', ' ', 'a',
// //   'g', 'e', ' ', 'i',
// //   's', ' '
// // ]
// console.log(str.match(/\s/g));
// //[ ' ', ' ', ' ' ]
// console.log(str.match(/\S/g));
// // // [
// //   'M', 'y', 'a',
// //   'g', 'e', 'i',
// //   's', '2', '5'
// // ]
// console.log(str.match(/\w/g));
// // [
// //   'M', 'y', 'a',
// //   'g', 'e', 'i',
// //   's', '2', '5'
// // ]

// console.log(str.match(/\W/g));
// [ ' ', ' ', ' ' ]

// const str = "javascript"

// console.log(str.match(/[abc]/g));
// // [ 'a', 'a', 'c' ]
// console.log(str.match(/[a-z]/g));
// // [
// //   'j', 'a', 'v', 'a',
// //   's', 'c', 'r', 'i',
// //   'p', 't'
// // ]
// console.log(str.match(/[A-Z]/g));
// // null
// console.log(str.match(/[0-9]/g));
// // null
// console.log(str.match(/[a-zA-Z]/g));
// // [
// //   'j', 'a', 'v', 'a',
// //   's', 'c', 'r', 'i',
// //   'p', 't'
// // ]
// console.log(str.match(/[^0-9]/g));
// ^ NOT
// [
//   'j', 'a', 'v', 'a',
//   's', 'c', 'r', 'i',
//   'p', 't'
// ]

// const str = "Hello hello HELLO";
// console.log(str.match(/Hello/gi));
// [ 'Hello', 'hello', 'HELLO' ]

// const str = `Hello
// World
// JavaScript`;

// console.log(str.match(/^World$/m));
// [
//   'World',
//   index: 6,
//   input: 'Hello\nWorld\nJavaScript',
//   groups: undefined
// ]
// const str = `Hello
// World`;
// console.log(str.match(/Hello.World/s));
// [ 'Hello\nWorld', index: 0, input: 'Hello\nWorld', groups: undefined ]

// const str = "😀";
// console.log(str.match(/./u));
// [ '😀', index: 0, input: '😀', groups: undefined ]

// const str = "aaa aa a";
// console.log(str.match(/a{2,3}/g));

// for(let a = 0; a < 5; a++){
//     setTimeout(() => {
//         console.log(a)
//     } , 1000)
// }

// Array.prototype.myReduce = function (callback, initialValue) {
//     let accumulator = initialValue;
//     for (let i = 0; i < this.length; i++) {
//         accumulator = callback(
//             accumulator,
//             this[i],
//             i,
//             this
//         );
//     }   
//     return accumulator;
// };
// const arr = [10, 20, 30, 40];
// const result = arr.myReduce((acc, cur , i , array) => {
//     return acc + cur;
// }, 0);


// console.log(result); // 100

// const arr = [10, 20, 30, 40];

// function reduce(arr , cb , init) {
//     let acumulator = init
//         for(let i = 0; i < arr.length; i++){    
//         acumulator = cb(acumulator , arr[i])
//         }
//    return acumulator
// }

// const res = reduce(arr , (acc, cur) => acc + cur, 3)
// console.log(res)


// const str = "i am rockstar";
// let spaceIndex = 0
// let rev = ""
// for(let i = 0;i <str.length ; i++){
//     if(str[i] === " "){
//         spaceIndex = i
//     }
// }
// console.log(rev)
// for(let i = 0;i <= spaceIndex ; i++){
//     rev += str[i]
// }
// console.log(rev)
// for (let i = str.length - 1; i > spaceIndex; i--) {
//     rev += str[i];
// }
// console.log(rev)

// const str = "i am rockstar";
// let spacecount = 0
// let result = ""
// for(let i = 0;i <str.length ; i++){
//    if(str[i] == " "){
//        spacecount++
//    }
//     if(spacecount == 2){
//          result += str[i];
//     }
// }

// console.log(result)

// const str = "mauhghaam"

// let result = true
// for(let i=0;i<str.length;i++){
//    // console.log(str[str.length - i - 1])
//    if(str[i]  !== str[str.length - i - 1]){
//       result = false
//       break;
//    }
// }
// console.log(result)



// const str = "my name is sahil";
// let newStr = "";
// let word = "";

// for (let i = 0; i <= str.length; i++) {

//     if (str[i] !== " " && i !== str.length) {
//         word = str[i] + word;
//     } 
//     else {
//         newStr += word + " ";
//         word = "";
//     }
// }

// console.log(newStr);

// const str = "my name is sahil";
// let newStr = "";

// for (let i = str.length - 1; i >= 0; i--) {
//     newStr += str[i]
// }

// console.log(newStr);

// const str = "javaScript";

// let vowels = 0
// let consonants = 0
// for (let i = str.length - 1; i >= 0; i++) {
//     if (
//         str[i] == "a" ||
//         str[i] == "e" ||
//         str[i] == "i" ||
//         str[i] == "o" ||
//         str[i] == "u"
//     ) {
//         vowels++
//     } else {
//         consonants++
//     }
// }

// console.log(newStr);


// const str = "jajvaScript";
// let Non_repeatingChar = ""

// for (let i = 0; i < str.length; i++) {
//     let count = 0
//     for (let j = 0; j < str.length; j++) {
//         if (str[i] === str[j]) {
//             count++
//         }
//     }
//     if (count === 1) {
//         Non_repeatingChar = str[i];
//         break;
//     }
// }

// console.log(Non_repeatingChar);


// const str = "javaScript";
// let accuracy = {}

// for (let i = 0; i < str.length; i++) {
//     if (accuracy[str[i]]) {
//         accuracy[str[i]]++
//     } else {

//         accuracy[str[i]] = 1
//     }
// }

// console.log(accuracy);


// let str1 = "listen"
// let str2 = "silent"
// let isTrue = true
// for (let i = 0; i < str1.length; i++) {
//     for (let j = 0; j < str2.length; j++) {
//         if (str1[i] !== str2[j]) {
//             isTrue = false
//             break;
//         }
//     }
// }

// console.log(isTrue);

// const common = async (varients) => {
//     try {
//         const response = await fetch(varients?.url, {
//             method: varients?.method.toUpperCase(),
//             headers: {
//                 "Content-Type": "application/json",
//             },
//             params: varients?.params,
//             ...(varients?.method.toLowerCase() === "post" && {
//                 body: JSON.stringify(varients?.data || {}),
//             }),
//         });
//         const result = await response.json()
//         console.log(result)
//     } catch (error) {
//         console.log("api error : ", error);
//     }
// }
// const obj = {
//     method: "get",
//     url: "https://api.my-eshop.in/api/v1/products-search-new",
//     params: "categoryapple"
// }
// // const obj = {
// //     method: "post",
// //     url: "https://api.my-eshop.in/api/v1/auth/register",
// //     data: {
// //         firstName: "Dr.sunil",
// //         lastName: "Kumar",
// //         email: "Dasunil@gmail.com",
// //         phone: "9286843210",
// //         password: "Password@123",
// //         confirmPassword: "Password@123",
// //     },
// //     params: "category=apple"
// // }
// common(obj)

// const name = "divyansh"
// console.log(name)

// ( () => {
//   const name = "divyansh";
//   console.log(name);
// })();

// const str = "javasscript"
// let maxAcc = 0
// let newStr = {}
// let char = ""
// for (let i = 0; i < str.length; i++) {
//     if (newStr[str[i]]) {
//         newStr[str[i]]++
//     } else {
//         newStr[str[i]] = 1
//     }
//     if (newStr[str[i]] > maxAcc) {
//         maxAcc = newStr[str[i]]
//         char = str[i]
//     }
// }
// for (let key in newStr) {
//     if (newStr[key] === maxAcc) {
//         char.push(key);
//     }
// }
// console.log(char)


// function getUser() {
//     return fetch("http://dummyjson.com/products")
//         .then(response => response.json())
//         .then(data => {
//             console.log(data);
//         })
//         .catch(error => {
//             console.log(error);
//         });
// }
// getUser()
console.log(Aname);
console.log(Aage);
let Aname = "divyansh"  
let Aage = "divyansh"  









