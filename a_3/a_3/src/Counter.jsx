import {useState} from "react";

const  Counter=()=>{
    const [count,setCount]=useState(0);
    const[rcounter,setRCounter]=useState(10);
return(
    <div>
        <h1>Counter {count}</h1>
        <h2>RCounter {rcounter} </h2>
        <button onClick={()=>setCount(count+1)}>Update</button>
        <button onClick={()=>setRCounter(rcounter-1)}>Update r </button>
    </div>
)
}
export default Counter;