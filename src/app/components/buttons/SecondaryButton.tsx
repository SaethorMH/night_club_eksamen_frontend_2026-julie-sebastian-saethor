"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type Props = {
  text: string;
  href: string;
};
const SecondaryButton = ({ text, href }: Props) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const button = btnRef.current;
    if (!button) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = button.getBoundingClientRect();
      const offset = e.clientX - rect.left;
      const left = `${(offset / rect.width) * 100}%`;

      if (spanRef.current) {
        spanRef.current.style.left = left;
      }
    };

    const handleMouseLeave = () => {
      if (spanRef.current) {
        spanRef.current.style.left = "50%";
      }
    };

    button.addEventListener("mousemove", handleMouseMove);
    button.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      button.removeEventListener("mousemove", handleMouseMove);
      button.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);
  //border lavet med hjælp af AI

  return (
    <Link href={href}>
      <button
        ref={btnRef}
        className="group hover:cursor-pointer relative  px-2 py-2 w-40  text-white overflow-hidden max-w-xs bg-transparent border [border-image:linear-gradient(240deg,white,transparent_10%)_1] shadow-[0px_0px_5px_lavender]"
      >
        <span className="pointer-events-none relative z-10 uppercase ">
          {text}
        </span>
        <span
          ref={spanRef}
          className="pointer-events-none absolute left-1/2 top-1/2 h-50
        w-60 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0  group-hover:opacity-100 transition-[left,opacity] duration-100  ease-in-out bg-linear-to-r from-transparent_10% via-gray-500 to-transparent_90% blur-md"
        ></span>
      </button>
    </Link>
  );
};

export default SecondaryButton;
//*border på View Events er lavet med hjælp fra AI*//
