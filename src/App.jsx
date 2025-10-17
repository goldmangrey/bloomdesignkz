import React from "react";
import "./index.css";

function App() {
  return (
    <div className="app">
      <video autoPlay loop muted playsInline className="background-video">
        <source src="/bg.mp4" type="video/mp4" />
      </video>

      <div className="overlay">
        <h1 className="title">
          Упакуем ваш букет или подарок <br /> быстро и красиво
        </h1>

        <div className="buttons">
          <a
            href="https://wa.me/77003810609"
            target="_blank"
            rel="noopener noreferrer"
            className="btn whatsapp"
          >
            Написать в WhatsApp
          </a>
          <a
            href="https://2gis.kz/astana/search/%D0%BC%D0%B0%D0%BD%D0%B3%D0%B8%D0%BB%D0%B8%D0%BA%20%D0%B5%D0%BB%2051/geo/9570784901952676/71.424856%2C51.095264?m=71.443112%2C51.12981%2F10.69"
            target="_blank"
            rel="noopener noreferrer"
            className="btn dg"
          >
            Открыть в 2ГИС
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
