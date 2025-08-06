// import React from 'react'
// import { useState,useEffect } from 'react';

// const  Counter=() =>{
//     let [count,setCounter]= useState(0);
//     const incrementEvent=() => {
//         setCounter(count+ 1);
//         console.log(count);
        
//     }
//     const decrementEvent=() => {
//         setCounter((prevState)=> 
//         prevState-1);
//     }
//   return (
//       <React.Fragment>
//         <button onClick={incrementEvent}>+</button>
//         <div id="res">{count}</div>
    
//         <button onClick={decrementEvent}>-</button>
//       </React.Fragment>
//   );
// }

// export const  Count=() =>{
//     let [count,setCount]= useState(0);
//     let[Number,setNumber]=useState(0);
//     useEffect(()=> {
//         console.log("React");
        
//     }, [Number]);
//     const incrementEvent=() => {
//         setNumber(Count+ 1);
        
        
//     }
    
//   return (
//     <div>
//         <button onClick={incrementEvent}>+</button>
//         <div id="res">{count}</div>
    
   
//     </div>
//   );
// }


// export default Counter

import React,{useState} from 'react';

const Counter = () =>{
    const [count,setCount] =  useState(0);
    // let incrementEvent = () => {
    //     count++;
    //     console.log(count);
    // }
    const Inc = () => setCount(count+1);
    const Dec = () => {
        setCount((prevState)=>prevState-1);
    }
    return(
        <React.Fragment>
            
            <button onClick={Inc}>+</button>
            <div id="res">{count}</div>
            <button onClick={Dec}>-</button>
        </React.Fragment>
    )

}
export default Counter