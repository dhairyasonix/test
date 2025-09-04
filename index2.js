// DEBOUNCING JS (CLASS btn)
// let count = 0;
// const getData = () => {
//   console.log("api called", count++);
// };
// const debounce = (fn, d) => {
//   let timer;
//   return function (...arg) {
//     if (timer) {
//       clearTimeout(timer);
//     }
//     timer = setTimeout(() => {
//       fn(...arg);
//     }, d);
//   };
// };
// const data = debounce(getData,1000)
// const button = document.querySelector(".btn")
// button.addEventListener("click",data)
// THROTTLE 
const loggerFunc = () => {
  console.count("Throttled Function");
}

const throttle = (fn, limit) => {
  let flag = true;
  return function(){
    let context = this;
    let args = arguments;
    if(flag){
      fn.apply(context, args);
      flag = false;
      setTimeout(() => {
        flag=true;
      }, limit);
    }
  }
}

const betterLoggerFunction = throttle(loggerFunc, 1000);

window.addEventListener("resize",betterLoggerFunction);

const normalFunc = () => {
  console.count("Normal Function");
}

window.addEventListener("resize",normalFunc);

// const throtle = (fn, limit) => {
//   let flag = true;
//   return function () {
//     if (flag) {
//       let context = this;
//       let arg = arguments;
//       fn.apply(context, arg);
//       flag = false;
//       setTimeout(() => {
//         flag = true;
//       }, limit);
//     }
//   };
// };

// const mydebounce = (fn, d) => {
//   let timer;
//   return function (...arg) {
//     if (timer) {
//       clearTimeout(timer);
//     }
//     timer = setTimeout(() => {
//       fn(...arg);
//     }, d);
//   };
// };

// const apis = new Promise((resolve, reject) => {
//   const data = "user data";
//   let status = 400;
//   if (status === 200) {
//     resolve(data);
//   } else {
//     reject("something went wrong");
//   }
// });

// const callBack =(cb,delay,retry)=>{
// return new Promise((resolve, reject) => {
//   function()

// })

// }

// async function retryAsync(cb, delay, retries) {
//   let lastError;

//   for (let attempt = 0; attempt <= retries; attempt++) {
//     try {
//       // 👇 Call the callback
//       return await cb();
//       // ✅ If it resolves successfully, the function RETURNS immediately
//       // ✅ No retries will run because the function is done!
//     } catch (err) {
//       lastError = err;

//       if (attempt < retries) {
//         console.log(`Retrying in ${delay}ms... (Attempt ${attempt + 1} of ${retries})`);
//         await new Promise(res => setTimeout(res, delay));
//       }
//     }
//   }

// 👇 If all attempts fail, throw the last error
//   throw lastError;
// }
// const apiCall=()=>apis

// retryAsync(apiCall,300,3).then(res=>console.log(res)).catch((error)=>console.log(error))

// const div= document.querySelector(".container")

//  div.addEventListener("keypress",(e)=>{
//   console.log(e)

//   if (e.key === "Tab") {

//     //focus input here
//   }
//   if (e.key === "Tab" || .key === "Shift") {

//     //activate code
//   }

// })





// REACT MEMO
// const Component1 = ({name}) => {
//   console.log("memo^z")
//   return (
//     <h3>hi {name}</h3>
//   )
// }

// const Memoiz = React.memo(Component1)

// const index2 = () => {
//   const [count,setCount] = useState(0)
//   return (
  
//     <div>
//       <Memoiz name="Dhairya"/>
//       <button onClick={setCount(prev=>prev+1)}>clicked {count} times</button>
//     </div>
//   )
// }



// export default index2

const inputRef = useRef(null)

