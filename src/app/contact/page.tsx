import ContactForm from "@/app/contact/_components/ContactForm";
import TitleCard from "../components/global/TitleCard";

export default async function Page() {
  await new Promise((r) => setTimeout(r, 1000));

  return (
    <section className="col-[full] grid grid-cols-subgrid bg-[url(/assets/background_images/pattern_bg.jpg)]">
      <TitleCard title="Contact" />
      <ContactForm />
    </section>
  );
}
