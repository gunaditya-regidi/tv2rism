import Link from 'next/link'
import { BreadcrumbProps } from '../../types/breadcrumb' // Adjust the import path based on your project structure

const Breadcrumb: React.FC<BreadcrumbProps> = ({
  pageName,
  pageDescription,
}) => {
  return (
    <div className='relative z-10 overflow-hidden pb-[40px] pt-[80px]' style={{ background: '#f7eedf' }}>
      <div className='container px-4 mx-auto'>
        <div className='-mx-4 flex flex-wrap items-center'>
          <div className='w-full px-4'>
            <div className='text-center'>
              <h1 
                className='mb-3 text-3xl font-bold sm:text-4xl md:text-[40px] md:leading-[1.2]'
                style={{
                  fontFamily: "var(--font-playfair), 'Playfair Display', Georgia, serif",
                  color: '#200700'
                }}
              >
                {pageName}
              </h1>
              {pageDescription && (
                <p className='mb-4 text-base font-normal' style={{ color: '#4a3222' }}>
                  {pageDescription}
                </p>
              )}

              <ul className='flex items-center justify-center gap-[10px] text-sm font-medium'>
                <li>
                  <Link
                    href='/'
                    className='flex items-center gap-[10px] hover:underline'
                    style={{ color: '#682902' }}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <p className='flex items-center gap-[10px]' style={{ color: '#8f4e15' }}>
                    <span style={{ color: '#caa051' }}>/</span>
                    <span className="font-bold">{pageName}</span>
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Breadcrumb
