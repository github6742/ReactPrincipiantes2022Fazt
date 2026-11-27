import "./task.css";

export function TaskCard({ ready }) {
  return (
    <div className="card">
      <h1>mi primer tarea</h1>
      {/* <span style={ready ? { background: "green" } : { background: "red" }}>
        {ready ? "tarea realizada" : "tarea pendiente1"}
      </span> */}
      <span className={ready ? 'bg-green': 'bg-red'}>
           {ready ? "tarea realizada2" : "tarea pendiente2"}
      </span>
    </div>
  );
}

// export function TaskCard(){
//     const cardStyles = {background: '#757575', color: '#fff', padding: '150px'}
//     const titleStyles  = {fontWeight: 'bolder'}
//     return (
//         <div style={cardStyles}>
//             <h1 style = {titleStyles}>mi primer tarea</h1>
//             <p>Tarea realizada</p>
//         </div>
//     )
// }
