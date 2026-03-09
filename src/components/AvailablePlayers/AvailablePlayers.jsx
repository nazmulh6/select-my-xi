import React, { use } from 'react';
import Player from '../Player/Player';

const AvailablePlayers = ({playerPromise, availableBalance, setAvailableBalance, purchasePlayers,setPurchasePlayers}) => {
    const availablePlayers = use(playerPromise)
    // console.log(availablePlayers)
    return (
        <section className='players-container max-w-[1200px] mx-auto mt-10 mb-10'>
           
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4 '>
            {
            availablePlayers.map(player => <Player 
                purchasePlayers={purchasePlayers}
                setPurchasePlayers={setPurchasePlayers} 
                availableBalance={availableBalance} 
                setAvailableBalance={setAvailableBalance} 
                player={player}>
                </Player>)
        }
        </div>
        </section>
    );
};

export default AvailablePlayers;