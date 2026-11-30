"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import BookTableButton from "../buttons/BookTableButton";
const MotionImage = motion.create(Image);

const HeroContent = () => {
  return (
    <article className="@container">
      <section className="absolute z-10 top-[45%] @3xl:top-[35%] @3xl:inset-0 @3xl:mx-auto @3xl:w-fit">
        <MotionImage
          src="/assets/icons/Logo.svg"
          width={770}
          height={120}
          alt="logo"
          initial={{ rotateX: 80, opacity: 0, transformPerspective: 1000 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 1, type: "tween" }}
        />

        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeIn", delay: 1.5 }}
        >
          <h2 className="text-center tracking-normal mt-2 @3xl:tracking-[1.9rem]">
            HAVE A GOOD TIME
          </h2>
          <Image
            src="/assets/bottom_line_slider/bottom_line.png"
            width={840}
            height={70}
            alt="logo"
          ></Image>
        </motion.div>

        <div className=" place-self-center z-10 flex gap-5  ">
          <button className=" border [border-image:linear-gradient(250deg,white,gray)_1] px-2 py-2  w-40 ">
            View Events
          </button>
          <BookTableButton href="/booktable" />
        </div>
      </section>
    </article>
  );
};

export default HeroContent;

//*border på View Events er lavet med hjælp fra AI*//
