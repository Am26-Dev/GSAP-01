// import gsap from "gsap";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
// import { slide_list } from "../assets/assets";
import { assest } from "../assets/assets";


export const Hero = () => {

  // const pinDistance = window.innerHeight * slide_list.length;

  // let activeSlide = 0;
  // let currentSplit = null;

  const progressBarRef = useRef(null);
  const sliderImagesRef = useRef(null);
  const sliderTitleRef = useRef(null);
  const sliderIndicesRef = useRef(null);


  useGSAP(()=>{

  })

  return (
    <div>
      <nav>
        <div className='logo'>
          <p>Gsap / Code</p>
        </div>
        <div className='site-info'>
          <p>[ Scroll Motion Slider ]</p>
        </div>
      </nav>

      <section className='intro'>
        <h1>
          Scroll to explore the rhyme of still images that move quitely between story and sensation.
        </h1>
      </section>

      <section className='slider'>
        <div className='slider-images' ref={sliderImagesRef}>
          <img src={assest.pic7}  alt="" />
        </div>

        <div className='slider-title' ref={sliderTitleRef}>
          <h1>
            Under the soft hum of streetlights she wathes the world ripple through glass, her calm expression mirrored in the the fragments of drifting light.
          </h1>
        </div>

        <div className='slider-indicator'>
          <div className="slider-indices" ref={sliderIndicesRef}></div>
          <div className="slider-progress-bar" ref={progressBarRef}>
            <div className="slider-progress"></div>
          </div>
        </div>
      </section>

      <section className='outro'>
        <h1>Add the sequence slows the silence takes over, holding the last traces of motion in the air.</h1>
      </section>
    </div>
  )
}
