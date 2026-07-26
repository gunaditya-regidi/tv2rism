'use client'
import { signIn } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'
import SocialSignIn from '../SocialSignIn'
import Logo from '@/components/Layout/Header/Logo'
import Loader from '@/components/Common/Loader'

const Signin = () => {
  const router = useRouter()

  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    checkboxToggle: false,
  })
  const [loading, setLoading] = useState(false)

  return (
    <div className="max-w-md mx-auto my-12 glass-card rounded-[32px] p-8 sm:p-10 shadow-xl border border-[#E5E5EA]/80 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#007AFF] to-[#5856D6]" />
      
      <div className='mb-8 text-center mx-auto block max-w-[140px]'>
        <Logo />
      </div>

      <SocialSignIn />

      <span className="z-1 relative my-6 block text-center before:content-[''] before:absolute before:h-px before:w-[35%] before:bg-[#E5E5EA] before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-[35%] after:bg-[#E5E5EA] after:top-3 after:right-0">
        <span className='text-xs font-mono font-bold text-slate-400 relative z-10 inline-block px-3 bg-white/60 rounded-full border border-[#E5E5EA]'>
          OR REGISTERED LOGIN
        </span>
      </span>

      <form onSubmit={(e) => {
        e.preventDefault()
        setLoading(true)
        signIn('credentials', { ...loginData, redirect: false })
          .then((callback) => {
            if (callback?.error) {
              toast.error(callback?.error)
              console.log(callback?.error)
              setLoading(false)
              return
            }

            if (callback?.ok && !callback?.error) {
              toast.success('Successfully logged in')
              setLoading(false)
              router.push('/')
            }
          })
          .catch((error) => {
            toast.error(error.message)
            setLoading(false)
          })
      }}>
        <div className='mb-[18px]'>
          <input
            type='email'
            placeholder='Email Address'
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
            className='w-full rounded-xl border border-[#E5E5EA] bg-white/50 px-5 py-3 text-base text-[#1C1C1E] outline-none transition placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white'
          />
        </div>
        <div className='mb-[22px]'>
          <input
            type='password'
            placeholder='Password'
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            className='w-full rounded-xl border border-[#E5E5EA] bg-white/50 px-5 py-3 text-base text-[#1C1C1E] outline-none transition placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white'
          />
        </div>
        <div className='mb-6'>
          <button
            type='submit'
            className='w-full py-3.5 rounded-xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2'>
            <span>Sign In</span> {loading && <Loader />}
          </button>
        </div>
      </form>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-semibold mt-4 pt-4 border-t border-[#E5E5EA]/60">
        <Link
          href='/forgot-password'
          className='text-[#007AFF] hover:underline'>
          Forgot Password?
        </Link>
        <p className='text-slate-500'>
          Not a member yet?{' '}
          <Link href='/' className='text-[#007AFF] hover:underline font-bold'>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signin
