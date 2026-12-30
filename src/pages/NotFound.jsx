import { Link } from 'react-router'

const NotFound = () => {
  return (
    <section className='bg-black px-4 py-24 text-center'>
      <p className='text-6xl font-bold text-green-400 mb-4'>404</p>
      <h1 className='text-2xl text-white mb-2'>Page not found</h1>
      <p className='text-lg text-white/90 mb-6'>The page you are looking for does not exist or has moved.</p>
      <Link to='/' className='inline-block bg-white text-[#212121] rounded-full px-5 py-1 text-base font-medium border border-white hover:bg-white/90 transition-all duration-300'>
        Back to Home
      </Link>
    </section>
  )
}

export default NotFound
