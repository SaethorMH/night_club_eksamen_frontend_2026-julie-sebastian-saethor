import Image from "next/image";
import SectionTitle from "../global/SectionTitle";
const Images=[
 "/assets/content/blog_full1.jpg", 
 "/assets/content/blog_full2.jpg", 
 "/assets/content/blog_full3.jpg", 
]




export default function RecentBlogMobile(){
     return (
       <article className="@container">
         <div className="@3xl:hidden">
           <SectionTitle title="Recent blog " />
         </div>
         {Images.map((i) => (
           <section key={i} className="text-start mx-25  @3xl:hidden">
             <Image key={i} src={i} width={352} height={246} alt="blog " className=" object-cover mx-auto mt-5" />
             <div className="max-inline-sm">
               <h2>more than 20 yea...</h2>
               <p className="mt-2 text-(--pink)">BY: Admin / 3 Comments / 16 Nov 2018</p>
               <p className="text-xs mt-3">It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout</p>
             </div>
           </section>
         ))}
       </article>
     );
}