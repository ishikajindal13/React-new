import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import Counter from './Counter'
import User from './User'
import User1 from './User1'
import User2 from'./User2'
import Wrapper from './Wrapper'
import Checkboxes from './Checkboxes'
import Radio from './Radio'
import Map from './Map'
import CompLoop from './CompLoop'
import User4 from './User4'
function App() {

let username="Prop ji";

let userObject={
  nam:"Prop object",
  age:89,
  email:"asdf"
}


let collegeNames=['IIt Mumabai',"DU","CHADIGHA UNIVERSITY","MIT","NIT"]
const [fruit,setFruit]=useState("Apple");

// toogle ke liye true use hota
const [display,setDisplay]=useState(true);

const [count,setCount]=useState(0);
const handleFruit=()=>{
  setFruit("Banana");
}

const [nnstudent,setnn]=useState("samm");

const[val,setVal]=useState ("Anil event on chnage") 

const [name1,setName1]=useState('');
const [pwd,setPwd]=useState('');
const [email,setEmail]=useState('');
return (
    <div>
      <h1>state in raect</h1>
      <h1>{fruit}</h1>
      <button onClick={(handleFruit)}>click</button>
      <hr/>
      <Counter />
<hr/>
      <br/><br/><br/><br/>
       <h1> toogle  / hide abd show functions</h1>
       {/* {
        display?<h1>ani;</h1>:<h1>nousername</h1>
       } */}
       {
        display?<User />:<h1></h1>
       }
       <button onClick={()=>setDisplay(!display)}>Toogle </button>
<hr/>
       <h1> multiple condn in react {count}</h1>
       <button onClick={()=>setCount(count+1)}>button for mutiple id else</button>
       {
        count==0?<h1>cdn 1</h1>:count==1?<h1>cdn 2</h1>:<h1>cdn 3</h1>
       }
       <hr/>
       <br/><br/><br/>
       <h1> PROPS</h1>
       {/* here stating condition means that if this value is presbe then only move aage-- pasasing a variable as namw -- value as age --  string as email -- object in curly braces  -- array in curly braces -- paased a state  for checkinf condition (ususllu used when w e want a cond to be true in all cases*/}
       {nnstudent && <User1 name={username} age={78} email={"ishiiiii@ghjk"}  user={userObject} clgs={collegeNames}  nn={nnstudent}/>}
       <button onClick={()=>setnn("nnnn")}>update nn name</button>
       <hr/>
       <br/>
       <User2 name="Ishika"/>
       <User2 name="SHIPLA"/>
       <User2/>
       <br/>
       <Wrapper color="blue">
        <h1> hello everyoneeeeeee</h1>
        <h2 style={{color:'red'}}>welcome</h2>
       </Wrapper>
       <Wrapper>
        <h1> hello everyoneeeeeee</h1>
        <h2 style={{color:'red'}}>welcome</h2>
       </Wrapper>
       <hr/>
       <br/>
       <h1> event onchange</h1>
       <input type="text" value={val} onChange={(event)=>setVal(event.target.value)} placeholder='enterrrrrrrr'/>
       <h1>{val}</h1>
       <button onClick={()=>setVal("")}> Clear val</button>
       <hr/>
       <br/>
       <input type="text"/>

       <hr/>
       <h1>controlled componenet </h1>
       <form action="" method="get">
        <input type="text" value={name1} onChange={(event)=>setName1(event.target.value)} placeholder='Enter Name'/>
        <br/><br/>
        <input type="password" value={pwd} onChange={(event)=>setPwd(event.target.value)} placeholder="Enter passwoed"/>
        <br/><br/>
        <input type="text"  value={email} onChange={(event)=>setEmail(event.target.value)} placeholder='Enter Email'/>
        <br/><br/>
        <button>Loginnn</button>
       </form>
       {/* below button should be made outsode form b/e it is get method  it is used to claer the valiues writtem  in h4 tag*/}
        <button onClick={()=>{setEmail('');setName1('')}}>Clear</button>

       <br/>
       <h4> {name1} {pwd} {email} </h4>
       <hr/>
       <h1> Handle checkboxes</h1>
        <Checkboxes/>
        <hr/>
        <h1>handle radio an  d dropdown</h1>
        <Radio/><hr/>
        <h1> LOOPS</h1>
        <Map/>
        <hr/>
        <h1> looping by passing componenets</h1>
        <CompLoop/>
        </div>
  )
}

export default App
