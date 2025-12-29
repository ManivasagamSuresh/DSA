var searchMatrix = function (matrix, target) {
  let out = false;
  let binarySearch = (arr) => {
    let left = 0;
    let right = arr.length - 1;
    console.log(arr);
    if(arr[0]> target){}
    while (left <= right) {
      let middle = Math.floor((left + right) / 2);

      if (target === arr[middle]) {
        out = true;
        return;
      }
      if (target < arr[middle]) {
        right = middle - 1;
      } else {
        left = middle + 1;
      }
    }
  };

  let left = 0;
 let right = matrix.length - 1;

 while(left<=right){
  if(out){
    return out
  }
  let middle = Math.floor((left + right) / 2);

  if(target === matrix[middle][0] ) {
    out = true;
    return out;
  }
    if(target < matrix[middle][0]){
      right = middle-1;
    }
    else{
      left = middle;
    }
binarySearch(matrix[left])
left++
 }

  return out
};

console.log(searchMatrix([[1]], 1));

// var searchRange = function (nums, target) {

//   let out = [-1, -1];

//   const search = (isLeft) => {
//     let left = 0;
//   let right = nums.length - 1;
//     let index = -1
//     while (left <= right) {
//       const middle = Math.floor((left + right) / 2);

//       if (nums[middle] === target) {
//          index = middle;
//         if (isLeft) {
//           right = middle - 1;
//           continue;
//         } else {
//           left = middle + 1;
//           continue;
//         }
//       }

//       if (target < nums[middle]) {
//         right = middle - 1;
//       } else {
//         left = middle + 1;
//       }
//     }
//     return index
//   };

//   out[0] = search(true);
//   out[1] = search(false);
//   return out
// };

// console.log(searchRange([3, 3, 3, 3, 3], 6));

// function permute(num, k) {
//   const output = [];
//   const path = [];

//   function backtrack(start) {
//     if (path.length === k) {
//       output.push([...path]); // copy
//       return;
//     }

//     for (let i = start; i <= num ; i++) {
//       path.push(i);
//       backtrack(i + 1);
//       path.pop();
//     }
//   }

//   backtrack(1);
//   return output;
// }

// console.log(permute(4, 2));

// function permute(nums) {
//   const output = [];

//   function backtrack(i) {
//     if (i === nums.length) {
//       output.push([...nums]);
//       return;
//     }

//     for (let j = i; j < nums.length; j++) {
//       [nums[i], nums[j]] = [nums[j], nums[i]];
//       backtrack(i + 1);
//       [nums[i], nums[j]] = [nums[j], nums[i]];
//     }
//   }

//   backtrack(0);
//   return output;
// }

// console.log(permute([1,2]));

// var lengthOfLongestSubstring = function(s) {
//   console.log(s.length)
//   if(s.length < 1){
//     return 0
//   }
//   let arr = new Map();
//   let left = 0;
//   let right = 0;
//  let max = right - left;
//   for (let i = 0; i < s.length; i++) {
//       right = i;
//          if (arr.has(s[i]) &&  arr.get(s[i]) >= left ) {
//         left = arr.get(s[i]) + 1;
//         arr.delete(s[i]);
//         arr.set(s[i], i);

//     } else {
//       arr.set(s[i], i);

//     }

//     max = Math.max((right - left), max);
//   }

//   return max+1;
// };

// console.log(lengthOfLongestSubstring("abcbbcbb"));
// console.log(lengthOfLongestSubstring("bbbbb"));
// console.log(lengthOfLongestSubstring("pwwkew"));
// console.log(lengthOfLongestSubstring(""));
// console.log(lengthOfLongestSubstring(" "));

// var merge = function(intervals) {
//   const sortedArray = intervals.sort((a,b)=> a[0]- b[0]) ;
//     let mergedArray = [sortedArray[0]];

//     for(let i=1; i<intervals.length; i++){
//         let curr = intervals[i];
//         let prev = mergedArray[mergedArray.length-1];
//         if(curr[0]<= prev[1]){
//             mergedArray[mergedArray.length-1][1]= Math.max(prev[1], curr[1]);
//         }else{
//             mergedArray.push(curr);
//         }

//     }
// return mergedArray;
// };

// console.log(merge([[1,4],[0,2],[3,5]]))

// const intervalMerge = (arr)=>{
//     const sortedArray = arr.sort((a,b)=> a[0]- b[0]) ;
//     console.log(sortedArray);
//     let final = [];

//     let swapped = true;
//    while(swapped){
//         console.log(sortedArray)
//         swapped = false;
//         console.log(swapped)
//          for(let i = 0; i<=sortedArray.length - 1 ; i++){
// console.log(swapped)
//         if(i === sortedArray.length-1){
//             final.push(sortedArray[i]);
//             continue;
//         }
//          if(sortedArray[i][1] >= sortedArray[i+1][1]){
//             final.push([sortedArray[i][0], sortedArray[i][1]])
//             i=i+1
//             swapped = true
//         }
//         if(sortedArray[i][1] >= sortedArray[i+1][0]){
//             final.push([sortedArray[i][0], sortedArray[i+1][1]])
//             i=i+1
//             swapped = true
//         }
//         else{
//             final.push(sortedArray[i]);
//         }
//     }
//     }

//     console.log(final)
//     return final
// }

// console.log(intervalMerge([[1,3],[2,6],[8,10],[15,18]]))

// const arraySort = (arr)=>{
//     // console.log(arr.length)
//     if(arr.length <= 1 ) return arr;

//     let middle = Math.floor((arr.length)/2);

//     let left = arr.slice(0, middle);
//     let right = arr.slice(middle);

//     return merge(arraySort(left),arraySort(right))

// }

// const intervalMerge = (arr)=>{
//     const sortedArray = arraySort(arr) ;
//     console.log(sortedArray);
//     let final = [];
//     for(let i = 0; i<sortedArray.length - 1 ; i++){
//         if(sortedArray[i][1] >= sortedArray[i+1][0]){
//             final.push([sortedArray[i][0], sortedArray[i+1][1]])
//             i=i+2
//         }
//         else{
//             final.push(sortedArray[i]);
//         }
//     }

//     console.log(final)
//     return final
// }

// const merge = (left, right) => {
//   let sorted = [];
//   let i = 0, j = 0;

//   while (i < left.length && j < right.length) {
//     if (left[i][0] < right[j][0]) {
//       sorted.push(left[i]);
//       i++;
//     } else {
//       sorted.push(right[j]);
//       j++;
//     }
//   }

//   return [...sorted, ...left.slice(i), ...right.slice(j)];
// };

// console.log(intervalMerge([[1,3],[2,6],[8,10],[15,18]]))
// console.log(arraySort([5,1,1,2,0,0]))

// var sortArray = function(nums) {
//    let right;
// let left ;
//  let middle = Math.floor((0+nums.length-1)/2)

//  left = nums.slice(0,middle);
//  right = nums.slice(middle);
//  let out;
//  if(left.length === 1 && right.length === 1){
//     if(left[0]< right[0]){
// out.push(left.shift())
//     }else{
//         out.push(right[0].shift())
//     }
//     return out
//  }

//  return sortArray()

// }

// console.log(sortArray([5,1,1,2,0,0]))

// var searchInsert = function(nums, target) {
// let right = nums.length-1
// let left = 0;

// while(left <=right ){
//     let middle = Math.floor((left+right)/2)
//     if(nums[middle] === target){
//         return middle
//     }
//     if(target < nums[middle]){
//         right = middle-1;
//     }
//     else{
//         left = middle+1;
//     }

// }

// return left

// };

// console.log(searchInsert( [3,5,7,9,10], 8))

// var fib = function(n) {
//         if(n === 0) return 0;
//         if(n===1) {return 1;}

//         return fib(n-1)+fib(n-2)
// };

// console.log(fib(8));

// var maxVowels = function(s, k) {
// let vowelSet = new Set(["a", "e", "i", "o", "u"]);
// let max = 0;

// let out = 0;
// for(let i =0; i < k ;i++){
// if(vowelSet.has(s[i])){
//     max++
// }
// }

// out = max;

// for(let i = k ; i < s.length ;i++){
//     if(vowelSet.has(s[i])){
//         max++
//     }
//     if(vowelSet.has(s[i-k]) ){
//         max--
//     }

//     if(max>out){
//         out = max
//     }

// }
// return out;

// }

// console.log(maxVowels("leetcode", 3))

// const climbing = (n)=>{
//   if(n == 1) return 1
//   if(n===2) return 2

//   return climbing(n-1) + climbing(n-2)
// }

// console.log(climbing(5))

// const functionSort = (arr) => {
//  if (arr.length <= 1) return arr;
//   let pivot = arr[arr.length-1]

//   let left = [];
//   let right = [];
//   for (let i = 0; i <= arr.length - 2; i++) {
//     if (arr[i] < pivot) {
//       left.push(arr[i]);
//     } else {
//       right.push(arr[i]);
//     }
//   }

//     return [...functionSort(left), pivot,...functionSort(right)]
// };

// console.log(functionSort([-6, 8, 20, -2, 4]));

// const insertSort = (arr) => {
//   for (let i = 1; i < arr.length; i++) {
//     let nit = arr[i];//-2
//     let se = i - 1;//20
//     do {
//       if (arr[se] > nit) {
//         arr[se+1] = arr[se];
//       }else{
//  arr[se + 1] = nit;
//  break;
//       }
//       se--;
//     } while (se >= 0);

//   }
//   return arr;
// };

// console.log(insertSort([-6, 8, 20, -2, 4]));
// [-6, 8, 20, 20, 4]

// const bubbleSort = (arr)=>{
// let swapped;

// do{
// for(i=0; i<arr.length-1;i++){
//   swapped = false;
//   if(arr[i]> arr[i+1]){
//     const temp = arr[i]
//     arr[i] = arr[i+1]
//     arr[i+1] = temp;
//     swapped = true
//   }
// }
// }while(swapped)

// return arr;
// }

// console.log(bubbleSort([-6,8,20,-2,4]))

// var guessNumber = function(n) {
//    let leftValue = 0;
//    let rightValue = n;
//    let middle;
//    while(leftValue <= rightValue){
//     middle = Math.floor((leftValue+rightValue)/2)
//     const g = guess(middle);
//     if(g === 0){
//       return middle;
//     }
//     if(g ===-1){
// rightValue = middle -1;
//     }
// if(g === 1){
//       leftValue = middle+1;
//     }
//    }
// };

// console.log(10);
// console.log()

// var maxVowels = function (s, k) {
//   let max = 0;
//   let vowelSet = new Set(["a", "e", "i", "o", "u"]);
//   let arr = [];
//   let lastmax = 0
//   console.log(vowelSet);
//   for (let i = 0; i < s.length; i++) {
//     arr.push(s[i]);

//     if (arr.length > 0 && arr.length < k) {
//       if (vowelSet.has(s[i])) {
//         // max++;
//         lastmax++
//       }
//     }

//     if (arr.length > 0 && arr.length >= k) {
//       if (vowelSet.has(s[i])) {
//         lastmax = lastmax + 1;
//       }
//       let count = lastmax;
//       if(vowelSet.has(arr[0])){
//           count--;
//         }
//         arr.shift();

//       count > max ? max=count: null;
//     }

//   }
// };

// console.log(maxVowels("abciiidef", 3));

// var findMaxAverage = function(nums, k) {
//   let total = 0;
//   let avg = 0;
//   let arr =[];

//   for(let i=0; i<=nums.length ;i++){
//     arr.push(nums[i]);

//     if(arr.length > 0 && arr.length >= k){

//       let temptotal = (total - arr[0]);
//     temptotal += nums[i];
//     total > temptotal ? null : total=temptotal
//       arr.shift();
//     }

//     if(arr.length > 0 && arr.length <=k){
//       total = total+ nums[i]
//     }

//       }

//       return total/k
// };

// console.log(findMaxAverage([1, 12, -5, -6, 50, 3], 4));

// var calPoints = function(operations) {
//   console.log(operations)
//     let arr = [];
//     for(let i = 0;i<operations.length ;i++){
// switch(operations[i]){
//         case '+':
//          arr.push(arr[(arr.length-1 || 0 )]+ arr[(arr.length-2 || 0)])
//         case 'D' :
//         arr.push((arr[arr.length-1] || 0)* 2 )
//         case 'C':
//           arr.pop();
//         default:
//           arr.push(operations[i])
//     }
//     }
//     return arr;
// };

// console.log(calPoints(["5","2","C","D","+"]));

// var lengthOfLongestSubstring = function(s) {
//   let max = 0;
//   let arr = new Map();
//     for(let i=0;i< s.length;i++){
//       if(arr.get(s[i])){
//         arr.clear();
//         continue;
//       }else{
//         arr.set(s[i],s[i]);
//         max > arr.size ? null: max = arr.size
//       }
//       for(let j=i+1; j<s.length;j++){
//           if(arr.get(s[j])){
//             arr.clear();
//             // max > arr.size ? null: max = arr.size
//             break;
//           }else{
//             arr.set(s[j],s[j]);
//             max > arr.size ? null: max = arr.size
//           }
//         }

//     }
//     console.log(max);
//     console.log(arr);
//     return max;
// };
// let callF = lengthOfLongestSubstring("bbbbb")

// console.log(callF);

// const p1 = new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, 5000);
//   });

//   const p2 = new Promise((resolve) => {
//     setTimeout(() => {
//       resolve();
//     }, 10000);
//   });

//   const delay = (ms, message)  => {
//     return new Promise((resolve) => {
//       setTimeout(() => {
//         console.log(message);
//         resolve();
//       }, ms);
//     });
//   };

//   async function handleAwait (){
//     console.log('starting')
//     // const v1 = await delay(5000, "Executed after 5 second")
//     // const v1 = await p1
//     // const pp = await delay(10000, '10')
//     console.log("completed v1 ")

//     // const v2 = await delay(3000, "Executed after 3 second")
//     // const v2 = await p2
//     const ppp = await delay(5000, '10')
//     console.log("completed v2")
//   }

//   handleAwait()

// let a = () =>{

// }

// var b = () =>{

// }

// Notification.requestPermission().then((permission) => {
//     if (permission === "granted") {
//         new Notification("Hello! This is a test notification.");
//     } else {
//         console.log("Notification permission denied");
//     }
// });

// navigator.mediaDevices.getUserMedia({ video: true, audio: true })
//     .then((stream) => {
//         console.log("Camera & Microphone Access Granted", stream);
//     })
//     .catch((error) => {
//         console.error("Permission Denied", error);
//     });

// let videoStream;

// function startCamera() {
//     navigator.mediaDevices.getUserMedia({ video: true })
//         .then((stream) => {
//             videoStream = stream;
//             document.getElementById("video").srcObject = stream;
//         })
//         .catch((error) => {
//             console.error("Camera access denied:", error);
//         });
// }

// function stopCamera() {
//     if (videoStream) {
//         videoStream.getTracks().forEach(track => track.stop());
//         document.getElementById("video").srcObject = null;
//     }
// }
