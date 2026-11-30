"use client";
import ButtonHover from "./ButtonHover";

const Button = ({ text }: { text: string }) => {
  return <button className="border-y uppercase px-8 py-3 text-sm text-gray-400">{text}</button>;
};

export default Button;
