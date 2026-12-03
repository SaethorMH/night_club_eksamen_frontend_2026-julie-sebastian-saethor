import { getTestimonials } from "@/app/actions/actions";
import SectionTitle from "../global/SectionTitle";

import TestimonialCard from "./TestimonialCard";

import { Asset } from "@/app/events/page";
import CarouselDots from "./CarouselDots";

export interface Testimonial {
  id: number;
  name: string;
  content: string;
  asset: Asset;
  facebook: string;
  twitter: string;
}

const Section6 = async () => {
  const testimonials: Testimonial[] = await getTestimonials();
  return (
    <section className="py-20 bg-fixed bg-[linear-gradient(rgb(10_0_10/0.9),rgb(10_0_10/0.9)),url('/assets/background_images/footerbg.jpg')] bg-cover bg-center">
      <SectionTitle title="Testimonials" />
      <div className="@container w-full">
        <div className=" flex m-auto gap-10 w-full snap-x snap-mandatory scroll-smooth scrollbar-none overflow-x-auto">
          {testimonials.map((test) => (
            <TestimonialCard key={test.id} t={test} />
          ))}
        </div>
        <CarouselDots ids={testimonials.map((t) => t.id)} />
      </div>
    </section>
  );
};

export default Section6;
