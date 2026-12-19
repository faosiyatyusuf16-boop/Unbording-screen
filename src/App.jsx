import { useState } from "react";

const texts = [
  {
    image: "/fruit-basket.jpg",
    title: "Fresh Fruits,Right at Your Fingertips",
    desc: "Buy fresh quality fruit directly from trusted sellers - quickly, easily and conviently",
  },
  {
    image: "/online-order.jpg",
    title: "Browse &Choose with Ease",
    desc: "Explore a wide variety of fresh fruits,check prices and select what you need - all in one place.",
  },
  {
    image: "/delivery.jpg",
    title: "Browse &Choose with Ease",
    desc: "Get your fruits delivered freshand on time from verified sellers you can trust.",
  },
];

export default function UnbordingScreen() {
  const [count, setCount] = useState(0);

  function nextStep() {
    if (count < 2) {
      setCount(count + 1);
    }
  }

  function prevStep() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  return (
    <div className="container">
      <div className="image">
        <img src={texts[count].image} alt={texts[count].title} />
      </div>
      <div className="desc">
        <h2>{texts[count].title}</h2>
        <p>{texts[count].desc}</p>
        <div className="btns">
          <div
            className="btn"
            style={count == 0 ? { backgroundColor: "green" } : {}}
          ></div>
          <div
            className="btn"
            style={count == 1 ? { backgroundColor: "green" } : {}}
          ></div>
          <div
            className="btn"
            style={count == 2 ? { backgroundColor: "green" } : {}}
          ></div>
        </div>
        <div className="button">
          <button onClick={prevStep} disabled={count == 0}>
            prev
          </button>
          <button onClick={nextStep} disabled={count == 2}>
            next
          </button>
        </div>
      </div>
    </div>
  );
}
