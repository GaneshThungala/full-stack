
// import React,{useState} from 'react';
// import './index.css';
// const  Count=() =>{
//     let [count,setCounter]= useState(0);
//     useEffect(()=> {
//         console.log("React");
        
//     }, []);
//     const incrementEvent=() => {
//         setCounter(count+ 1);
        
        
//     }
    
//   return (
//     <div>
//         <button onClick={incrementEvent}>+</button>
//         <div id="result">{count}</div>
    
   
//     </div>
//   );
// }

// export default Count;

import React,{useEffect, useState} from 'react';

const Count = () =>{
    const [count,setCount] =  useState(0);
    const [Number,setNumber] = useState(0);
    useEffect(()=>{
        console.log("React");    
    },[Number]);
    const Inc = () => setCount(count+1);
    const Dec = ()=> setNumber(Number-1)
    return(
        <React.Fragment>
            
            <button onClick={Inc}>+</button>
            <div id="res">{count}</div>
            <button onClick={Dec}>-</button>
            <div id="res">{Number}</div>

            
        </React.Fragment>
    )

}
export default Count