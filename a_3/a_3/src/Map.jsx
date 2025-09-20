function Map(){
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
    return(
        <div>
            <h1>Dummy data</h1>
           <table border="1">
            <thead>
                <tr>
                    <td>id</td>
                    <td>Name</td>
                    <td>EMail</td>
                    <td>AGwe</td>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>1</td>
                    <td>anil</td>
                    <td>idks@dfg</td>
                    <td>45</td>
                </tr>
            </tbody>
           </table>
           <h1>actual using loops </h1>
           <table border="1">
                <thead>
                    <tr>
                        <td>Id</td>
                        <td>Name</td>
                        <td>email</td>
                        <td>age</td>
                    </tr>
                </thead> 
                <tbody>
                    {
                        userData.map((u)=>{
                            return(
                                // for identify uniquely 
                     <tr key={u.id}> 
                        <td>{u.id}</td>
                        <td>{u.name}</td>
                        <td>{u.email}</td>
                        <td>{u.age}</td>
                    </tr>)
                        })
                    }
                </tbody>
           </table>
        </div>
    )
}
export default Map;