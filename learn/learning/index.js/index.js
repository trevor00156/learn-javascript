// // setTimeout(() => {

// //   console.log('hello world');

// // }, 2000);

// let promise1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     console.log("hello this is promise concept ");
//     reject("the error shows reject concept in promises concept in javascript");
//   }, 3000);
// });

// promise1.then((value) => {
//     console.log("promise resolved with", value);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

// function learnpromises() {
//  let p1= new Promise((resolve, reject) => {
//     setTimeout(() => {

//       resolve('hello rohan')
//     }, 2000);
//   });

//   p1.then((value)=>{

//     console.log(value);

//   })

// }

// learnpromises();

// function isloggedin() {
//   let button = document.querySelector(".button");
//   button.addEventListener("click", () => {
//     let p1 = new Promise((resolve, reject) => {
//       let isLoggedin = false;
//       if (isLoggedin == true) {
//         resolve("Welcome back");
//       } else {
//         reject("please login");
//       }
//     });

//     p1.then((value) => {
//       console.log(value);
//     }).catch((error) => {
//       console.log(error);
//     });
//   });
// }

// isloggedin();

// function orderfood() {
//   let processing = () => {
//     console.log("hello world");
//   };
//   let button = document.querySelector(".button");
//   button.addEventListener("click", processing());
// }

// orderfood();

let button = document.querySelector(".button");
button.addEventListener("click", orderfood);

function orderfood() {
  let p1 = new Promise((resolve, reject) => {
    resolve("order is placed");
  });

  p1.then((value) => {
    console.log(value);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve("food is preparing");
      }, 2000);
    });
  }).then((value) => {
    console.log(value);

    let isavailable = true;

    setTimeout(() => {
      let p3 = new Promise((resolve, reject) => {
        if (isavailable == true) {
          resolve("Delievered");
        } else {
          reject("Out of stock");
        }
      });

      p3.then((value) => {
        console.log(value);
      }).catch((error) => {
        console.log(error);
      });
    }, 5000);
  });
}
