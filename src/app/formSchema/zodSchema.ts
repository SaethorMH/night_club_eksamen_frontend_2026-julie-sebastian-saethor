import * as z from "zod";

export const ContactForms = z.object({
  name: z
    .string()
    .trim()
    .regex(/^[\p{L} ]+$/u, "Use only letters and spaces. ")
    .min(2, "Use at least 2 letters."),
  email: z.email("Please enter a valid email address. "),
});

export const NewsletterForms = z.object({
  email: z.email("Please enter a valid email address. "),
});

export const CommentForms = z.object({
  name: z
    .string()
    .trim()
    .regex(/^[\p{L} ]+$/u, "Use only letters and spaces. ")
    .min(2, "Use at least 2 letters."),
    
  email: z.email("Please enter a valid email address. "),
  comment: z.string()
  .trim()
  .min(1, "Comments cannot be empty. ")

});

