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
    <div className="max-w-md mx-auto my-12 glass-card rounded-[32px] p-8 sm:p-10 shadow-xl border border-[#E5E5EA]/80 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#007AFF] to-[#5856D6]" />

      <div className='mb-8 text-center mx-auto block max-w-[140px]'>
        <Logo />
      </div>

      <SocialSignUp />

      <span className="z-1 relative my-6 block text-center before:content-[''] before:absolute before:h-px before:w-[35%] before:bg-[#E5E5EA] before:left-0 before:top-3 after:content-[''] after:absolute after:h-px after:w-[35%] after:bg-[#E5E5EA] after:top-3 after:right-0">
        <span className='text-xs font-mono font-bold text-slate-400 relative z-10 inline-block px-3 bg-white/60 rounded-full border border-[#E5E5EA]'>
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
            className='w-full rounded-xl border border-[#E5E5EA] bg-white/50 px-5 py-3 text-base text-[#1C1C1E] outline-none transition placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white'
          />
        </div>
        <div>
          <input
            type='email'
            placeholder='Email Address'
            name='email'
            required
            className='w-full rounded-xl border border-[#E5E5EA] bg-white/50 px-5 py-3 text-base text-[#1C1C1E] outline-none transition placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white'
          />
        </div>
        <div>
          <input
            type='password'
            placeholder='Password'
            name='password'
            required
            className='w-full rounded-xl border border-[#E5E5EA] bg-white/50 px-5 py-3 text-base text-[#1C1C1E] outline-none transition placeholder:text-slate-400 focus:border-[#007AFF] focus:bg-white'
          />
        </div>
        <div className='mb-6'>
          <button
            type='submit'
            className='w-full py-3.5 rounded-xl bg-gradient-to-r from-[#007AFF] to-[#5856D6] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2'>
            <span>Sign Up</span> {loading && <Loader />}
          </button>
        </div>
      </form>

      <div className="flex flex-col gap-3 text-xs font-semibold mt-4 pt-4 border-t border-[#E5E5EA]/60 text-slate-500">
        <p>
          By creating an account you agree with our{' '}
          <Link href='/' className='text-[#007AFF] hover:underline'>
            Privacy Policy
          </Link>
        </p>

        <p>
          Already have an account?{' '}
          <Link href='/signin' className='text-[#007AFF] hover:underline font-bold'>
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp
