import { Event } from "../../page";
import { Asset } from "../../page";
import Image from "next/image";
import { MONTHS } from "./EventComment";
import Link from "next/link";
import Button from "@/app/components/buttons/Button";
type Props = {
  event: Event;
};

const EventDetailsSection = ({ event }: Props) => {
  const d = new Date(event.date);
  const date = d.getDate();
  const month = MONTHS[d.getMonth()];
  const year = d.getFullYear();
  const time = d.getHours();
  const minutes = convert(d.getMinutes());

  const doorsopen = new Date(event.doorsOpen);
  const doTime = `${doorsopen.getHours()}:${convert(doorsopen.getMinutes()) != undefined ? doorsopen.getMinutes() : "00"}`;

  function convert(n: any) {
    n = String(n);
    if (n.length == 1) n = "0" + n;
  }

  return (
    <section className="grid grid-cols-subgrid col-[full]">
      <Image
        src={event.heroAsset.url}
        alt={event.heroAsset.alt}
        width={event.heroAsset.width}
        height={event.heroAsset.height}
        className="w-full col-[full]"
      />
      {/* <Link
        href={`/booktable?eventId=${event.id}`}
        className="uppercase block sticky top-45 ml-auto backdrop-blur-xs mt-8  bg-[rbga(0,0,0,0.5)] col-[content] border-t-2 border-b-2 border-(--white) border-solid p-5"
      >
        Book Now
      </Link> */}
      <div className=" sticky top-45 ml-auto mt-8    col-[content]">
        <Button link={`/booktable?eventId=${event.id}`} text="Book Now" />
      </div>

      <article className=" grid-cols-subgrid justify-evenly gap-4 py-20 grid  col-[content]">
        <h2 className="col-[content]">{event.title}</h2>
        <div className="flex gap-4 uppercase col-[content]">
          {event.lineup.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <div className=" mr-auto gap-2 text-nowrap   grid col-[content-start] grid-cols-[auto_1fr_auto] place-items-center">
          <p className="text-(--pink) ">
            {month +
              " " +
              date +
              " " +
              year +
              " · " +
              time +
              ":" +
              (minutes !== undefined ? minutes : "00")}
          </p>
          <p>|</p>
          <p>{event.price}</p>
          <div className="flex gap-2">
            <p className="text-(--pink)">Location:</p>
            <p className="text-(--white)">{event.location}</p>
          </div>

          <p>|</p>
          <div className="flex gap-2">
            <p className="text-(--pink) flex gap-2">Category:</p>
            <p className="text-(--white)">{event.category}</p>
          </div>
        </div>
        <p className="mb-8 col-[content]">{event.description}</p>
        <p className="whitespace-pre-line text-[16px]/4 col-[content]">
          {event.content}
        </p>
        <div className="col-[content]">
          <h3 className="uppercase">Schedule:</h3>
          {event.schedule.map((s) => (
            <div key={s.label} className="flex gap-4">
              <p className="text-(--pink)">{s.time}</p>
              <p>{s.label}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-4 col-[content] uppercase text-[24px]">
          <p className="text-(--pink)">doors open {doTime}</p>
          <p>|</p>
          <p>agelimit {event.ageLimit}</p>
        </div>
      </article>
    </section>
  );
};

export default EventDetailsSection;
