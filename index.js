const cart = ["wertyh", "werty"];

const createOrder = (cart) => {
  return new Promise((resolve, reject) => {
    if (!validate(cart)) {
      reject(new Error("cart not valid"));
    } else {
      // some db opration
      const orderId = "2345";
      resolve(orderId);
    }
  });
};
function proceeedToPAy(orderId) {
  return new Promise((resolve, reject) => {
    //verify oderid
    //some db call
    const payment = "sdfgh";
    if (!payment || !orderId) {
      reject(new Error("cannot proceed to pay"));
    }
    resolve(payment);
  });
}

createOrder(cart)
  .then((orderId) => proceeedToPAy(orderId))
  .catch((error) => console.log(error.message));

function validate(cart) {
  return cart.length > 1;
}

const p1 = new Promise((resolve, reject) => {
// //db opration

  setTimeout(() => {
    const isValid = true;
    resolve("prommise resolved");
  }, 10000);
});
const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("prommise resolved 2");
  }, 5000);
});

const getdata = async () => {
  const data = await p1;
  console.log(data);
  const data2 = await p2;
  console.log(data2);
};
getdata();

p1.then((res)=>p2)
.then((res)=>console.log(res))

const getData =()=>{
let a= 10
console.log(b)
function abc(){
    let b= 100
    console.log(a)
}
abc()
}
getData()

// //call apply bind

let name1 = {
  firstName: "dhairya",
  lastName: "soni",
};

let printFullName = function (home, state) {
  console.log(this.firstName + " " + this.lastName + " " + home + " " + state);
};

name2 = {
  firstName: "akshay",
  lastName: "shani",
};

Function.prototype.mybind = function(...arg){
let obj = this
parm = arg.slice(1);
    return function(...arg2){

        obj.apply(arg[0],[...parm , ...arg2])
    }

}

let myname = printFullName.bind(name1,"bilaspur", "CG")
let myname2 = printFullName.mybind(name1,"bilaspur", "CG")
myname2()

====> call apply bind + bind polyphile

const name1 = {
  firstname: "dhairya",
  lastName: "Soni",
};

Function.prototype.myBind = function(...arg1) {
  let obj = this;
  let params = arg1.slice(1);
  return function (...arg2) {
    obj.apply(arg1[0], [...params, ...arg2]);
  };
};

function FullName(city, country) {
  console.log(
    this.firstname + " " + this.lastName + " " + city + " " + country
  );
}

const names = FullName.myBind(name1, "bilaspur", "India");

names();

console.log(window)
// const t1 = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("t1 sucess");
//     }, 1000);
//   });
// };
// const t2 = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("t2 sucess");
//     }, 1000);
//   });
// };
// const t3 = () => {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("t3 sucess");
//     }, 1000);
//   });
// };

// const p1 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("p1 reolved");
//   }, 6000);
// });
// const p2 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("p2 reolved");
//   }, 5000);
// });
// const p3 = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve("p3 reolved");
//   }, 4000);
// });

// Promise.myAll = (promise) => {
//   return new Promise((resolve, reject) => {
//     if (!Array.isArray(promise)) {
//       reject(new Error("my all is un defined"));
//       return;
//     }
//     const n = promise.length;
//     const result = [];
//     let completed = 0

//     if (n === 0) {
//       resolve(result);
//       return;
//     }

//     promise.forEach(async (p, i) => {
//       try {
//         const res = await p;
//         result[i] = res;
//         completed++
//         console.log(completed,i)
//         if (completed === n) {
//           resolve(result);
//         }
//       } catch (error) {
//         reject(error);
//         return;
//       }

//     });

//   });
// };

// Promise.myAll([t1(), t2(), t3(),p1,p2,p3]).then((res) => {
//   console.log(res);
// });

const div = document.querySelector(".c1");

div.addEventListener("click", (e) => {
  console.log(e);
});
