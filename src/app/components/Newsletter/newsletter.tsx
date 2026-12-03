"use client";
import type { SubmitEvent } from "react";
import { NewsletterForms } from "@/app/formSchema/zodSchema";
import { email } from "zod";
import { useState } from "react";
import Button from "@/app/components/buttons/Button";
import { postNewsletters } from "@/app/actions/actions";

export default function NewsLetter() {
  const [emailErrors, setEmailErrors] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  async function handleSumit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const form = event.currentTarget;
    const result = NewsletterForms.safeParse({
      email: formData.get("email"),
    });

    if (!result.success) {
      const emailErrors = result.error.issues
        .filter((issue) => issue.path[0] === "email")
        .map((issue) => issue.message);

      setEmailErrors(emailErrors);
      // console.log("Error:", result.error.issues[0]?.message);
      return;
    }

    {
      emailErrors.map((error, index) => (
        <p key={index} className="text-red-400 text-sm">
          {error}
        </p>
      ));
    }

    setEmailErrors([]);
    // console.log("Zod resultat:", result.data.email);
    // console.log("Email", Object.fromEntries(newsletterForms.entries()));

    const ok = await postNewsletters(result.data.email);
    setMessage(
      ok
        ? "You're subscribed!"
        : "Could not subscribe (maybe already signed up).",
    );
    if (ok) form.reset();
  }

  return (
    <section
      className=" bg-black bg-cover bg-center px-6 py-6
     g-6 flex flex-col items-center"
    >
      <div className="min-h-10 pt-1 flex flex-col text-center g-10">
        <div className="">
          <h2 className="text-2xl"> Want the latest night club news</h2>
          <h3 className="text-sm mt-3 max-w-xs md:max-w-none mx-auto">
            Subscribe to our newsletter and never miss an{" "}
            <span className="text-(--pink)">Event </span>
          </h3>
        </div>
      </div>

      <form
        onSubmit={handleSumit}
        noValidate
        className=" mx-auto w-fit  flex-col p-10"
      >
        <article className=" flex md:flex-row flex-col md:gap-7 gap-2 justify-center">
          <input
            type="email"
            name="email"
            placeholder="Enter Your Email"
            aria-label="Your Email"
            className="  w-80 border-b-2 border-0 indent-3 placeholder:text-(--white)  md:w-120 "
          />

          <div className="mx-auto mt-3 :mx-0">
            <Button text="Subscribe" />
          </div>
        </article>
        <div className="@3xl:pt-1 ">
          {emailErrors && (
            <p className="text-red-400 text-sm"> {emailErrors}</p>
          )}
          {message && <p className="text-xl text-(--pink)">{message}</p>}
        </div>
      </form>
    </section>
  );
}
