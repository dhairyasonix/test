// const name1 = {
//     firstName:"Dhairya",
//     lastName:"Soni",
    
// }

// let printName = function(){
//         console.log(this.firstName+" "+ this.lastName );
        
//     }
// printName.call(name1)
// name2= {
//      firstName:"Piyush",
//     lastName:"Soni",
// }


// printName.call(name2)

const data ={firstName:"Dhairya",address:{city:"bilaspur"}}

const newData = structuredClone(data)

newData.firstName ="piyush";
newData.address.city="raipur"

console.log(data);
