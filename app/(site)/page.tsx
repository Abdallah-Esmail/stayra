import Hero from "@/components/home/Hero";
import NewsLetter from "@/components/home/NewsLetter";
import PopularRooms from "@/components/home/PopularRooms";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <PopularRooms />
        <Testimonials />
        <NewsLetter />
      </main>
    </>
  );
}
