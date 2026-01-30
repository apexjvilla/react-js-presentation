import { useState } from 'react'
import './App.css'
import { Slide1 } from './Slide1'
import { Slide2 } from './Slide2';
import { Slide3 } from './Slide3';
import { Slide4 } from './Slide4';

function App() {
  const [slide, setSlide] = useState<number>(1);

  const handleNextSlide = () => {
    setSlide(s => s === 4 ? s : s + 1)
  };

  const handlePreviousSlide = () => {
    setSlide(s => s === 1 ? s : s - 1)
  }

  return (
    <>
      <h1>React.js</h1>

      {slide === 1 && <Slide1 />}
      {slide === 2 && <Slide2 />}
      {slide === 3 && <Slide3 />}
      {slide === 4 && <Slide4 />}
      <div>
        <button onClick={handlePreviousSlide}
          disabled={slide === 1}>
          Previous
        </button>
        <button onClick={handleNextSlide}
          disabled={slide === 4}>
          Next
        </button>
      </div>
    </>
  )
}

export default App
