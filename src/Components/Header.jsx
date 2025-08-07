

import { Link } from 'react-router-dom'
const Header = ({onMenuClick}) => {
  return (
    <header className='w-full h-[120px] flex  bg-black'>
      <div className="header flex items-center justify-between w-[80%] mx-auto h-[100%]">
          <img className='w-[90px] h-[90px] rounded-full' src="https://mir-s3-cdn-cf.behance.net/projects/max_808/95c07868145313.Y3JvcCwyNTAxLDE5NTYsNzYxLDM1OQ.jpg" alt="" />
          <div className="menu flex gap-[20px]">
              <Link id='a' className='text-gray-300 text-lg font-bold hover:text-white' to="/">Home</Link>
              <button
              className='text-gray-300 text-lg font-bold hover:text-white'
              onClick={onMenuClick}
            >
            Menu
          </button>
              <Link id='a' className='text-gray-300 text-lg font-bold hover:text-white' onClick={onMenuClick} to="/about">About</Link>
              <Link id='a' className='text-gray-300 text-lg font-bold hover:text-white' onClick={onMenuClick} to="/contact">Contact</Link>
              <Link id='a' className='text-gray-300 text-lg font-bold hover:text-white' onClick={onMenuClick} to="/location">Location</Link>
          </div>
      </div>

    </header>
  )
}
export default Header