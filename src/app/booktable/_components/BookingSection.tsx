"use client";
import { useState } from "react";
import TableOverview from "./TableOverview";
import BookingForm from "./BookingForm";
import { Event } from "@/app/events/page";
type Props = {
  bookedTableIds: string[];
  allEvents: Event[];
};

const BookingSection = ({ bookedTableIds, allEvents }: Props) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <>
      <TableOverview
        bookedTableIds={bookedTableIds}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <BookingForm selectedTableId={selectedId} allEvents={allEvents} />
    </>
  );
};

export default BookingSection;
