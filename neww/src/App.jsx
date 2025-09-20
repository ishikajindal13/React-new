import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header,{Profile,UserKey} from './Header'
import ToDo from './ToDo'


function App(){
  const [counter,setCounter]=useState(0)
  const username="Anil Sidhu";
  const userObj={
    name:"annnil",
    email:"ishika0@gmail.com",
    age:29,

  }
  const userArray=["sam","peter","goose"];
  const path="https://www.dreamstime.com/old-book-flying-letters-magic-light-background-bookshelf-library-ancient-books-as-symbol-knowledge-history-image218640948";
  let x=10;
  let y=20;
  function fruit(){
    return "Aplle and Mango"
  }
  function summ(a,b){
    return a-b;
  }
  function func(){
    alert("herllo here are your fruits")
  }
  const func2=()=>{
    alert("thisis 2nd function")
  }
  const func3params=(name)=>{
    alert(name)
  }
  function operation(a,b,op){
    let result=0;
    if(op=='+')
      return a+b;
    else if(op=='-')
      return a-b;
    else
    return a*b
  }
    return (
    <div> 
    <h1>Hello {username}</h1>
    <h1> VCounter val{counter}</h1>
    <Fruit />
     <Header />
     <Profile />
     {/* this below link is used for jsx with curly brackets */}
     <h1>hii {UserKey?UserKey:":user not found"} {x+y}  {fruit()} {summ(10,2)} {operation(20,10,'+')}  {userObj.email} {userArray[0]}  </h1>
     <input type="text" value={username}/>
     <img src="{path}"/>
     <button onClick={()=>setCounter(counter+1)}>Incrraese val of counter</button>
     <button onClick={()=>alert("hnji bolo")}>click </button>
     <button onClick={func}>fruits do you wnta ??</button>
     <button onClick={func2}>hrer is 2nd function</button>
     <button onClick={()=>func3params("appleeeee")}>type a fruit</button> 
     {/* why not      <button onClick={func3params("appleeeee")}>type a fruit</button>  */}
     {/* because it will giove pop up just by open/refersehing page 
     her we need not to call rather declarae */}


     <br/><br/>  <ToDo />
</div>
  )
}

function Fruit(){
  return <div>
      <h1>Apple {sum()} kg</h1>
      <Colors />
    </div>
  
}
function Colors(){
  return <div>
    <h1>red color</h1>
  </div>
}

// nomal function - not a component
function sum(){
  return 10+10;
}
export default App
