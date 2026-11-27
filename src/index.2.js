import React from "react";
import ReactDOM from "react-dom/client";
import {Greeting, UserCard} from "./Greeting"
import Product, {NavBar} from "./Product"
import {Button} from "./Button"
import {TaskCard} from "./Task"

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
    <>
    <TaskCard ready={true}/>
    </>
)

/******************************************************************** */
// root.render(
//     <>
//         <Button text='Click me'/>
//         <Button text='Pay'/>
//         <Button text='hhh' name=''/>
//     </>

// )
/************************************************* */

// const root = ReactDOM.createRoot(document.getElementById("root"));

// root.render(
//     <>
//     <UserCard 
//     name="sergio rodriguez" 
//     amount={3000} 
//     married={true} 
//     points={[99, 33.3, 66.5]} 
//     address={{calle: 'santos dumont 322', ciudad: 'isidro casanova'}}
//     greet={function () {alert("hola desde alert")}}
//     />

    
//     <UserCard 
//     name="juan pablo" 
//     amount={58000} 
//     married={false} 
//     points={[55,33]} 
//     address={{calle: 'mario bravo 641', ciudad: 'avellaneda'}}
//     />
//     </>
//)

/*********************************************** */

//const rootElement = document.getElementById('root')
//ReactDOM.getElementById(rootElement)

//const root = ReactDOM.createRoot(document.getElementById("root"));
//
// esto es un componente, los componentes basicamente son funciones
// function Greeting(){
//     return <h1>Esto es un componente</h1>
// }

//root.render(<h1>Hola React !!!</h1>)
//root.render(Greeting())

// root.render(<div>
//     { Greeting() }
//     { Greeting() }
//     { Greeting() }
//     { Greeting() }
//     </div>
// )

// root.render(<div>
//     <Greeting></Greeting>
//     <Greeting></Greeting>
//     <Greeting></Greeting>
//     <Greeting></Greeting>
// </div>)

// function Greeting() {
//   return <div>
//     <h1>Esto es un componente</h1>
//     <p>Lorem 123</p>
//   </div>;
// }

// root.render(
//   <div>
//     <Greeting/>
//     <Greeting/>
//     <Greeting/>
//     <Greeting/>
//   </div>,
// );

// function Greeting(){
//     const name = 'fazt'

//     return <div> { name } </div>
// }

// root.render(<div>
//     <Greeting/>
// </div>)

// function Greeting(){
//     const married = true

//     // if (married){
//     //     return <h1>estoy casado</h1>
//     // } else {
//     //     return <h1>estoy soltero</h1>
//     // }
//     return <h1>{ married ? 'estoy casado' : 'no estoy casado'}</h1>
// }

//

// function Greeting(){
//     const user = {
//         firstName: 'sergio',
//         lastName: 'rodriguez'
//     }
//     return <div>
//         <h1>{user.firstName}</h1>
//         <h1>{user.lastName}</h1>
//     </div>
// }



// root.render(
//     <div>
//     <Greeting/>
//     <Greeting/>
//     <Greeting/>
//     <Greeting/>
//     <Greeting/>
//     </div>
// );

//FRAGMENT - ES UN CONTENEDOR VACIO <> </>

// root.render(
//     <>
//     {/* <Greeting title="hola"/>
//     <Greeting x="bye"/>
//     <Greeting y={30}/>
//     <Greeting z={true}/>
//     <Greeting a={[1,2,3]}/> */}
//     {/* <UserCard/>
//     <Product/>
//     <NavBar/> */}
//     <Greeting title="Hola mundo1" name="sergio"/>
//     <Greeting title="Hola mundo2" name="pablo"/>
//     <Greeting title="Hola mundo3"/>
//     <Greeting title="Hola mundo4"/>
//     <Greeting title="Hola mundo5"/>
//     </>
// );