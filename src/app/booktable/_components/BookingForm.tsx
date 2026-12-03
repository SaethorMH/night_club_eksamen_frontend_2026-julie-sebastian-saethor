"use client";
import * as v from "valibot";
import type { SubmitEvent } from "react";
import Button from "@/app/components/buttons/Button";
import { InfoForms } from "@/app/formSchema/valibotSchema";
import { useState } from "react";
import { Reservation } from "./tables";
import { Event } from "@/app/events/page";
import { postBooking } from "@/app/actions/actions";
import { tables } from "./tables";
import { useRouter } from "next/navigation";
type Props = {
  selectedTableId: string | null;
  allEvents: Event[];
  onSelect: (id: string) => void;
  bookedTableIds: string[];
  eventId: string;
};
export default function BookingForm({
  selectedTableId,
  allEvents,
  onSelect,
  bookedTableIds,
  eventId,
}: Props) {
  const router = useRouter();
  const [nameErrors, setNameErrors] = useState<string[]>([]);
  const [emailErrors, setEmailErrors] = useState<string[]>([]);
  const [tableErrors, setTableErrors] = useState<string[]>([]);
  const [guestsErrors, setGuestsErrors] = useState<string[]>([]);
  const [dateErrors, setDateErrors] = useState<string[]>([]);
  const [phoneErrors, setPhoneErrors] = useState<string[]>([]);
  const [peventIdErrors, setEventIdErrors] = useState<string[]>([]);

  const [message, setMessage] = useState("");

  const bookedSet = new Set(bookedTableIds); // optional: O(1) lookups

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const eventId = String(formData.get("eventId") ?? "");
    const selectedEvent = allEvents.find((e) => String(e.id) === eventId);

    if (!selectedEvent) {
      setEventIdErrors(["Choose a night"]);
      return;
    }
    setEventIdErrors([]);

    const result = v.safeParse(InfoForms, {
      name: formData.get("name"),
      email: formData.get("email"),
      table: formData.get("table"),
      guests: formData.get("guests"),
      date: selectedEvent.date,
      phone: formData.get("phone"),
      eventId: selectedEvent.id,
    });

    if (!result.success) {
      console.log("Validation issues:", result.issues);

      const errorsFor = (field: string) =>
        result.issues
          .filter((i) => i.path?.[0]?.key === field)
          .map((i) => i.message);

      setNameErrors(errorsFor("name"));
      setEmailErrors(errorsFor("email"));
      setTableErrors(errorsFor("table"));
      setGuestsErrors(errorsFor("guests"));
      setDateErrors(errorsFor("date"));
      setPhoneErrors(errorsFor("phone"));
      setEventIdErrors(errorsFor("eventId"));

      return;
    }

    // success: clear everything
    setNameErrors([]);
    setEmailErrors([]);
    setTableErrors([]);
    setGuestsErrors([]);
    setDateErrors([]);
    setPhoneErrors([]);
    setEventIdErrors([]);
    
//Brug af AI for at ændre zod til valibot syntakst 
    const newBooking: Reservation = {
      name: result.output.name,
      email: result.output.email,
      table: result.output.table,
      guests: String(result.output.guests),
      date: selectedEvent.date,
      phone: result.output.phone,
      eventId: result.output.eventId,
    };

    try {
      const ok = await postBooking(newBooking);
      console.log("postBooking returned:", ok);
      setMessage(
        ok
          ? "We've received your reservation. We can't wait to party with you!"
          : "Could not book. You are too many for this table.",
      );
      if (ok) {
        form.reset();
        router.refresh();
      }
    } catch (err) {
      console.error("postBooking threw:", err);
      setMessage("Something went wrong.");
    }
  }

  return (
    <section className=" col-[content]  mx-auto w-full max-w-5xl px-6 py-10">
      <h2 className="font-bold py-5">Book a table</h2>

      <form
        onSubmit={handleSubmit}
        noValidate
        id="form"
        // className="grid grid-cols-1 gap-4 md:grid-cols-2 md:grid-rows-4"
        className="grid  gap-4 grid-cols-2 "
      >
        <div className="grid grid-cols-1">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            aria-label="Your Name"
            className="input"
          />
          {nameErrors && <p className="text-red-400 text-sm"> {nameErrors}</p>}
        </div>

        <div className="grid grid-cols-1">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            aria-label="Your Email"
            className="input"
          />
          {emailErrors && (
            <p className="text-red-400 text-sm"> {emailErrors}</p>
          )}
        </div>
        <div className="grid grid-cols-1">
          <select
            name="table"
            value={selectedTableId ?? ""}
            onChange={(e) => onSelect(e.target.value)}
            className="input"
          >
            <option value="" disabled>
              Choose a table
            </option>

            {tables.map((t) => {
              const isBooked = bookedSet.has(t.tableId);
              return (
                <option
                  className="text-(--black)"
                  key={t.tableId}
                  value={t.tableId}
                  disabled={isBooked}
                >
                  Table {t.tableId} (max {t.maxGuests} guests)
                  {isBooked ? " – booked" : ""}
                </option>
              );
            })}
          </select>

          {tableErrors && (
            <p className="text-red-400 text-sm"> {tableErrors}</p>
          )}
        </div>

        <div className="grid grid-cols-1">
          <input
            type="number"
            name="guests"
            placeholder="Number Of Guests"
            className="input"
          />
          {guestsErrors && (
            <p className="text-red-400 text-sm"> {guestsErrors}</p>
          )}
        </div>

        <div className="grid grid-cols-1">
          <select
            name="eventId"
            aria-label="Choose Night"
            className="input"
            value={eventId}
            onChange={(e) => {
              onSelect(""); // clear the picked table, it may be booked on the new night
              router.push(`?eventId=${e.target.value}`, { scroll: false });
            }}
          >
            <option value="">Choose Night</option>
            {allEvents.map((e) => (
              <option
                className="text-(--black) font-bold"
                key={e.id}
                value={e.id}
              >
                {e.title}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1">
          <input
            type="tel"
            name="phone"
            placeholder="Your Contact Number"
            aria-label="Your Contact Number"
            className="input"
          />

          {phoneErrors && (
            <p className="text-red-400 text-sm"> {phoneErrors}</p>
          )}
        </div>
        <textarea
          name="comment"
          placeholder="Your Comments"
          className="col-span-2 input"
        />
        {message && (
          <p className="text-xl w-full col-span-2 text-(--pink) ">{message}</p>
        )}
        <div className=" place-self-end col-span-2">
          <Button text="Reserve" />
        </div>
      </form>
    </section>
  );
}
