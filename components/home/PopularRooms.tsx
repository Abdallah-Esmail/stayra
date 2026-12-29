import Heading from "@/components/Heading";
import RoomsContent from "@/components/rooms/RoomsContent";

const PopularRooms = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-8">
        <Heading
          heading="Popular Rooms"
          text="Explore our top-rated rooms, loved by guests for comfort and location."
        />
        <RoomsContent />
      </div>
    </section>
  );
};

export default PopularRooms;
