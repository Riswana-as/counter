import React,{ useState } from "react"
import "./App.css";

const Home =()=>{
    let [count, setCount] = useState(0)

let funInc =()=>{
    
    if(count <= 10 ){
        setCount (count+1)
    }
    
}

let funDec =()=>{
    if (count>=0){
        setCount(count-1)
    }
}

    return(
        <div>
        <div className="counter-wrapper">
      <div className="counter-box">
              {count >= 5 ? <p>greater than 5</p>: <p > less than 5</p>} 
     {/* {count>=10 && <p>ended </p>} */}
        <button className="btn" onClick={funDec}>−</button>
        <div className="count-display">{count}</div>
        <button className="btn" onClick={funInc}>+</button>
     
      </div>
    </div>
     </div>
     


      
    )
}
export default Home

  
