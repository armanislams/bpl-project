import React, { useState } from 'react';
import usericon from '../../assets/icon.png'
import flagimg from '../../assets/flag.png'
import { toast } from 'react-toastify';

const PlayerCard = ({player, setAvailableBalance,availableBalance,setPurchasedPlayers, purchasedPlayers}) => {
    const handleSelected =(player)=>{
        if(availableBalance < player.price){
            toast("Not enough money")
            return
        }
        if(purchasedPlayers.length===6){
            toast("Cannot add more than 6")
            return
        }
        setIsSelected(true), 
        setAvailableBalance(availableBalance - player.price)
        setPurchasedPlayers([...purchasedPlayers, player])
    }
    const [isSelected, setIsSelected] = useState(false)
    return (
        <div key={player.id} className="card bg-base-100 w-96 shadow-sm p-4">
            <figure>
                <img className='h-[240px] object-cover w-full rounded-4xl'
                src={player.img}
                alt="" />
            </figure>
            <div className="mt-4">
                <div className='flex gap-3'>
                    <img src={usericon} alt="" />
                <h2 className="card-title">{player.name}</h2>
                </div>
                <div className='flex justify-between border-b-1 pb-2 border-gray-400'>
                    <div className='flex mt-2 gap-3 items-center'>
                        <img className='w-[20px] h-[20px]' src={flagimg} alt="" />
                        <span className='ml-2'>{player.country}</span>
                    </div>
                    <button className='btn'>{player.role}</button>
                </div>
                <div className='flex justify-between items-center font-bold my-4'>
                    <span>Rating</span>
                    <span>{player.rating}</span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='font-bold'>{player.battingStyle}</span>
                    <span>{player.bowlingStyle}</span>
                </div>
                <div className="card-actions mt-3 justify-between items-center">
                    <p className='font-bold'>Price: ${player.price}</p>
                <button disabled={isSelected} onClick={() =>{ 
                handleSelected(player)}} className="btn">{isSelected===true?'Selected':'Choose Player'}</button>
                </div>
            </div>
            </div>
    );
};

export default PlayerCard;