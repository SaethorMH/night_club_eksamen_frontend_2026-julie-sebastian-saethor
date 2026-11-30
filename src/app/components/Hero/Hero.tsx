import Image from "next/image";
import HeroContent from "./HeroContent";
import Animation from "./HeroAnimation";
export function rNumber(rMax: number) {
  return Math.ceil(Math.random() * rMax);
}
const rImage = rNumber(2);
export default function Hero() {
  return (
    <>
      <article className=" @container relative  -order-1">
        <Animation>
               <div className=" absolute inset-0 bg-(--black) opacity-70 "></div>
          <Image src={`/assets/background_images/header_bg_` + rImage + `.jpg`} width={1920} height={900} alt="headerimage" className="hidden @3xl:block" />
          <Image src={`/assets/background_images/header_bg_` + rImage + `.jpg`} width={1920} height={900} alt="headerimage" className="@3xl:hidden w-full h-225 object-cover" />
       </Animation>
<HeroContent />
      </article>
    </>
  );
}




