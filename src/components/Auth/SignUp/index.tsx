'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import SocialSignUp from '../SocialSignUp'
import Logo from '@/components/Layout/Header/Logo'
import { useState } from 'react'
import Loader from '@/components/Common/Loader'

const SignUp = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    setLoading(true)
    const data = new FormData(e.currentTarget)
    const value = Object.fromEntries(data.entries())
    const finalData = { ...value }

    fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(finalData),
    })
      .then((res) => res.json())
      .then(() => {
        toast.success('Successfully registered')
        setLoading(false)
        router.push('/signin')
      })
      .catch((err) => {
        toast.error(err.message)
        setLoading(false)
      })
  }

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

      <SocialSignUp />

      <span className="z-1 relative my-6 block text-center before:content-[''] before:absolute before:h-px before:w-[32%] before:bg-[#ebd8be] before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-[32%] after:bg-[#ebd8be] after:top-3 after:right-0">
        <span 
          className='text-xs font-mono font-bold relative z-10 inline-block px-3 py-1 rounded-full'
          style={{
            background: '#fae4c1',
            border: '1px solid #eccfb0',
            color: '#7b3203'
          }}
        >
          OR NEW ACCOUNT
        </span>
      </span>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <input
            type='text'
            placeholder='Full Name'
            name='name'
            required
            className='w-full rounded-xl px-5 py-3 text-base outline-none transition font-medium'
            style={{
              background: '#ffffff',
              border: '1.5px solid #ecd8bd',
              color: '#381306'
            }}
          />
        </div>
        <div>
          <input
            type='email'
            placeholder='Email Address'
            name='email'
            required
            className='w-full rounded-xl px-5 py-3 text-base outline-none transition font-medium'
            style={{
              background: '#ffffff',
              border: '1.5px solid #ecd8bd',
              color: '#381306'
            }}
          />
        </div>
        <div>
          <input
            type='password'
            placeholder='Password'
            name='password'
            required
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
            <span>Sign Up</span> {loading && <Loader />}
          </button>
        </div>
      </form>

      <div 
        className="flex flex-col gap-3 text-xs font-semibold mt-4 pt-4"
        style={{ borderTop: '1px solid #ebd8be', color: '#552003' }}
      >
        <p>
          By creating an account you agree with our{' '}
          <Link href='/' className='hover:underline font-bold' style={{ color: '#8f4e15' }}>
            Privacy Policy
          </Link>
        </p>

        <p>
          Already have an account?{' '}
          <Link href='/signin' className='hover:underline font-bold' style={{ color: '#8f4e15' }}>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp
