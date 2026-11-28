import { IoMdNotificationsOutline } from "react-icons/io";

function Header() {
  return <header className="p-4 flex justify-between items-center bg-[#5376df] text-white">
    <span id="app-name" className="black-ops-one-regular italic text-3xl">mingler</span>
    <button className="cursor-pointer"><IoMdNotificationsOutline className="text-3xl" /></button>
  </header>
}

export default Header;