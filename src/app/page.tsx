import Hero from "./components/Hero/Hero";
import Section1 from "./components/Section1/section1";
import Section2 from "./components/Section2/section2";
import Section3 from "./components/Section3/section3";
import Section6 from "./components/Section6/Section6";
import Section5 from "./components/Section5/Section5";
import NewsLetter from "./components/Newsletter/newsletter";
import Section4 from "./components/Section4/Section4";
import RecentBlogMobile from "./components/Recentblogmobile/RecentBlogMobile";
export default async function Home() {
  await new Promise((r) => setTimeout(r, 1000));
  return (
    <>
      <Hero />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
      <Section5  />
      <Section6 />
      <RecentBlogMobile />
      <NewsLetter />
    </>
  );
}
