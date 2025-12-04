console.log("🚀 Program Starts");

try {
  //   // Basic For Loops
  //   for (let i = 0; i <= 10; i++) {
  //     console.log(i);
  //   }

  //   // Count down from 10
  //   for (let i = 10; i > 0; i--) {
  //     console.log(i);
  //   }

  //   // Count all odds 1- 10
  //   for (let i = 1; i < 10; i += 2) {
  //     console.log(i);
  //   }

  //   // Count all evens 1- 10
  //   for (let i = 1; i <= 10; i++) {
  //     co
  // nsole.log(i);
  //   }
  //   // 6 - 60 multiples of 3
  //   for (let i = 6; i <= 60; i = i + 3) {
  //     console.log(i);
  //   }

  //   //   Create a pyramix of hashtags up to 8
  //   for (let i = 0; i < 7; i++) {
  //     let pyramid = "";
  //     pyramid = pyramid + "#";
  //     console.log(pyramid);
  //   }

  // All prime number from 1 - 20
  //   for (let i = 1; i < 20; i++) {
  //     if (i % 2 != 0 && i % 3 != 0 && i > 3) {
  //       console.log(`${i} is Prime`);
  //     } else if (i % 2 == 1) {
  //       console.log(`${i} is Odd`);
  //     } else {
  //       console.log(`${i} is even`);
  //     }
  //   }

  //   //   Looping over strings
  let str = "Hello, World!!!";
  //   //    all strings have access to the .length property
  //   console.log(str.length);
  //   for (let i = 0; i < str.length; i++) {
  //     // using square bracket notaion to extract values from string
  //     console.log(str[i]);
  //   }

  // For in Loop - the declared variable represents the index of object
  //     for (let i in str) {
  //       console.log(str[i]);
  //     }

  //   // For of loop - the declared variable represent the value at that index
  //   // DO NOT USE IF YOU NEED TO ACCESS THE INDEX
  //   for (let char of str) {
  //     console.log(char);
  //   }

  //   for (let i = 0; i < 20; i++) {
  //     if (i == 7 || i == 14) continue;

  //     console.log(i);
  //   }

  //   for (const i in str) {
  //     if (str[i] == "l") {
  //       continue;
  //     }

  //     console.log(str[i]);
  //   }

  //   for (const c of str) {
  //     if (c == "l") {
  //       continue;
  //     }

  //     console.log(c);
  //   }

  //   for (let i = 0; i < 10; ) {
  //     console.log(i);
  //     if (i == 9) continue;
  //     i++;
  //   }

  //   While Loop
  // let x = 30;

  // while (x > 0) {
  // 	x /= 2;
  // 	x--;

  // 	if (x % 1 != 0) {
  // 		break;
  // 	}

  // 	console.log(x);
  // }

  // Count down to 0 from a given number.
  let anyNum = 27;

  // Log integers in multiples of 3 as long as they are less than 35.
  let start = 3;
  // while(start < 35){
  //     console.log(start);

  //     start += 3;
  // }

  // Print integers in multiples of 5 as long as they are less than 100.
  let newStart = 0;
  // while (newStart < 100){
  //     console.log(newStart);

  //     newStart += 5;
  // }

  // Print integers between 0 and 20 with the following conditions:
  // All numbers divisible by 2 should be multiplied by 3 before they are output.
  // All other integers should not be output.

  // while(newStart <= 20){
  //     if(newStart % 2 == 0){
  //         console.log(newStart * 3)
  //     }

  //     newStart++
  // }

  // Print all prime numbers between 0 and 20.
  //   while (newStart <= 20) {
  //     if (newStart % 2 !== 0 && newStart % 3 !== 0) {
  //       console.log(`${newStart} is a Prime Number`);
  //     }

  //     newStart++;
  //   }

  do {
    console.log("The loop is running");
  } while (false);

  while (false) {
    console.log("The loop is running");
  }


//   /// Using a label statment i labeled the outer loop so when I used to break statement i could specify what loop i want to break out of.
//   outer: for(let i = 0 ; i < 10; i++){
//     for(let j = 0; j < 10; j++){
//         console.log(i, j)

//         if(i == 5 && j == 5) break outer;
//     }
//   }




let x = 1;
let y = 1;

myLoop: while (true) {
	console.log(`Outer loop ${x}.`);
	x++;

	while (true) {
		console.log(`Inner loop ${y}.`);
		y++;

		if (x == 5 && y % 5 == 0) {
			break myLoop;
		} else if (y % 5 == 0) {
			continue myLoop;
		}
	}
}



} catch (err) {
  console.error(err);
}
// Parenthesis on loops indicate how the loop is to be executed

console.log("🚀Program Ends 🚀");



let str = 'ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26'

if(char == '\n')