import React, {useState,useEffect} from "react"
import ReactDOM from "react-dom/client";
const root = ReactDOM.createRoot(document.getElementById("root"));
// function Counter(){
//     const [counter, setCounter] = useState(0)
    
//     return (
//     <div><h1>Contador: {counter}</h1>
//     <button onClick={() =>{
//         setCounter(counter + 1)
//     }}>
//         Sumar
//     </button>
    
//     <button onClick={() =>{
//         setCounter(counter - 1)
//     }}>
//         Restar
//     </button>
//     </div>)
// }
function Counter(){
    const [mensaje, setMensaje] = useState('')
    const [counter, setCounter] = useState(0)
    useEffect(function () {
        console.log('render')
    },[counter])
    return <div>
        <input onChange={e =>setMensaje(e.target.value)}/>
        <button onClick={()=>{console.log(mensaje)}}>
            save
        </button>
        <hr/>
        <h1>Counter: {counter}</h1>
        <button onClick={()=>setCounter(counter+1)}>Incrementar</button>
    </div>

}
root.render(
    <>
      <Counter/>
    </>
)