"use client"

import { motion } from "motion/react";
import { useState } from "react";

export function ButtonOnHover (){


const [onHover, setOnHover] = useState(true)
  return (<motion.button> 

  <p className="border-y uppercase px-8 py-3 text-sm text-gray-400"></p> </motion.button>
  )
}
export default ButtonOnHover;
