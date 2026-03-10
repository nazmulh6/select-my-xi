import React from 'react';
import ChoosenPlayer from '../ChoosenPlayer/ChoosenPlayer';
// import ChoosenPlayer from '../ChoosenPlayer/ChoosenPlayer';
// import bannerImg from '../../assets/banner-main.png'

const SelectedPlayers = ({purchasePlayers,removePlayer}) => {
    // console.log(purchasePlayers)
    return (
        <div className='max-w-[1200px] mx-auto'>
            {
                purchasePlayers.map(player=> <ChoosenPlayer player={player} removePlayer={removePlayer}></ChoosenPlayer>)
            }
        </div>
    );
};

export default SelectedPlayers;