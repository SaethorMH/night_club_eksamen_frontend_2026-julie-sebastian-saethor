import * as v from "valibot";
import { date } from "zod";

export const InfoForms = v.object({
  name: v.pipe(v.string(), v.minLength(2, "Please enter your name")),
  email: v.pipe(v.string(), v.minLength(2, "Please enter a valid email address")),
  table: v.picklist(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"], "Choose a table"),
  guests: v.pipe(v.string(), v.trim(), v.nonEmpty("Please enter a number"), v.toNumber("Please enter a number"), v.integer("Please enter a whole number"), v.minValue(1, "There must be at least 1 guest"), v.maxValue(8, "For parties above 8, please contact info@nightclub.com")),
  phone: v.pipe(v.string(), v.trim(), v.minLength(8, "Use a phone number, at least 8 digits"), v.regex(/^[0-9]+$/, "Use only numbers")),
  eventId: v.number(),
});

// .string(),
// .regex(/^[\p{L} ]+$/u, "Use only letters and spaces. "),
// .min(2, "Use at least 2 letters."),

//   email: v.pipe(
//     v.string(),
//     v.minLength("Please enter a valid email address")
//   )
//    v.email("Please enter a valid email address"),

//   guests: v.coerce.number().int("Please enter a whole number.").min(1, "There must be at least 1 guest"),
//   phone: v.string().trim().min(8, "Use a phone number, at least 8 digits"),
//   // date: z.iso.date(),
//   eventId: v.number(),
// });
