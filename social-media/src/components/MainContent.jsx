import Post from "./Post";
import StorySection from "./StorySection";
import { data } from "../data/data.json";

function MainContent() {
  return (
    <div className="relative flex flex-col w-[calc((7*20+6*3)*var(--spacing))] min-h-0 p-2">
      <div className="flex flex-col flex-1 min-h-0">
        <StorySection />
        <div className="flex-1 overflow-scroll">
          {data.followed.map((user, index) => {
            return (
              <Post
                key={user.id ?? index}
                user={user}
                post={data.images[index]}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default MainContent;
