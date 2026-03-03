import './App.css'
import { useState } from "react";
import ironman from "./images/ironman.jpg";
import spiderman from "./images/spiderman.jpg";
import blackpanther from "./images/blackpanther.jpg";
import hulk from "./images/hulk.jpg";
import captainamerica from "./images/captainamerica.jpg";

function Car() {
  const [image, setImage] = useState(null);

  const heroes = [
    { name: "Iron Man", img: ironman },
    { name: "Spider Man", img: spiderman },
    { name: "Black Panther", img: blackpanther },
    { name: "Hulk", img: hulk },
    { name: "Captain America", img: captainamerica },
  ];

  return (
    <div>
      {heroes.map((hero, index) => (
        <h1
          key={index}
          onMouseEnter={() => setImage(hero.img)}
          onMouseLeave={() => setImage(null)}
        >
          {hero.name}
        </h1>
      ))}

      {image && <img src={image} alt="hero" width="500" />}
    </div>
  );
}


export default Car;

