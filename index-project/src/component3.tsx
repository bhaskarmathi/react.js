import './index.css'
// function Bus(){
//     return(
//         <><div>
//             <h1>hai bro</h1>
//         </div>
//         </>
//     );
// }
// export default Bus;



// //using properties in a function;


// function Bus() {
//   return <User name="Bhaskar" age={22} greet= "hello"/>;
// }
// function User(props) {
//   return (
//     <div>
//       <h2>Name: {props.name}</h2>
//       <p>Age: {props.age}</p>
//       <h3>greet: {props.greet}</h3>
//     </div>
//   );
// };
// export default Bus




// function Bus({ name, age }) {  //destructuring way modern&clean
//   return (
//     <div>
//       <h2>{name="bhaskar"}</h2>
//       <p>{age=22}</p>
//     </div>
//   );
// }
//  export default Bus



function Bus() {   //with properties
  return (
    <>
      <User name="Bhaskar" age={22} />
      <User />
    </>
  );
}

function User({ name = "Guest", age = 18 }) {  //default properties 
  return (
    <div>
      <h2>Name: {name}</h2>
      <p>Age: {age}</p>
    </div>
  );
};
export default Bus
