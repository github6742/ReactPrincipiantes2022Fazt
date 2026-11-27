//export function Greeting(props) {
export function Greeting({title, name = "user"}) {
//   function add(x, y) {
//     return x + y;
//   }
// console.log(props)
// console.log(title, name)
//   return  <h1>{add(30, 10)}</h1>   
    // return <h1>componente de react</h1>
    // return <h1>{props.title}</h1>
    return <h1>{title} dice, {name}</h1>
}
//
//export function UserCard(props){
    // const user = {
    //     firstName: 'sergio',
    //     lastName: 'rodriguez'
    // }

    // return <h1>{JSON.stringify(user)}</h1>
export function UserCard({name, amount, married, address, greet}){
    console.log(name, amount, married, address, greet)
    return (<div>
        <h1>Nombre: {name}</h1>
        <p>${amount}</p>
        <p>Estado Civil: {married ? "casado" : "soltero"}</p>
        <ul>
            <li>Direccion: {address.calle}</li>
            <li>Ciudad: {address.ciudad}</li>
        </ul>
        <p></p>
        
    </div>)
}