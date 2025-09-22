import React from "react";
import PostHeader from "./PostHeader";
import {
  ArrowUpTrayIcon,
  ChartBarIcon,
  ChatBubbleOvalLeftEllipsisIcon,
  HeartIcon,
} from "@heroicons/react/20/solid";

const Posts = () => {
  return (
    <div>
      <PostHeader />

      <div className="flex mt-6 gap-4 justify-evenly mr-[70px]">
        <ChatBubbleOvalLeftEllipsisIcon className="w-7 hover:text-green-900 text-green-600 transition duration-200" />
        <HeartIcon className="w-7 text-green-600  hover:text-green-900 transition  duration-200" />
        <ChartBarIcon className="w-7 text-green-600 hover:text-green-900 transition  duration-200" />
        <ArrowUpTrayIcon className="w-7 text-green-600 hover:text-green-900 transition  duration-200" />
      </div>
    </div>
  );
};

export default Posts;
