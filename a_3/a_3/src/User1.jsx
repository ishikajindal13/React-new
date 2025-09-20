// function User1(props){
//     console.log(props);
function User1({name,age,email,user,clgs,nn}){
    console.log(name+" "+age);
return(
    <div>
        <h1>name ={name} , age={age} , email={email}</h1>
        <h1> object -- Name:{user.nam}   Age:{user.age} </h1>
        <h1> name :{clgs[0]}  {clgs[1]}</h1><hr/>
               <h1>name odf sy: {nn}</h1>

    </div>
)
}

export default User1;