"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import BookTableButton from "../buttons/BookTableButton";
import SecondaryButton from "../buttons/SecondaryButton";

const MotionImage = motion.create(Image);

const HeroContent = () => {
  return (
    <article className=" grid grid-cols-subgrid col-[full] row-1 self-center z-10">
      {/* <section className="absolute z-10 top-[45%] @3xl:top-[35%] @3xl:inset-0 @3xl:mx-auto @3xl:w-fit"> */}
      <section className="@container col-[full] w-full row-1 content-center">
        <MotionImage
          src="/assets/icons/Logo.svg"
          width={770}
          height={120}
          alt="logo"
          initial={{ rotateX: 80, opacity: 0, transformPerspective: 1000 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 1, type: "tween" }}
          className="mx-auto block"
        />

        <motion.div
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeIn", delay: 1.5 }}
        >
          <h2 className="text-center tracking-normal mt-2 @3xl:tracking-[1.6rem]">
            HAVE A GOOD TIME
          </h2>
          <Image
            src="/assets/bottom_line_slider/bottom_line.png"
            width={840}
            height={70}
            alt="logo"
            className="mx-auto block"
          />
        </motion.div>

        <div className="flex justify-center gap-5">
          <SecondaryButton href="/events" text="View Events" />
          <BookTableButton href="/booktable" />
        </div>
      </section>
    </article>
  );
};

export default HeroContent;
