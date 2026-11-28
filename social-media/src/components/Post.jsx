import { FaRegComment, FaRegHeart } from "react-icons/fa6";
import { RiShareForwardLine } from "react-icons/ri";

function Post({ user, post }) {
  return (
    <div className="w-4/5 mx-auto mb-10 mt-6">
      <div className="flex items-center">
        <div className="h-10 w-10 rounded-lg overflow-hidden">
          <img src={user.avatar} alt="avatar" className="w-full" />
        </div>
        <div className="flex flex-col ml-4">
          <span className="font-extrabold">{user.name}</span>
          <span className="text-sm">{user.role}</span>
        </div>
      </div>
      <div className="w-full py-5">
        <img src={post.url} alt="post" className="w-full rounded-md" />
      </div>
      <div className="px-3">
        <div className="text-2xl flex items-center gap-2">
          <FaRegHeart />
          <span className="text-lg">{Math.round(Math.random() * 100)}</span>
          <FaRegComment />
          <span className="text-lg">{Math.round(Math.random() * 100)}</span>
          <RiShareForwardLine />
          <span className="text-lg">{Math.round(Math.random() * 100)}</span>
        </div>
          <div>{post.title}</div>
      </div>
    </div>
  );
}

export default Post;
