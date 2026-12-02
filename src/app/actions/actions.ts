"use server";
import { z } from "zod";
import * as v from "valibot";
import { InfoForms } from "../formSchema/valibotSchema";
import { revalidatePath } from "next/cache";
import { Reservation } from "../booktable/_components/tables";
import { ContactForms } from "../formSchema/zodSchema";
import { NewsletterForms } from "../formSchema/zodSchema";
import { CommentForms } from "../formSchema/zodSchema";
export async function Forms(formData: FormData) {
  const name = formData.get("name");
  const email = formData.get("email");
  const table = formData.get("table");
  const guests = formData.get("guests");
  const date = formData.get("date");
  const phone = formData.get("phone");

  const validatedFields = v.safeParse(InfoForms, {
    name,
    email,
    table,
    guests,
    date,
    phone,
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: "Check information is entered correctly",
     fieldErrors: v.flatten<typeof InfoForms>(validatedFields.issues).nested ?? {},
    };
  }

  console.log("Booking approved", validatedFields.output);

  return {
    success: true,
    message: "Your info is approved.",
    fieldErrors: {},
  };
}

export default Forms;

// export async function getAllEvents() {
//   const response = await fetch(API_URL + "events");
//   const data = await response.json();
//   return data;
// }

import { API_URL } from "@/config";

export async function getAllEvents() {
  const response = await fetch(API_URL + "events");
  const data = await response.json();
  return data;
}
export async function getPaginatedEvents(page: number) {
  const response = await fetch(API_URL + "events?_page=" + page + "&_limit=3");
  const data = await response.json();
  return data;
}

export async function getOneEvent(slug: string) {
  const response = await fetch(API_URL + "events/" + slug);
  const data = await response.json();
  return data;
}
export async function getComments(id: number = 1) {
  const response = await fetch(API_URL + "comments?eventId=" + id);
  const data = await response.json();
  return data;
}
export async function getTestimonials() {
  const response = await fetch(API_URL + "testimonials");
  const data = await response.json();
  return data;
}
export async function getNewsletters() {
  const response = await fetch(API_URL + "newsletters");
  const data = await response.json();
  return data;
}

export async function getGallery() {
  const response = await fetch(API_URL + "gallery");
  const data = await response.json();
  return data;
}
export async function getReservationsByEventId(eventId: number = 1) {
  const response = await fetch(API_URL + "reservations?eventId=" + eventId);
  const data = await response.json();
  return data;
}
export async function postNewsletters(email: string) {
  const response = await fetch(API_URL + "newsletters", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email }),
  });
  return response.ok;
}
export async function postComment(comment: { name: string; eventId: number; content: string; date: string }) {
  const response = await fetch(API_URL + "comments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventId: comment.eventId,
      name: comment.name,
      content: comment.content,
      date: comment.date,
    }),
  });
  if (response.ok) {
    revalidatePath("/events/[slug]", "page");
  }
  return response.ok;
}
export async function postContact(contact: { name: string; content: string; email: string; date: string }) {
  const response = await fetch(API_URL + "contact_messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: contact.name,
      content: contact.content,
      email: contact.email,
      date: contact.date,
    }),
  });
  return response.ok;
}

export async function postBooking(Reservation: Reservation) {
  const response = await fetch(API_URL + "reservations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      eventId: Reservation.eventId,
      name: Reservation.name,
      date: Reservation.date,
      email: Reservation.email,
      table: Reservation.table,
      guests: Reservation.guests,
      phone: Reservation.phone,
    }),
  });
  if (response.ok) {
    revalidatePath("/booktable");
  }

  return response.ok;
}
