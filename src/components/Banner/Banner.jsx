import React from 'react';
import bannerImg from '../../assets/banner-main.png'
const Banner = () => {
    return (
        <div className='banner-container rounded-2xl text-center items-center p-15 max-w-[1200px] mx-auto'>
        <div className=' flex justify-center mb-5'><img src={bannerImg} alt="" /></div>
        <h2 className='font-bold text-white text-2xl mb-5'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
        <h4 className='text-gray-400 mb-5'>Beyond Boundaries Beyond Limits</h4>
        <button className="btn bg-[#E7FE29]">Claim Free Credit</button>

      </div>
    );
};

export default Banner;