"use client";
import { OpenSignUpModal, CloseSignUpModal } from "@/Redux/ModalSlice";
import { RootState } from "@/Redux/store";
import { XMarkIcon } from "@heroicons/react/20/solid";
import { Modal } from "@mui/material";
import { EyeClosed, EyeIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const SignUpModal = () => {
  const isOpen = useSelector((state: RootState) => state.modals.SignUpModal);
  const dispatch = useDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(()=>{console.log(email)},[email])

  return (
    <>
      <button
        className=" p-3 border-background border-2 text-background rounded-full px-5 w-full font-bold hover:-translate-y-0.5 "
        onClick={() => dispatch(OpenSignUpModal())}
      >
        Signup
      </button>

      <Modal
        open={isOpen}
        onClose={() => {}}
        className="flex items-center justify-center"
      >
        <div className=" w-[400px]  py-15 px-5 bg-white outline-none flex flex-col justify-center items-center gap-7 rounded-xl relative">
          <div
            className="absolute top-4 left-3 hover:bg-red-500 hover:text-background rounded-full transition"
            onClick={() => dispatch(CloseSignUpModal())}
          >
            <XMarkIcon className="w-7 h-7 " />
          </div>

          <input
            type="email"
            placeholder="Enter your Email"
            className="bg-gray-100 w-full p-3 outline-none"
            value={email}
            onChange={(e)=> setEmail(e.target.value)}
          />
          <div className="w-full relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              className="bg-gray-100 w-full p-3 pe-15 outline-none"
              value={password}
              onChange={(e)=> setPassword(e.target.value)}
            />
            <div
              className="absolute right-4 top-3  "
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeIcon /> : <EyeClosed />}
            </div>
          </div>

          <button
            className="bg-green-700 w-full rounded-full p-3 text-background text-lg font-bold hover:-translate-y-0.5
           hover:bg-green-800 transition"
          >
            {" "}
            SignUp
          </button>
          <span> OR</span>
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

export default SignUpModal;
