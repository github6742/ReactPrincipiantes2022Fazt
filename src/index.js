import React from "react";
import ReactDOM from "react-dom/client";
import {Greeting, UserCard} from "./Greeting"
import Product, {NavBar} from "./Product"
import {Button} from "./Button"
import {TaskCard} from "./Task"
import {Saludar} from "./Saludar"
import {Posts} from "./Posts"

const users = [
    {
        id: 1,
        name: 'marcela perez',
        img: 'https://robohash.org/user1'
    },
    {
        id: 2,
        name: 'sergio rodriguez',
        img: 'https://robohash.org/user2'
    },
    {
        id: 3,
        name: 'andrea del piero',
        img: 'https://robohash.org/user3'
    }
]

const root = ReactDOM.createRoot(document.getElementById("root"));
const handlerInput = (e) => { console.log(e.target.value)}
root.render(
    <>
    {users.map((user,i) =>{
        return ( <div key={i}>
            <h1>Nombre: {user.name}</h1>
            <img src={user.img}/>
            </div>
        )
    })}
    {/* <Posts/> */}
    {/* <TaskCard ready={true}/>
    <Saludar/>
    <Button text='saludeta'/> */}
    {/* <input onChange={function (e) {
        console.log(e)
        console.log('escribiendo en el input')
        }}></input> */}
        {/* <input onChange={handlerInput}></input> */}
    </>
)
