// default name is user
function Wrapper({children,color="green"}){
    return(
        <div style={{color:color,border:"5px solid blue", width:"300px",margin:"10px"}}>
           {children}
           {/* children ka matalab jo bhi iske andar pass kiya h voh sab aa jaaye */}
        </div>
    )
}

export default Wrapper; 