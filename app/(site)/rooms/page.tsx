import Heading from "@/components/Heading";
import { roomsData } from "@/public/assets";
import RoomCard from "@/components/RoomCard";
function Rooms() {
  return (
    <main className="py-16">
      <div className="container mx-auto px-8 grid grid-col-1 md:grid-col-2 lg:grid-col-3 xl:grid-col-4 gap-4">
        <Heading heading="Rooms" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4  w-full">
          {roomsData.map((item, index) => (
            <RoomCard room={item} key={index} />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Rooms;
