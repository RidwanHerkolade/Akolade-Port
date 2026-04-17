import Image from "next/image";
import Hero from "@/Component/Hero/Hero";
import About from "@/Component/About/About";
import ExperienceTabs from "@/Component/Experience/Experience";
import RecentWork from "@/Component/Project/Project";
import Contact from "@/Component/Contact/Contact";

export default async function Home() {
   await new Promise((resolve) => setTimeout(resolve, 2000));
  return (
    <main className="min-h-screen ">
        <div className="">
            <Hero/>
        </div>
        <About/>
        {/* <MyWork/> */}
        <ExperienceTabs/>
        <RecentWork/>
        <Contact/>
    </main>
   
  );
}

