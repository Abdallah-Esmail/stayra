import { roomsData } from "@/public/assets";
import RoomCard from "./RoomCard";
import Heading from "@/components/Heading";

const PopularRooms = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-8">
        <Heading
          heading="Popular Rooms"
          text="Explore our top-rated rooms, loved by guests for comfort and location."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4  w-full">
          {roomsData.map((room, index) => (
            <RoomCard room={room} key={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularRooms;
