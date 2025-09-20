import { useState } from "react";
import User4 from "./User4";
function CompLoop(){
    const userData=[
        {
            name:'anil',
            age:89,
            email:"anil@asd",
            id:1
        }
        ,
        {
           name:'peter',
            age:82,
            email:"peter@asd",
            id:2
        },
        {
           name:'per',
            age:12,
            email:"per@asd",
            id:3
        },
    ];
return <div>
{
    userData.map((user)=>{return(
    <div key={user.id}>
        <User4 user={user}/>
    </div>
)
    })
}
    </div>

}
export default CompLoop;