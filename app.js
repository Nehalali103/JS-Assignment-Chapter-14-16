// CHAPTER 14
// Q NO 1
// var userName = prompt("Enter your Users Name")

// if ( userName != "" ) {
//     var askUsersNanme = prompt("Kya kaina ha")
//     if ( askUsersNanme.toLowerCase() == "paratha chai" || askUsersNanme.toLowerCase() == "chai" ) {
//        console.log("Bhai leaao")
//     }
//     else{
//         console.log("Nahi Khana")
//     }
// }

// else {
//     console.log("User is not avilable")
// }


// CHAPTER 15
// Q NO 1 

// var cleancites1 = 'Islamabad';
// var cleancites2 = "Lahore";
// var cleancites3 = 'Multan';
// var cleancites4 = "Karachi"
// var cleancites5 = "pushwar"

// var arr_1 = [cleancites1 , cleancites2 , cleancites3 , cleancites4 , cleancites5]

// console.log("Weclome to Favorite cites " + arr_1[3] )


// CHAPTER 16
// Q NO 1
var arr = ['saad','farhan','ahsan','rehan','arsalan']
 
arr.splice(1 , 2,'abc')

console.log(arr)


arr.push("sammad")
arr.unshift("daniyal")
arr.pop()
arr.shift()
console.log(arr)

var cheekindex = arr.indexOf('rehan')

console.log(cheekindex)


