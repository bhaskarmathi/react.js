import './App.css'
//resuable block of codes
const Greeting = () => {
  return <h2>Hello Thor</h2>;
};

const Avengers = () => {
  return (
    <div>
      <Greeting />
      <Greeting />
      <Greeting />
    </div>
  );
};


const ProductCard = ({ title, price }) => {
  return (
    <div>
      <h3>{title}</h3>
      <p>{price}</p>
    </div>
  );
};
export default Avengers;
export  { ProductCard };
