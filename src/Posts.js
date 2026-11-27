import {VscBug} from "react-icons/vsc"

export const Posts = () => {
//   return (
//     <ul>
//       <li>Titulo de una publicacion 1</li>
//       <li>Titulo de una publicacion 2</li>
//     </ul>
//   );
  return <button onClick={()=>
    fetch('https://jsonplaceholder.typicode.com1/posts')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error))}>
      <VscBug/>
        Traer Datos
  </button>
};
