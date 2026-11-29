'use client'
import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import Loader from '@/components/Common/Loader'
import Link from 'next/link'
import Image from 'next/image'

const ResetPassword = ({ token }: { token: string }) => {
  const [data, setData] = useState({
    newPassword: '',
    ReNewPassword: '',
  })
  const [loader, setLoader] = useState(false)

  const [user, setUser] = useState({
    email: '',
  })

  const router = useRouter()

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const res = await axios.post(`/api/forgot-password/verify-token`, {
          token,
        })

        if (res.status === 200) {
          setUser({
            email: res.data.email,
          })
        }
      } catch {
        toast.error('An error occurred. Please try again.')
        router.push('/forgot-password')
      }
    }

    verifyToken()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoader(true)

    if (data.newPassword === '') {
      toast.error('Please enter your password.')
      return
    }

    try {
      const res = await axios.post(`/api/forgot-password/update`, {
        email: user?.email,
        password: data.newPassword,
      })

      if (res.status === 200) {
        toast.success(res.data)
        setData({ newPassword: '', ReNewPassword: '' })
        router.push('/signin')
      }

      setLoader(false)
    } catch {
      toast.error('An error occurred. Please try again.')
      setLoader(false)
    }
  }

  return (
    <section className='py-14 lg:py-20' style={{ background: '#f7eedf' }}>
      <div className='container px-4'>
        <div className='-mx-4 flex flex-wrap'>
          <div className='w-full px-4'>
            <div
              className='relative mx-auto max-w-[525px] overflow-hidden rounded-3xl p-8 sm:p-12 md:p-[50px] shadow-xl text-center'
              style={{
                background: '#fdfaf3',
                border: '1.5px solid #ebd8be',
                boxShadow: '0 12px 36px rgba(70, 30, 5, 0.08)'
              }}>
              <div 
                className="absolute top-0 left-0 right-0 h-[3px]"
                style={{
                  background: 'linear-gradient(90deg, #caa051 0%, #8f4e15 100%)'
                }}
              />
              <div className='mb-10 text-center'>
                <Link href='/' className='mx-auto inline-block max-w-[160px]'>
                  <Image
                    src='/images/logo/logo.svg'
                    alt='logo'
                    width={140}
                    height={30}
                  />
                </Link>
              </div>

              <form onSubmit={handleSubmit}>
                <div className='mb-[22px]'>
                  <input
                    type='password'
                    placeholder='New Password'
                    name='newPassword'
                    value={data?.newPassword}
                    onChange={handleChange}
                    required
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
                    placeholder='Confirm Password'
                    name='ReNewPassword'
                    value={data?.ReNewPassword}
                    onChange={handleChange}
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
                  <button
                    type='submit'
                    className='flex w-full cursor-pointer items-center justify-center rounded-xl py-3.5 text-xs font-bold uppercase tracking-wider text-white transition shadow-md'
                    style={{
                      background: 'linear-gradient(180deg, #b86205 0%, #893d01 100%)',
                      border: '1.5px solid #fed777'
                    }}
                  >
                    Save Password {loader && <Loader />}
                  </button>
                </div>
              </form>

              <div>
                <span className='absolute right-1 top-1'>
                  <svg
                    width='40'
                    height='40'
                    viewBox='0 0 40 40'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'>
                    <circle
                      cx='1.39737'
                      cy='38.6026'
                      r='1.39737'
                      transform='rotate(-90 1.39737 38.6026)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='1.39737'
                      cy='1.99122'
                      r='1.39737'
                      transform='rotate(-90 1.39737 1.99122)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='13.6943'
                      cy='38.6026'
                      r='1.39737'
                      transform='rotate(-90 13.6943 38.6026)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='13.6943'
                      cy='1.99122'
                      r='1.39737'
                      transform='rotate(-90 13.6943 1.99122)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='25.9911'
                      cy='38.6026'
                      r='1.39737'
                      transform='rotate(-90 25.9911 38.6026)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='25.9911'
                      cy='1.99122'
                      r='1.39737'
                      transform='rotate(-90 25.9911 1.99122)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='38.288'
                      cy='38.6026'
                      r='1.39737'
                      transform='rotate(-90 38.288 38.6026)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='38.288'
                      cy='1.99122'
                      r='1.39737'
                      transform='rotate(-90 38.288 1.99122)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='1.39737'
                      cy='26.3057'
                      r='1.39737'
                      transform='rotate(-90 1.39737 26.3057)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='13.6943'
                      cy='26.3057'
                      r='1.39737'
                      transform='rotate(-90 13.6943 26.3057)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='25.9911'
                      cy='26.3057'
                      r='1.39737'
                      transform='rotate(-90 25.9911 26.3057)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='38.288'
                      cy='26.3057'
                      r='1.39737'
                      transform='rotate(-90 38.288 26.3057)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='1.39737'
                      cy='14.0086'
                      r='1.39737'
                      transform='rotate(-90 1.39737 14.0086)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='13.6943'
                      cy='14.0086'
                      r='1.39737'
                      transform='rotate(-90 13.6943 14.0086)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='25.9911'
                      cy='14.0086'
                      r='1.39737'
                      transform='rotate(-90 25.9911 14.0086)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='38.288'
                      cy='14.0086'
                      r='1.39737'
                      transform='rotate(-90 38.288 14.0086)'
                      fill='#3056D3'
                    />
                  </svg>
                </span>
                <span className='absolute bottom-1 left-1'>
                  <svg
                    width='29'
                    height='40'
                    viewBox='0 0 29 40'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'>
                    <circle
                      cx='2.288'
                      cy='25.9912'
                      r='1.39737'
                      transform='rotate(-90 2.288 25.9912)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='14.5849'
                      cy='25.9911'
                      r='1.39737'
                      transform='rotate(-90 14.5849 25.9911)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='26.7216'
                      cy='25.9911'
                      r='1.39737'
                      transform='rotate(-90 26.7216 25.9911)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='2.288'
                      cy='13.6944'
                      r='1.39737'
                      transform='rotate(-90 2.288 13.6944)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='14.5849'
                      cy='13.6943'
                      r='1.39737'
                      transform='rotate(-90 14.5849 13.6943)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='26.7216'
                      cy='13.6943'
                      r='1.39737'
                      transform='rotate(-90 26.7216 13.6943)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='2.288'
                      cy='38.0087'
                      r='1.39737'
                      transform='rotate(-90 2.288 38.0087)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='2.288'
                      cy='1.39739'
                      r='1.39737'
                      transform='rotate(-90 2.288 1.39739)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='14.5849'
                      cy='38.0089'
                      r='1.39737'
                      transform='rotate(-90 14.5849 38.0089)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='26.7216'
                      cy='38.0089'
                      r='1.39737'
                      transform='rotate(-90 26.7216 38.0089)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='14.5849'
                      cy='1.39761'
                      r='1.39737'
                      transform='rotate(-90 14.5849 1.39761)'
                      fill='#3056D3'
                    />
                    <circle
                      cx='26.7216'
                      cy='1.39761'
                      r='1.39737'
                      transform='rotate(-90 26.7216 1.39761)'
                      fill='#3056D3'
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ResetPassword
