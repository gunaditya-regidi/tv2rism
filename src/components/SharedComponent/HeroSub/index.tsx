import React, { FC } from 'react'

interface HeroSubProps {
  title: string
}

const HeroSub: FC<HeroSubProps> = ({ title }) => {
  return (
    <>
      <section className='py-24' style={{ background: 'linear-gradient(180deg, #fae4c1 0%, #f7eedf 100%)', borderBottom: '1.5px solid #ebd8be' }}>
        <div className='container px-4 mx-auto max-w-7xl'>
          <h2 
            className='md:text-56 text-36 font-bold text-center'
            style={{
              fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
              color: '#200700'
            }}
          >
            {title}
          </h2>
        </div>
      </section>
    </>
  )
}

export default HeroSub
