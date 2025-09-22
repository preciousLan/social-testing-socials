import Image from "next/image";
import React from "react";

const PostInput = () => {
  return (
    <div className=" border border-green-300 px-3 mt-4 flex flex-col justify-center pb-5">
      <div className="mt-10 flex gap-8 items-center">
        <Image src="/globe.svg" alt="profile-img" width={50} height={50} />

        <textarea
          placeholder="Enter post"
          className="outline-none w-full ps-2 pt-3 resize-none"
        />
      </div>

      <div className="flex justify-center">
        <button className="bg-green-700 text-white p-2 rounded-full mt-10 hover:bg-green-900 w-full transition duration-500 ease-in-out">
          {" "}
          Send Posts
        </button>
      </div>
    </div>
  );
};

export default PostInput;
