import BookingForm from "./_components/BookingForm";
import TitleCard from "../components/global/TitleCard";
import BookingSection from "./_components/BookingSection";
import { Reservation } from "./_components/tables";
import { getAllEvents, getReservationsByEventId } from "@/app/actions/actions";
import { Table } from "./_components/tables";

type Props = {
  searchParams: Promise<{ eventId?: string }>;
};
export default async function Page({ searchParams }: Props) {
  const { eventId } = await searchParams;
  const reservations = eventId
    ? await getReservationsByEventId(Number(eventId))
    : [];
  const bookedTableIds = reservations.map((r: Reservation) => r.table);
  const allEvents = await getAllEvents();
  console.log(bookedTableIds);
  await new Promise((r) => setTimeout(r, 1000));

  return (
    <section className="grid grid-cols-subgrid col-span-full bg-[url(/assets/background_images/pattern_bg.jpg)]  bg-center">
      <TitleCard title="Book table" />
      <BookingSection
        bookedTableIds={bookedTableIds}
        allEvents={allEvents}
        eventId={eventId ?? ""}
      />
    </section>
  );
}
