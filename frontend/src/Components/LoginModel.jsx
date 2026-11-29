import React from 'react'
import {FiX} from "react-icons/fi"
import {easeOut, motion} from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import {auth ,provider } from '../utils/firebase';
import api from '../utils/axios';

const LoginModel = ({onClose, setUser}) => {

    const handleGoogleAuth = async()=>{
        try {
            const result = await signInWithPopup(auth, provider);
            const token = await result.user.getIdToken();

            const res = await api.post("/api/auth/login", {token})
            setUser(res?.data?.user)
            onClose()
        } catch (error) {
            console.log(error)
        }
    }

  return (
    <motion.div 
    initial={{y:0, opacity:0}}
    animate={{y:0, opacity:1}}
    transition={{delay:0.07, ease:easeOut}}
    className='fixed inset-0 z-50 flex justify-center
     items-center bg-black/50 backdrop-blur-md px-4'>
        <div
         className='relative w-full max-w-sm bg-[#0A00A0A]/80 backdrop-blur-2xl border border-white/10 rounded-2xl overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.25)] '>
            
            <div className='absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none ' />

            <div className='relative p-7'>
                <button 
                onClick={onClose}
                className='absolute top-4 right-4 text-white/30 hover:text-white transition-colors ' 
                >
                    <FiX size={16}/>
                </button>
                <h2 className='text-lg text-center font-bold text-white '>
                    Sign In  to {" "}
                     <span className='font-extrabold text-white text-lg tracking-tight'>FresherAi</span>
                </h2>
                <p className='text-white/45 text-center text-xs '>Continue Your AI interview journey</p>

                <div className='mt-7 '>
                    <motion.button
                    onClick={()=> handleGoogleAuth()}
                    whileHover={{scale:1.04}}
                    whileTap={{scale:0.97}}
                    className="w-full flex items-center justify-center gap-3 backdrop-blur-md py-3 rounded-xl border border-white/15 bg-white/10 hover:border-white/25 hover:bg-white/[0.14] shadow-inner transition-all ">
                        <FcGoogle  size={18} />
                        <span className='text-white font-medium text-sm '>Continue with Google</span>
                    </motion.button>
                </div>
            </div>

            <div className='text-center relative border-t border-white/10 bg-black/30 p-4 '>
                <p className='text-white/30 text-sm '>
                    Secure Authentication by FireBase
                </p>
            </div>

        </div>
    </motion.div>
  )
}

export default LoginModel
