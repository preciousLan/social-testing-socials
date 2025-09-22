import Image from "next/image";
import PostInput from "./Components/PostInput";
import Posts from "./Components/Posts";
import SignupPrompt from "./Components/SignupPrompt";

export default function Home() {
  return (
    <div className=" w-full h-screen flex  justify-center py-4 cursor-pointer">
      <div className=" md:border rounded-[4px]  w-full max-w-[700px] flex   flex-col  relative ">
        <div className="flex items-center justify-between px-5 mt-5">
          <div className="text-center text-3xl mb-5  mt-3 bg-gradient-to-r from-red-500 to-yellow-500 bg-clip-text text-transparent font-bold">
            Welcome to Socials
          </div>

          <div className="hover:bg-gray-400/50 flex gap-3 items-center rounded-full px-4 py-2 pe-5 transition duration-200">
            <div>
              <Image
                src="/profile-pic.png"
                alt="profile-image"
                width={40}
                height={40}
                className="w-9 h-9 bg-background rounded-full "
              />
            </div>
            <div>
              <p className="font-bold">name </p>
              <p> @username</p>
            </div>
          </div>
        </div>
        <PostInput />
        <Posts />

        <SignupPrompt />
      </div>
    </div>
  );
}
