// function iphone(){
//     console.log("This is an iPhone");
// }
// iphone();

// var a =10;
// var b =20;
// function add(){
//     console.log(a+b);
// }
// add();

// var favouriteactor = "Chris Hemsworth";
// var favouriteplayer = "Virat Kohli";
// var favouritemovie = "Inception";

// function favourites(){
//     console.log("My favourite actor is " + favouriteactor);
//     console.log("My favourite player is " + favouriteplayer);
//     console.log("My favourite movie is " + favouritemovie);
// }
// favourites();


// function area(x, y){
//     console.log("Area of rectangle is " + (x*y));
// }
// area(5, 10);

//return statement
// function add(a,b){
//     return a+b;
// }
// var sum = add(15, 25);
// console.log("Sum is " + sum);

//if else
// var homeworkdone = false;
// if(homeworkdone){
//     console.log("You can play now");
// }
// else{
//     console.log("Finish your homework first");
// }

// var cookiesleft=true;
// if(cookiesleft){
//     console.log("Eat the cookies");
// }
// else{
//     console.log("No cookies left");
// }

// var season = "spring";
// if(season === "spring"){
//     console.log("It's spring time");
// }
// if(season === "summer"){
//     console.log("It's summer time");
// }
// if(season === "autumn"){
//     console.log("It's autumn time");
// }
// if(season === "winter"){
//     console.log("It's winter time");
// }

// var score=50;
// if (score<50){
//     console.log("you need to improve");
// }
// if(score>=50 && score<75){//and na renduthula edha onnu false na false
//     console.log("Good job");// || or la edha onnu true vaa irundhlae true
// }
// if (score>70){
//     console.log("Excellent work");
// }

// function checkEvenOdd(number){
// if(number%2==0){
//     console.log("The number is even");
// }   
// else{
//     console.log("The number is odd");
// }
// }

// checkEvenOdd(7);
// checkEvenOdd(12);


// var vowels = ['a', 'e', 'i', 'o', 'u'];

// function checkVowel(character) {
//     // Step 1: Validate the input
//     if (typeof character !== 'string' || character.length !== 1) {
//         console.log("Please enter a single character.");
//         return;
//     }

//     // Step 2: Convert the character to lowercase for case-insensitive comparison
//     var lowerChar = character.toLowerCase();

//     // Step 3: Check if it's a vowel
//     if (vowels.includes(lowerChar)) {
//         console.log(character + " is a vowel");
//     } else {
//         console.log(character + " is a consonant");
//     }
// }

// // Step 4: Call the function with an example
// checkVowel("hi")

// for(count=1;count<=10;count++){
//     if(count%2==0){
//         console.log(count)
//     }
// }

for(count=1;count<=10;count++){
    console.log(count + "*2=" +count*2)
}


//count the number of vowels in a string
// function check(){
//     let str = "hello world";
//     let count = 0;
//     let vowels = "aeiou";
//     for(let i = 0; i < str.length; i++){
//         if(vowels.includes(str[i].toLowerCase())){
//             count++;
//         }
//     }
//     console.log(count);
// }
// check();



// to reverse the string
// function reverse(){
//     let str="rohan"
//     let newstr=""
//     for(let i=str.length-1;i>=0;i--){
//        newstr += str[i]
//     }
//     console.log(newstr)
// }
// reverse()


//find the largest number in an array
// function largest(){
//     let arr = [35, 56, 23, 89, 15, 64];
//     let arr1= arr[0];
//     for(let i=1;i<arr.length;i++){
//         if(arr[i]>arr1){
//             arr1 = arr[i]

//         }
//     }
//     console.log(arr1)
// }
// largest();


//check the word is palindrome
// function checkpalindrome(word){
//     let word1=""
//     for(let i=word.length-1;i>=0;i--){
//         word1 += word[i]
//     }
//     return word === word1;
// }
// console.log(checkpalindrome("madam"))


//Find the GCD (greatest common divisor) of two numbers.
// function GCD(a,b){
//     while(b!=0){
//         let temp=b;
//         b= a%b;
//         a= temp
//     }
//     return a;
// }
// console.log(GCD(20, 28));


