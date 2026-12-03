"use client";
import { motion } from "framer-motion";
import Link from "next/link";
const ease = [0.65, 0, 0.35, 1] as const;
const D = 0.3;
const MotionLink = motion.create(Link);

const Line = ({ side }: { side: "top" | "bottom" }) => {
  const isTop = side === "top";
  const pos = isTop ? "top-0" : "bottom-0";

  // AI assisteret, initiale opsætning af linje med forklaring
  return (
    <>
      <motion.span
        aria-hidden
        className={`absolute inset-x-0 ${pos} h-px bg-(--white)`}
        style={{ originX: isTop ? 0 : 1 }}
        variants={{
          rest: { scaleX: 1, transition: { duration: D, delay: D / 2, ease } },
          hover: { scaleX: 0, transition: { duration: D, ease } },
        }}
      />
      <motion.span
        aria-hidden
        className={`absolute inset-x-0 ${pos} h-px bg-(--pink)`}
        style={{ originX: isTop ? 1 : 0 }}
        variants={{
          rest: { scaleX: 0, transition: { duration: D, ease } },
          hover: { scaleX: 1, transition: { duration: D, delay: D / 2, ease } },
        }}
      />
    </>
  );
};
type ButtonProps = {
  text: string;
  link?: string;
};

const Button = ({ text, link }: ButtonProps) => {
  if (link) {
    return (
      <MotionLink
        href={link}
        initial="rest"
        animate="rest"
        whileHover="hover"
        className="relative active:scale-90 backdrop-blur-xs bg-[rbga(0,0,0,0.5)] uppercase w-fit min-w-30 hover:cursor-pointer p-4 text-sm text-(--white) transition-all duration-100 hover:text-(--pink)"
      >
        <Line side="top" />
        {text}
        <Line side="bottom" />
      </MotionLink>
    );
  }

  return (
    <motion.button
      type="submit"
      initial="rest"
      animate="rest"
      whileHover="hover"
      className="relative active:scale-90 backdrop-blur-xs bg-[rbga(0,0,0,0.5)] uppercase w-fit min-w-30 hover:cursor-pointer p-4 text-sm text-(--white) transition-all duration-100 hover:text-(--pink)"
    >
      <Line side="top" />
      {text}
      <Line side="bottom" />
    </motion.button>
  );
};

export default Button;
