import {data} from "../data/data.json";
import SuggestedUser from "./SuggestedUser";
function SuggestedSection() {
  return <div className="flex flex-col mt-5">
    <span className="font-bold">Suggested for you</span>
    <div className="mt-5 min-h-0 overflow-scroll">
      {data.unfollowed.map((user) => {
        return <SuggestedUser data={user} />
      })}
    </div>
  </div>
}

export default SuggestedSection;