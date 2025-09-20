import { useState } from "react";

function Checkboxes(){
    const [skills,setSkills]=useState([]);
    const handleSkills=(event)=>{
         console.log(event.target.value,event.target.checked);
         if(event.target.checked){
            // setSkills(event.target.value) this just gives the value that is clicked single value at a time
            setSkills([...skills,event.target.value]) // using spread operatior we can write every data of checkbox clciked n no of times then n vaar display
         }
         else{  // if it is unselected toh voh display se bhi rtemove ho jayye -> user filter function 
            setSkills([...skills.filter((item)=>item!=event.target.value)])
         }
    }
    return(
        <div>
            {/* htmlFor will cobine input to label and hence if i clcik on php rather than checkbox -> checkbox will be selected */}
            <h3>Select your skills</h3>
             <input onChange={handleSkills} type="checkbox" value="php" id="php"/>
             <label htmlFor="php">PHP</label><br/>
       <input onChange={handleSkills} type="checkbox" value="java" id="java"/>
       <label htmlFor="java">JAVA</label><br/>
       <input onChange={handleSkills} type="checkbox" value="cpp" id="cpp" />
       <label htmlFor="cpp">CPP</label>
        <br/>
        <h2>{skills.toString()}</h2>
        </div>
    )
}

export default Checkboxes;