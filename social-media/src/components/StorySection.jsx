import StoryComp from "./StoryComp";
import { data } from "../data/data.json";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

function StorySection() {
  return (
    <div className="relative flex justify-center items-center w-[calc((7*20+6*3)*var(--spacing))] pb-4">
      <div className="p-1 absolute left-2 bg-[#bfbdbd] cursor-pointer rounded-full">
        <MdChevronLeft className="text-sm" />
      </div>
      <div className="p-1 absolute right-2 bg-[#bfbdbd] cursor-pointer rounded-full">
        <MdChevronRight className="text-sm" />
      </div>
      <div className="flex overflow-auto w-full gap-3 items-center scrollbar-none">
        {data.followed.map((user) => {
          return <StoryComp key={user.id} avatar={user.avatar} />;
        })}
      </div>
    </div>
  );
}

export default StorySection;
