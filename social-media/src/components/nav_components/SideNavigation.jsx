function SideNavigation() {
  const nav = [{ label: "Home", path: "/" },
  { label: "Explore", path: "/explore" },
  { label: "Upload", path: "/upload" },
  { label: "Messages", path: "/messages" },
  { label: "Account", path: "/account" }];
  return <div className="flex flex-col p-2 gap-2 w-1/5 shadow-[5px_0_20px] shadow-gray-400">
    {nav.map((navItem, index) => {
      return <a href={navItem.path} key={index} className=" shadow shadow-gray-400 p-5 rounded-2xl">{navItem.label}</a>
    })}
  </div>
}

export default SideNavigation;