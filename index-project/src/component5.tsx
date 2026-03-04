import  {useState}  from "react"



function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};
export default Counter;


//immutables updates
// setUser({
//   ...user,  old state
//   name: "Bhaskar" updated state
// });
//new objet created