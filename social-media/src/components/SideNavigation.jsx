import { GrHomeRounded } from "react-icons/gr";
import { MdOutlineExplore } from "react-icons/md";
import { IoIosAddCircleOutline } from "react-icons/io";
import { LuMessageSquareText } from "react-icons/lu";
import { VscAccount } from "react-icons/vsc";
function SideNavigation() {
  const nav = [{ label: "Home", path: "/", icon: <GrHomeRounded /> },
  { label: "Explore", path: "/explore", icon: <MdOutlineExplore /> },
  { label: "Upload", path: "/upload", icon: <IoIosAddCircleOutline /> },
  { label: "Messages", path: "/messages", icon: <LuMessageSquareText /> },
  { label: "Account", path: "/account", icon: <VscAccount /> }];
  return <div className="flex flex-col p-3 gap-6 shadow-[5px_0_20px] shadow-gray-400">
    {nav.map((navItem, index) => {
      return <a href={navItem.path} key={index} className="text-2xl px-5 py-2 rounded-2xl">{navItem.icon}</a>
    })}
  </div>
}

export default SideNavigation;