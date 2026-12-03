import * as v from "valibot";

export const InfoForms = v.object({
  name: v.pipe(v.string(), v.minLength(2, "Please enter your name")),
  email: v.pipe(v.string(), v.email("Please enter a valid email address")),
  table: v.picklist(["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15"], "Choose a table"),

  guests: v.pipe(v.string(), v.trim(), v.nonEmpty("Please enter a number"), v.toNumber("Please enter a number"), v.integer("Please enter a whole number"), v.minValue(1, "There must be at least 1 guest"), v.maxValue(8, "For parties above 8, please contact info@nightclub.com")),
  
  phone: v.pipe(v.string(), v.trim(), v.minLength(8, "Use a phone number, at least 8 digits"), v.regex(/^[0-9]+$/, "Use only numbers")),
  eventId: v.number(),
});


// AI er blevet brugt til at rette et par fejl i at overførlsen i syntaksten fra Zod til Valibot, og stavefejl i beskederne.   