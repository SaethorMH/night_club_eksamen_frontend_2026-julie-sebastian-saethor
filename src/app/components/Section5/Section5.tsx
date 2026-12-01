"use client"
import { useState } from "react";
import SectionTitle from "../global/SectionTitle";
import { MdOutlineArrowLeft } from "react-icons/md";
import { MdOutlineArrowRight } from "react-icons/md";
 const CornerShapeLeftTop = {
   backgroundColor: "var(--pink)",
   borderTopLeftRadius: "5rem",
   cornerTopLeftShape: "bevel",
 };

 const CornerShapeRightBottom = {
   backgroundColor: "var(--pink)",
   borderBottomRightRadius: "5rem",
   cornerBottomRightShape: "bevel",
 };   

const slides = [
"/assets/media/video-crowd.mp4",
"/assets/media/video-dj-crowd1.mp4",
"/assets/media/video-dj-crowd-2.mp4",
]

export default function Section5(){

const [current, setCurrent] = useState(0);

const previousSlide = () =>{
  if (current === 0) setCurrent(slides.length - 1);
  else setCurrent(current - 1)
}
const nextSlide = () => {
  if (current === slides.length -1) setCurrent(0);
  else setCurrent(current + 1);

};
  return (
    <>
      <SectionTitle title="latest video" />
<article className="mx-auto scale-70">
        <section className="overflow-hidden relative">
          <div className="flex transition ease-out duration-300" style={{ transform: `translateX(-${current * 100}%)` }}>
            {slides.map((s) => {
              return <video key={s} src={s} className="w-full object-cover shrink-0" autoPlay muted loop playsInline />;
            })}
          </div>
          <div style={CornerShapeLeftTop} className="size-20 rotate-180 absolute top-[8%]"></div>
          <div style={CornerShapeRightBottom} className="size-20 rotate-180 absolute right-0 bottom-[6.5%] "></div>
        </section>
        <div className="mx-auto flex justify-center gap-5 mt-3 ">
          <button onClick={previousSlide}>
            <MdOutlineArrowLeft className="size-10 cursor-pointer  border-2" />
          </button>
          <button onClick={nextSlide}>
            <MdOutlineArrowRight className="size-10 cursor-pointer border-2 " />
          </button>
        </div>
      </article>
    </>
  );


    }