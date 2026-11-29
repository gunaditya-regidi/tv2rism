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
    <div 
      className="max-w-md mx-auto my-12 rounded-[32px] p-8 sm:p-10 shadow-xl relative overflow-hidden"
      style={{
        background: '#fdfaf3',
        border: '1.5px solid #ebd8be',
        boxShadow: '0 12px 36px rgba(70, 30, 5, 0.08)'
      }}
    >
      <div 
        className="absolute top-0 left-0 right-0 h-[3px]"
        style={{
          background: 'linear-gradient(90deg, #caa051 0%, #8f4e15 100%)'
        }}
      />
      
      <div className='mb-8 text-center mx-auto block max-w-[140px]'>
        <Logo />
      </div>

      <SocialSignIn />

      <span className="z-1 relative my-6 block text-center before:content-[''] before:absolute before:h-px before:w-[32%] before:bg-[#ebd8be] before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-[32%] after:bg-[#ebd8be] after:top-3 after:right-0">
        <span 
          className='text-xs font-mono font-bold relative z-10 inline-block px-3 py-1 rounded-full'
          style={{
            background: '#fae4c1',
            border: '1px solid #eccfb0',
            color: '#7b3203'
          }}
        >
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
            className='w-full rounded-xl px-5 py-3 text-base outline-none transition font-medium'
            style={{
              background: '#ffffff',
              border: '1.5px solid #ecd8bd',
              color: '#381306'
            }}
          />
        </div>
        <div className='mb-[22px]'>
          <input
            type='password'
            placeholder='Password'
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
            className='w-full rounded-xl px-5 py-3 text-base outline-none transition font-medium'
            style={{
              background: '#ffffff',
              border: '1.5px solid #ecd8bd',
              color: '#381306'
            }}
          />
        </div>
        <div className='mb-6'>
          <button
            type='submit'
            className='w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer'
            style={{
              background: 'linear-gradient(180deg, #b86205 0%, #893d01 100%)',
              border: '1.5px solid #fed777',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(125, 53, 0, 0.35)'
            }}
          >
            <span>Sign In</span> {loading && <Loader />}
          </button>
        </div>
      </form>

      <div 
        className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs font-semibold mt-4 pt-4"
        style={{ borderTop: '1px solid #ebd8be' }}
      >
        <Link
          href='/forgot-password'
          className='hover:underline font-bold'
          style={{ color: '#8f4e15' }}
        >
          Forgot Password?
        </Link>
        <p style={{ color: '#552003' }}>
          Not a member yet?{' '}
          <Link href='/signup' className='hover:underline font-bold' style={{ color: '#8f4e15' }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signin
