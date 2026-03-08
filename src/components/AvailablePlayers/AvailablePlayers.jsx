import React, { use } from 'react';
import Player from '../Player/Player';

const AvailablePlayers = ({playerPromise}) => {
    const availablePlayers = use(playerPromise)
    console.log(availablePlayers)
    return (
        <section className='available-players max-w-[1200px] mx-auto mt-20 mb-10'>
            <div className='flex justify-between '>
            <h1 className='text-2xl font-bold'>Available Players: {availablePlayers.length}</h1>
            <div>
                <button className="btn bg-[#E7FE29]">Available</button>
            <button className="btn ">Selected</button>
            </div>
        </div>
        <div className='grid grid-cols-3 gap-20'>
            {
            availablePlayers.map(player => <Player player={player}></Player>)
        }
        </div>
        </section>
    );
};

export default AvailablePlayers;