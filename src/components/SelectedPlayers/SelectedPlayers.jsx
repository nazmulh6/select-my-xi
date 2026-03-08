import React from 'react';
import bannerImg from '../../assets/banner-main.png'

const SelectedPlayers = () => {
    return (
        <div className='flex gap-20 items-center max-w-[1200px] mx-auto rounded-xl border-2 border-amber-400'>
            <img src={bannerImg} alt="" />
            <div className=''>
                <h2 className='font-bold'>Tamim Iqbal</h2>
                <h3 className='font-semibold text-gray-300'>Left hand bat</h3>
            </div>
        </div>
    );
};

export default SelectedPlayers;