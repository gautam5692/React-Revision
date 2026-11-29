function SuggestedUser({data}) {
  return <div className="flex items-center gap-5 p-3 rounded-lg hover:bg-gray-100 cursor-pointer">
    <div className="w-10 h-10 rounded-lg overflow-hidden">
      <img src={data.avatar} alt="user_img" />
    </div>
    <span>{data.name}</span>
  </div>
}

export default SuggestedUser;