// Q1

// var firstName = prompt("Enter Your First Name");
// var lastName = prompt("Enter Your Last Name");
// var fullName = (firstName+lastName)
// console.log(fullName)

// Q2

// var favMobile = prompt("Enter your favorite mobile phone model");
// var length = favMobile.length
// document.write("My Favorite phone is: "+favMobile+"\n Length of string: "+length);

// Q3

// var word = "Pakistani";
// var Ind = word.indexOf("n")
// document.write("String: "+word+"<br/>"+"Index of 'n': "+Ind)

// Q4

// var word = "Hello World";
// var Ind = word.lastIndexOf("l")
// document.write("String: "+word+"<br/>"+"Last Index of 'l': "+Ind)

// Q5

// var word = "Pakistani";
// var Ind = word.charAt(3)
// document.write("String: "+word+"<br/>"+"Index of '3': "+Ind)

// Q6

// var firstName = prompt("Enter Your First Name");
// var lastName = prompt("Enter Your Last Name");
// var fullName = firstName.concat("",lastName)
// console.log(fullName)

// Q7

// var city = "Hyderabad";
// var rep = city.replace("Hyder","Islam")
// document.write(rep)

// Q8

// var message = "Ali and Sami are best friends. They play cricket and football together.";
// var rep = message.replaceAll("and","&")
// document.write(rep)

// Q9

// var str = "472";

// document.write("Value: " + str + "<br>");
// document.write("Type: " + typeof str + "<br>");
// var num = Number(str);
// document.write("Value: " + num + "<br>");
// document.write("Type: " + typeof num);

// Q10

// var input = "peanuts";
// var uper = input.toUpperCase()
// document.write(uper)

// Q11
// var input = "javascript";

// var rep = input.charAt(0).toUpperCase()+input.slice(1) ;

// document.write("User input: " + input + "<br>");
// document.write("Title case: " + rep);

// Q12

//  var num = 35.36;
//  var result = num.toString().replace(".", "");
//  document.write("Number :"+num + "<br/>"+typeof(result)+":"+result)

// Q13
// var input = prompt("Enter a Username please!")
// var checkSpe = false;
// for(var i=0;i<input.length;i++){
//     var AsciiCheck = input.charCodeAt(i)
//     if(AsciiCheck >= 33 && AsciiCheck <=47 || AsciiCheck >=58 && AsciiCheck <=64){
//         checkSpe = true
//     }
// }
// console.log(AsciiCheck)
// if(checkSpe==true){
//     alert("Please enter a valid username")
// }
// else{
//     alert("Your have enter correct username")
// }
// Q14
// var arr = ["cake","apple pie","cookie","chips","patties"]
// var input = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?").toLowerCase()
// var check = arr.indexOf(input)
// if (check !== -1) {
//     alert(input + " is available at index " + check + " in our bakery");
// } else {
//     alert("We are sorry. " + input + " is not available in our bakery");
// }
// console.log(check)

// var str = "University of Karachi";
// for(var i=0;i<str.length;i++){
//     document.write(str.charAt(i)+"</br>")
// }

// Q15

// var password =  prompt("Enter A Password")
// var checkAlp = false;
// var checkNum = false;

// if(password.length < 6){
//       alert("Password must be at least 6 characters long");
// }
// else{
//     var firstLte = password.charCodeAt(0)
//     if(firstLte >= 48 && firstLte <= 57){
//         alert("Password cannot begin with a number");
//     }
//     for(var i=0; i <password.length;i++){
//         var checkAscii = password.charCodeAt(i)
//         if(checkAscii >= 65 && checkAscii <= 90 || checkAscii >= 97 && checkAscii <= 122){
//             checkAlp = true
//         }
//         else if(checkAscii >= 48 && checkAscii <= 57){
//             checkNum = true;
//         }
//     }
//     if(checkAlp == false){
//         alert("Plase Enter Alphabets")
//     }
//     else if(checkNum == false){
//         alert("Please Enter Number")
//     }
//     else if(checkAlp == true && checkNum == true){
//         document.write("Correct Password")
//     }
// }

// Q16
// var input = prompt("Enter a word:");
// var lastChar = input.charAt(input.length - 1);
// alert("Last character: " + lastChar);

// Q17

// var str = "The quick brown fox jumps over the lazy dog";
// str = str.toLowerCase();
// var index = str.indexOf("the");
// document.write("Text: " + str + "<br>");
// document.write("There are " + count + " occurrence(s) of the word 'the'");