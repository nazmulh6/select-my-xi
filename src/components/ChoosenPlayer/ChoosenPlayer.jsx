import React from 'react';

const ChoosenPlayer = ({player,removePlayer}) => {
    // console.log(chosenPlayer)
    const {playerName, playerImage, playingRole}=player;

    const handleRemove = ()=>{
removePlayer(player)
    }

    return (
        <div className='max-w-[1200px] mx-auto border-2 mb-3 border-gray-200 rounded-xl p-4 flex justify-between items-center'>
           <div className='flex items-center'>
            <div><img className='w-[80px] h-[80px] rounded-xl' 
            src={playerImage} alt="" /></div>
            <div className='ml-3'>
                <h1 className='font-bold text-xl'>{playerName}</h1>
                <h3 className='text-gray-400 font-semibold'>{playingRole}</h3>
            </div>
           </div>
           <button onClick={handleRemove}><img className='' src="https://i.ibb.co.com/35RStFbW/Frame.jpg" alt="" /></button>
        </div>
    );
};

export default ChoosenPlayer;