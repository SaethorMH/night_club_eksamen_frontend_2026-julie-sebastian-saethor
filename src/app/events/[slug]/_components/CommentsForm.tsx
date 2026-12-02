"use client";
import { useState, type SubmitEvent } from "react";
import Button from "@/app/components/buttons/Button";
import { postComment } from "@/app/actions/actions";
import { InfoForms } from "@/app/formSchema/formSchema";
import { CommentForms } from "@/app/formSchema/formSchema";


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

export default function CommentsForm({ id}: Props) {
  const [nameErrors, setNameErrors] = useState<string[]>([]);
 const [emailErrors, setEmailErrors] = useState<string[]>([]);
 const [CommentErrors, setCommentErrors] = useState<string[]>([]);
 const [Message, setMessage] = useState<string>("");
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;

const formData = new FormData(event.currentTarget);
const result = CommentForms.safeParse({
  name: formData.get("name"),
  email: formData.get("email"),
  comment: formData.get("content"),
});
 if(!result.success) {
  setNameErrors(
    result.error.issues
  .filter((issue) =>issue.path[0] ==="name")
  .map((issue) => issue.message)
   
  )
 setEmailErrors(
  result.error.issues
  .filter((issue) => issue.path[0] ==="email")
  .map((issue) => issue.message)
 )
setCommentErrors(
  result.error.issues
  .filter((issue) => issue.path[0] ==="comment")
  .map((issue) => issue.message)
)
 return;
}  
     setNameErrors([]);
     setEmailErrors([]);
     setCommentErrors([]);
    
    console.log("Comment data", Object.fromEntries(formData.entries()));

    const newComment: comment = {
      name: formData.get("name") as string,
      eventId: id,
      content: formData.get("content") as string,
      date: Date(),
    };
    

    postComment(newComment).then((ok) =>{
  if (ok) {
    form.reset();
     setMessage("Your comment was added!");
  } else{
    setMessage("Comment couldn't be added")
  }
  });

 
  }

  return (
    <section className="col-[content] py-20">
      <form onSubmit={handleSubmit} noValidate>
        <section className="grid grid-cols-2 gap-3">
          <div className="grid grid-cols-subgrid">
            <input type="text" name="name" placeholder="Your Name" aria-label="Your Name" className="input text-white" />
            {nameErrors && <p className="text-red-400 text-sm"> {nameErrors}</p>}
          </div>
          <div className=" grid grid-cols-subgrid">
            <input type="email" name="email" placeholder="Your Email" aria-label="Your Email" className="input text-white" />
            {emailErrors && <p className="text-red-400 text-sm"> {emailErrors}</p>}
          </div>
          <textarea name="content" placeholder="Your Comments" className="h-50 col-span-2 input text-white" aria-label="Your Comments" />
        </section>
      
          {CommentErrors && <p className="text-red-400 text-sm">{CommentErrors}</p>}
        
        
        
        
        <div className="mt-4 flex justify-end">
          {Message && <p className="text-xl flex-1 text-center text-(--pink) ">{Message}</p>}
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
