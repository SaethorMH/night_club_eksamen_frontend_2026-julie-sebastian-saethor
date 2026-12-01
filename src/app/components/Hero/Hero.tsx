import Image from "next/image";
import HeroContent from "./HeroContent";
import Animation from "./HeroAnimation";
export function rNumber(rMax: number) {
  return Math.ceil(Math.random() * rMax);
}
const rImage = rNumber(2);
export default function Hero() {
  return (
    <article className="  grid grid-cols-subgrid col-[full] grid-rows-1 -order-1">
      <Animation>
        <div className=" col-[full] row-1 z-1 bg-(--black) opacity-70 "></div>
        <Image
          src={`/assets/background_images/header_bg_` + rImage + `.jpg`}
          width={1920}
          height={900}
          alt="headerimage"
          className="col-[full] row-1 hidden @3xl:block h-screen object-cover"
        />
        <Image
          src={`/assets/background_images/header_bg_` + rImage + `.jpg`}
          width={1920}
          height={900}
          alt="headerimage"
          className="@3xl:hidden col-[full] row-1 h-screen object-cover"
        />
      </Animation>
      <HeroContent />
    </article>
  );
}
