
# Ex.05 – Image Carousel in React Using Hooks
## Date: 08.12.2026

## Aim

To develop an Image Carousel application using React Hooks that allows users to view multiple images using previous, next, and dot navigation buttons.

## Procedure

1. Create a React project using Vite.
2. Open the project in Visual Studio Code.
3. Install the required dependencies using `npm install`.
4. Create the Image Carousel component in `App.jsx`.
5. Import and use the `useState()` Hook to maintain the current image.
6. Add multiple images to an array and display the selected image.
7. Add Previous and Next buttons to navigate between images.
8. Add dot indicators to select images directly.
9. Design the application using CSS in `App.css`.
10. Add the student's name and register number in the footer.
11. Run the application using `npm run dev`.
12. Test the carousel and push the completed project to GitHub.

## Program

### App.jsx

```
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
```

### App.css

```
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: serif;
  background: linear-gradient(135deg, #dbeafe, #f0f9ff);
  min-height: 100vh;
}

.container {
  width: 100%;
  min-height: 100vh;
  text-align: center;
  padding: 40px 20px;
}

h1 {
  font-size: 40px;
  color: #1e293b;
  margin-bottom: 8px;
}

.subtitle {
  color: #64748b;
  font-size: 18px;
  margin-bottom: 30px;
}

.carousel {
  position: relative;
  width: 800px;
  max-width: 95%;
  height: 450px;
  margin: auto;
  overflow: hidden;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.25);
  background: white;
}

.carousel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 50px;
  height: 50px;
  border: none;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  color: white;
  font-size: 25px;
  cursor: pointer;
  z-index: 2;
}

.arrow:hover {
  background: rgba(0, 0, 0, 0.85);
}

.left {
  left: 20px;
}

.right {
  right: 20px;
}

.dots {
  margin-top: 20px;
}

.dot {
  display: inline-block;
  width: 12px;
  height: 12px;
  background: #94a3b8;
  border-radius: 50%;
  margin: 0 6px;
  cursor: pointer;
}

.dot.active {
  background: #2563eb;
  transform: scale(1.3);
}

.counter {
  margin-top: 15px;
  color: #475569;
  font-size: 16px;
}

footer {
  margin-top: 40px;
  padding: 20px;
  background: #1e293b;
  color: white;
  border-radius: 12px;
}

footer p {
  margin: 5px;
}
```

## Output
![alt text](<Screenshot (157).png>)
![alt text](<Screenshot (152).png>)
![alt text](<Screenshot (153).png>)
![alt text](<Screenshot (154).png>)

## Result

Thus, the Image Carousel application was successfully developed using React Hooks with Previous, Next, and dot navigation controls.
