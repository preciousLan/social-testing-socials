import Image from "next/image";
import React from "react";

const PostHeader = () => {
  return (
    <div  className="mt-7 px-3">
      <div className="flex gap-5 items-center">
        <Image
          src="/imageprofile.png"
          alt="profile-img"
          width={40}
          height={40}
          className="rounded-full w-11 h-11"
        />

        <div className="flex flex-col gap-3 ">
          <div className="flex gap-1">
            <span className="truncate  max-w-[60px] min-[400px]:max-w-[100px] min-[500]:max-w-[140px]
            sm:max-w-[160px] font-black">Guest</span>
            <span className="truncate  max-w-[60px] min-[400px]:max-w-[100px] min-[500]:max-w-[140px]
            sm:max-w-[160px] text-gray-500"> @Guest1233333</span>
            <span className="text-gray-500 ">.</span>
            <span className="text-gray-500 truncate  max-w-[60px] min-[400px]:max-w-[100px] min-[500]:max-w-[140px]
            sm:max-w-[160px]"> 2 minutes ago</span>
          </div>
          <p> Post tests</p>
        </div>
      </div>
    </div>
  );
};

export default PostHeader;
