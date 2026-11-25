import Hero from "@/components/Hero";
import NewsLetter from "@/components/NewsLetter";
import PopularRooms from "@/components/PopularRooms";
import Testimonials from "@/components/Testimonials";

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
