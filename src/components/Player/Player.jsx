import React, { useState } from 'react';
import userImg from '../../assets/Group.jpg'
import flagImg from '../../assets/report-1.jpg'
// import './Player.css'

const Player = ({ player, availableBalance, setAvailableBalance, purchasePlayers,setPurchasePlayers }) => {
    const [isSelected, setIsSelected]=useState(false)
    const { playerImage, playerName, playerCountry, playingRole,
        rating,
        battingStyle
        , bowlingStyle, price
    } = player;
    // console.log(player)

    const handleSelected =(availablePlayers)=>{
        if(availableBalance<price){
alert('Not enough Coins!!')
return;
        }
        setIsSelected(true);
        setAvailableBalance(availableBalance-price);
        setPurchasePlayers([...purchasePlayers, availablePlayers]);
    } 

    return (
        <div className='card-container'>
            <div className="card bg-base-100 w-96 shadow-sm p-4">
                <figure>
                    <img className='w-full h-[300px] object-cover'
                        src={playerImage}
                        alt="Shoes" />
                </figure>
                <div className="">
                    <div className='flex items-center my-2'>
                        <span ><img className="icon-image w-5 mr-1" src={userImg} alt="" /></span>
                        <h2 className="card-title">{playerName}</h2>
                    </div>
                    <div className='flex justify-between border-b-1 border-gray-300 pb-2'>
                        <span className='flex items-center my-2'>
                            <img className="icon-image w-5 mr-1" src={flagImg} alt="" />
                        <h2 className="font-bold text-gray-500">{playerCountry}</h2>
                            </span>
                            <span><button className="btn">{playingRole}</button></span>
                    </div>
                    <h2><span className='font-bold'>Ratting:</span> {rating}</h2>
                    <div className='flex justify-between mb-2'>
                        <h4 className='font-bold'>{battingStyle}</h4>
                        <h4 className='text-gray-400'>{bowlingStyle}</h4>
                    </div>
                    <div className="flex justify-between mb-2">
                        <h4><span className='font-bold'>Price:</span> ${price}</h4>
                        <button disabled={isSelected} onClick={()=> {handleSelected(player)}} className="btn ">{isSelected?'Selected':'Choose Player'}</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Player;