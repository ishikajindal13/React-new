import {useState} from 'react';

function Radio(){
    const [gen,setGen]=useState('female');
    const[city,setCity]=useState("delhi")
    return(
        <div>
            <h4>Select Gender</h4>
          <input type="radio" onChange={(event)=>setGen(event.target.value)} checked={gen=='male'} value={"male"} name="gender" id="male"/>
          <label htmlFor="male">Male</label>
          <input type="radio" onChange={(event)=>setGen(event.target.value)} checked={gen=='female'} value={"female"} name="gender" id="female"/>
          <label htmlFor="female">Female</label>
          <h4>Selected gender : {gen}</h4>
          <br/>
          <h4>Select City:</h4>
          <select defaultValue={"delhi"} onChange={(event)=>setCity(event.target.value)}>
            <option value="noida" >Noida</option>
            <option value="gurugram">Gurugram</option>
            <option value="delhi">Delhi</option>
          </select>
          <h4>Selcted city:{city}</h4>
        </div>
    )
}
export default Radio;