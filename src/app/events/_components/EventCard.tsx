import { Event } from "../page";
import Link from "next/link";
import Image from "next/image";
import Button from "@/app/components/buttons/Button";
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const EventCard = (event: Event) => {
  const d = new Date(event.date);
  const date = d.getDate();
  const month = MONTHS[d.getMonth()];
  const time = d.getHours();
  const minutes = convert(d.getMinutes());

  function convert(n: any) {
    n = String(n);
    if (n.length == 1) n = "0" + n;
    return n;
  }

  return (
    <article className="grid grid-cols-subgrid  col-[full]">
      {event.id % 2 !== 0 && (
        <Image
          height={event.asset.height}
          width={event.asset.width}
          alt={event.asset.alt}
          src={event.asset.url}
          className="col-[full-start/center] object-cover w-full"
        />
      )}
      <div
        className={`flex flex-col ${event.id % 2 == 0 ? "col-[content-start/center]" : "col-[center/content-end]"} p-8.5`}
      >
        <h2 className="mb-2">{event.title}</h2>
        <p className="mb-4">
          <span className="text-(--pink) ">
            {month + " " + date + " · " + time + ":" + minutes}
          </span>
          {" " + "|" + " "}
          <span className="uppercase">{event.location}</span>
        </p>
        <p className="mb-4">{event.description}</p>

        <div className="place-self-center mt-auto mb-20 p-5 md:place-self-end">
          <Button text="read more" link={"/events/" + event.slug} />
        </div>
      </div>
      {event.id % 2 == 0 && (
        <Image
          height={event.asset.height}
          width={event.asset.width}
          alt={event.asset.alt}
          src={event.asset.url}
          className="col-[center/full-end] object-cover w-full -order-1 md:order-1"
        />
      )}
    </article>
  );
};

export default EventCard;
