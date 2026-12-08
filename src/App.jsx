import { useState } from "react";
import "./App.css";

const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e"
];

function App() {
  const [current, setCurrent] = useState(0);

  const nextImage = () => {
    setCurrent((current + 1) % images.length);
  };
  

  const previousImage = () => {
    setCurrent((current - 1 + images.length) % images.length);
  };

  return (
    <div className="container">

      <h1>Image Carousel</h1>
      <p className="subtitle">
        Explore Beautiful Nature
      </p>

      <div className="carousel">

        <button className="arrow left" onClick={previousImage}>
          ❮
        </button>

        <img
          src={images[current]}
          alt="Nature"
        />

        <button className="arrow right" onClick={nextImage}>
          ❯
        </button>

      </div>

      <div className="dots">
        {images.map((_, index) => (
          <span
            key={index}
            className={index === current ? "dot active" : "dot"}
            onClick={() => setCurrent(index)}
          ></span>
        ))}
      </div>

      <p className="counter">
        Image {current + 1} of {images.length}
      </p>

      <footer>
        <p>
          Created by: <b>Thirulochana S</b>
        </p>
        <p>
          Register No: <b>212225040472</b>
        </p>
      </footer>

    </div>
  );
}

export default App;