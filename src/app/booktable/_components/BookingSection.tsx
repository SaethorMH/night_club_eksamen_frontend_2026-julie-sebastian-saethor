"use client";
import { useState } from "react";
import TableOverview from "./TableOverview";
import BookingForm from "./BookingForm";

type Props = {
  bookedTableIds: string[];
};

const BookingSection = ({ bookedTableIds }: Props) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <>
      <TableOverview
        bookedTableIds={bookedTableIds}
        selectedId={selectedId}
        onSelect={setSelectedId}
      />
      <BookingForm selectedTableId={selectedId} />
    </>
  );
};

export default BookingSection;
