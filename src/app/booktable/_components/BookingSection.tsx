"use client";
import { useState } from "react";
import TableOverview from "./TableOverview";
import BookingForm from "./BookingForm";
import { Event } from "@/app/events/page";
type Props = {
  bookedTableIds: string[];
  allEvents: Event[];
  eventId: string;
};

const BookingSection = ({ bookedTableIds, allEvents, eventId }: Props) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <>
      <TableOverview
        bookedTableIds={bookedTableIds}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <BookingForm
        selectedTableId={selectedId}
        bookedTableIds={bookedTableIds}
        onSelect={setSelectedId}
        allEvents={allEvents}
        eventId={eventId}
      />
    </>
  );
};

export default BookingSection;
