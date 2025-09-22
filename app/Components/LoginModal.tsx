"use client";
import React, { useEffect, useState } from "react";
import Modal from "@mui/material/Modal";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/Redux/store";
import { CloseLoginModal, OpenLoginModal } from "@/Redux/ModalSlice";
import {  EyeClosed, EyeIcon } from "lucide-react";
import {  XMarkIcon } from "@heroicons/react/20/solid";

const LoginModal = () => {
  const isOpen = useSelector((state: RootState) => state.modals.LoginModal);
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <>
      <button
        className=" p-3 bg-background rounded-full px-5 w-full font-bold hover:bg-gray-100 transition hover:-translate-y-0.5"
        onClick={() => dispatch(OpenLoginModal())}
      >
        Login
      </button>
      <Modal
        open={isOpen}
        onClose={() => {}}
        className="flex items-center justify-center"
      >
        <div className=" w-[400px] px-5 py-10 bg-white outline-none flex flex-col justify-center items-center gap-7 rounded-xl relative">
          <div
            className="absolute top-4 left-3 hover:bg-red-500 hover:text-background rounded-full transition"
            onClick={() => dispatch(CloseLoginModal())}
          >
            <XMarkIcon className="w-7 h-7 " />
          </div>
          <Image
            src="/profile-pic.png"
            alt="profile-pic"
            width={150}
            height={150}
            className="w-30 h-30"
          />
          <input
            type="email"
            placeholder="Enter your Email"
            className="bg-gray-100 w-full p-3 outline-none"
          />
          <div className="w-full relative">
            
            <input
              type={showPassword? "text" : "password"}
              placeholder="Enter your Password"
              className="bg-gray-100 w-full p-3 pe-15 outline-none "
            />
            <div
              className="absolute right-4 top-3  "
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeIcon/> : <EyeClosed />}
            </div>
          </div>

          <button
            className="bg-green-700 w-full rounded-full p-3 text-background text-lg font-bold hover:-translate-y-0.5
           hover:bg-green-800 transition"
          >
            {" "}
            Login
          </button>
          <span>OR</span>
          <button
            className="bg-green-700 w-full rounded-full p-3 text-background text-lg font-bold hover:-translate-y-0.5
           hover:bg-green-800 transition"
          >
            {" "}
            Login as Guest
          </button>
        </div>
      </Modal>
    </>
  );
};

export default LoginModal;
