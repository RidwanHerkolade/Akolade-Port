import type { Metadata } from "next";
import {  Monda, Sora, Dancing_Script} from "next/font/google";
import Nav from "@/Component/Global/Nav";
import RiotBubbles from "@/Component/Bubble/Bubbling";
import Footer from "@/Component/Global/Footer";
import "./globals.css";
import BackgroundBubbles from "@/Component/Bubble/Bubbling";

const monda = Monda({
  variable: "--font-monda",
  subsets: ["latin"],
});
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});
const cursive = Dancing_Script({
   variable: "--font-cursive",
   subsets: ["latin"],
    weight: ["400", "500", "600", "700"]

})
export const metadata: Metadata = {
  title: "Ridwan Akolade",
  icons: {
    icon: "/img/pp.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={` ${monda.variable} ${cursive.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        
        <Nav />
        <RiotBubbles/>
        <main className="pt-20">
          {children}
          {/* <ToastContainer
        position="top-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="dark"
        toastClassName="!rounded-2xl !border !border-[#2a2235] !bg-[#140c1c] !text-white !shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
        bodyClassName="!text-sm !font-medium"
        progressClassName="!bg-[#8750f7]"
      /> */}
        </main>
        <Footer/>
      </body>
    </html>
  );
}
