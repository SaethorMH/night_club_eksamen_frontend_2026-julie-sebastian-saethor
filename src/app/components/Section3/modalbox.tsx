"use client"
import { API_URL } from "@/config";
import {Gallery} from "./section3"
import Image from "next/image";
import { FaX } from "react-icons/fa6";
import { FaChevronRight } from "react-icons/fa6";
import { useState } from "react";
import * as motion from "motion/react-client";
import { AnimatePresence } from "motion/react";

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



type Props = {
  g: Gallery;
  image: Gallery[];
 
};
declare module "react" {
  interface ButtonHTMLAttributes<T> {
    command?: string;
    commandfor?: string;
    closedby?:string;
  }
  interface DialogHTMLAttributes<T> {
    closedby?: "any" | "closerequest" | "none";
  }
}
export default function Modalbox({ g, image }: Props) {
  const firstIndex = image.findIndex((img) => img.id === g.id)
  const [slide, setSlide] = useState(firstIndex);

  const nextSlide = () => {
   setSlide(slide ===  image.length - 1 ? 0 : slide + 1);
  };
  const prevSlide = () => {
      setSlide(slide ===  0 ? image.length - 1: slide -1 );
  };
 const currentImage = image[slide]
  return (
    <>
  
        <button className="absolute inset-0 z-10 " closedby="none" command="show-modal" commandfor={`modal-${g.id}`}></button>

        <dialog className="backdrop:bg-[oklch(0.2024_0_0/90%)]  open:block overflow-visible bg-transparent fixed  mx-auto mt-4" id={`modal-${g.id}`} closedby="none">
          <div className="relative">
            <div style={CornerShapeLeftTop} className="size-10 rotate-180 absolute"></div>
            <Image src={API_URL + currentImage.asset.url} width={currentImage.asset.width} height={currentImage.asset.height} alt={currentImage.asset.alt} style={{ viewTransitionName: `gallery-${currentImage.id}` }} className="border  border-border-header w-full  " />

            <div style={CornerShapeRightBottom} className="size-10 rotate-180 absolute right-0 bottom-0 "></div>
          </div>
          <article className="text-start bg-black ">
            <section className="max-inline-xl p-5 ">
              <h2 className="mt-2">Night club Party</h2>
              <p className="text-xs/5 mt-3">There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which dont look even slightly believable. If you are going to use a passage of Lorem Ipsum,you need to bes sure there isn't anything embarrasing hidden in the middle of text. All the Lorem Ipsum generators on the internet tend to repeat predefined chunks as necessary,making this the first true generator on the internet.</p>
            </section>
            <div className="uppercase place-self-end  border-t-2 border-b-2 mx-5 text-xs  border-(--white) border-solid p-2">Read more</div>
          </article>
          <button command="close" commandfor={`modal-${g.id}`}>
            <FaX className="size-5 absolute top-0 right-5 mt-2 cursor-pointer" />
          </button>

          <button onClick={prevSlide}>
            <FaChevronRight className="absolute top-1/2 -right-16 -translate-y-1/2 z-10 cursor-pointer border-2 size-5  " />
          </button>
          <button onClick={nextSlide}>
            <FaChevronRight className="absolute top-1/2 rotate-180 -left-16 z-10 cursor-pointer size-5 border-2 " />
          </button>
          
        </dialog>
        
    
    </>
  );
}








