import React from 'react';
import logo from '../assets/logo.png'
import { format } from 'date-fns';
const Header = () => {
  return (
    <div className='flex justify-center flex-col items-center gap-3'>
      <img className='w-[400px]' src={logo} alt="Dragon News Logo" />
      <p className='text-lg text-accent'>Journalism without fear or favor</p>
      <p className='text-semibold text-accent'>{format(new Date(), "EEEE, MMMM d, yyyy")}</p>
    </div>
  );
};

export default Header;