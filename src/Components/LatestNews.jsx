import React from 'react';
import Marquee from 'react-fast-marquee';
const LatestNews = () => {
  return (
    <div className='flex items-center bg-base-200 p-3 gap-5'>
      <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
<Marquee  className='flex gap-5' pauseOnHover={true} speed={60}>      <p className='font-bold'>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Excepturi, rerum. Dicta id ex cupiditate aut impedit libero sapiente iure similique animi a repudiandae, modi facere laborum, rerum ducimus obcaecati consequatur.
      </p></Marquee>
    </div>
  );
};

export default LatestNews;