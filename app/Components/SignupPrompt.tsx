import React from 'react'
import LoginModal from './LoginModal'
import SignUpModal from './SignUpModal'

const SignupPrompt = () => {
  return (
   <div className="absolute bottom-0 left-0 bg-red-500 w-full h-[200px] px-3 flex flex-col gap-3 justify-center cursor-pointer z-1000 ">
    <p className="text-center text-background/90 text-xl "> Join Socials and connect with Friends and Family</p>
    <span className="text-center text-background/90">Login or SignUp to view posts</span>
    <div className="flex gap-3">
    <LoginModal/>
    <SignUpModal/>
    </div>
  </div>
  )
}

export default SignupPrompt