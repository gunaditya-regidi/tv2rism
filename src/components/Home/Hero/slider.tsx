import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import { pricedeta } from '@/app/api/data'
import Image from 'next/image'

const CardSlider = () => {
  const settings = {
    autoplay: true,
    dots: false,
    arrows: false,
    infinite: true,
    autoplaySpeed: 1500,
    speed: 300,
    slidesToShow: 4,
    slidesToScroll: 1,
    cssEase: 'ease-in-out',
    responsive: [
      {
        breakpoint: 479,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
    ],
  }
  return (
    <div className='lg:-mt-16 mt-16'>
      <Slider {...settings}>
        {pricedeta.map((item, index) => (
          <div key={index} className='pr-6'>
            <div className='rounded-xl overflow-hidden'>
              {/* Full width logo at top with white background */}
              <div className='w-full h-32 bg-white p-4 relative'>
                <Image
                  src={item.icon}
                  alt='icon'
                  fill
                  className='object-contain'
                />
              </div>
              
              {/* Title and subtitle with black to red gradient */}
              <div className='px-5 py-4 bg-gradient-to-b from-[#ff013f] to-[#000000]'>
                <h3 className='text-white text-lg font-bold mb-1'>
                  {item.title}
                </h3>
                <p className='text-gray-300 text-sm font-normal'>
                  {item.short}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  )
}

export default CardSlider