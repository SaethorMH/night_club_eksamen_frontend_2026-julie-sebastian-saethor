"use client";
import type { SubmitEvent } from "react";
import Button from "@/app/components/buttons/Button";
import { postComment } from "@/app/actions/actions";
import { InfoForms } from "@/app/formSchema/formSchema";

// const formData = new FormData(Comment.currentTarget);
// const result = InfoForms.safeParse({
//   name: formData.get("name"),
//   email: formData.get("email"),
// });
// if (!result.success) {
//   const nameErrors = result.error.issues.filter((issue) => issue.path[0] === "name").map((issue) => issue.message);
//   const emailErrors = result.error.issues.filter((issue) => issue.path[0] === "email").map((issue) => issue.message);

//   setNameErrors(nameErrors);
//   setEmailErrors(emailErrors);

//   console.log("Error:", result.error.issues[0]?.message);

//   return;
// }

// {
//   nameErrors.map((error, index) => (
//     <p key={index} className="text-red-400 text-sm">
//       {error}
//     </p>
//   ));
// }
// {
//   emailErrors.map((error, index) => (
//     <p key={index} className="text-red-400 text-sm">
//       {error}
//     </p>
//   ));
// }

// setNameErrors([]);
// setEmailErrors([]);

export interface comment {
  name: string;
  eventId: number;
  content: string;
  date: string;
}
type Props = {
  id: number;
};

export default function CommentsForm({ id }: Props) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    console.log("Comment data", Object.fromEntries(formData.entries()));

    const newComment: comment = {
      name: formData.get("name") as string,
      eventId: id,
      content: formData.get("content") as string,
      date: Date(),
    };
    postComment(newComment);
 
 
 
  }

  return (
    <section className="col-[content] py-20">
      <form onSubmit={handleSubmit} noValidate>
        <div className="grid grid-cols-2 gap-4 ">
          <input type="text" name="name" placeholder="Your Name" aria-label="Your Name" className="input " />
     {/* {nameErrors && <p className="text-red-400 text-sm"> {nameErrors}</p>} */}

          <input type="email" name="email" placeholder="Your Email" aria-label="Your Email" className="input" />
 {/* {emailErrors && <p className="text-red-400 text-sm"> {emailErrors}</p>} */}
          <textarea name="content" placeholder="Your Comments" className="h-30 col-span-2 input" aria-label="Your Comments" />
        </div>

        <div className="mt-4 flex justify-end">
             {/* {message && <p className="text-sm">{message}</p>} */}
          {/* <button
            type="submit"
            className=" border-y uppercase px-8 py-3 text-sm text-(--white)"
          >
            Submit
          </button> */}
          <Button text="Submit" />
        </div>
      </form>
    </section>
  );
}
