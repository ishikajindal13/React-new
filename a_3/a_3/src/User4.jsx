export const User4=({user})=>{
    return(
        <div border="1px solid green">
         <h3>Name: <span style={{color:'green'}} >{user.name}</span></h3>
                  <h3>age: <span style={{color:'green'}} >{user.age}</span></h3>
         <h3>email: <span style={{color:'green'}} >{user.email}</span></h3>

        </div>
    )
}

export default User4;