import React, { use } from 'react';
import PlayerCard from '../PlayerCard/PlayerCard';

const AvailablePlayers = ({playersPromise,availableBalance, setAvailableBalance, setPurchasedPlayers, purchasedPlayers}) => {
    const players = use(playersPromise)
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-2'>
            {
                players.map(player => <PlayerCard key={player.id}setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} player={player} purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}></PlayerCard>)
            }


            {/* <div className="card bg-base-100 w-96 shadow-sm p-4">
            <figure>
                <img
                src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                alt="Shoes" />
            </figure>
            <div className="mt-4">
                <div className='flex gap-3'>
                    <img src={usericon} alt="" />
                <h2 className="card-title">Virat Kholi</h2>
                </div>
                <div className='flex justify-between border-b-1 pb-2 border-gray-400'>
                    <div className='flex mt-2 gap-3 items-center'>
                        <img className='w-[20px] h-[20px]' src={flagimg} alt="" />
                        <span className='ml-2'>India</span>
                    </div>
                    <button className='btn'>All-rounder</button>
                </div>
                <div className='flex justify-between items-center font-bold my-4'>
                    <span>Rating</span>
                    <span>5</span>
                </div>
                <div className='flex justify-between items-center'>
                    <span className='font-bold'>Left Hand Bat</span>
                    <span>Right Hand Ball</span>
                </div>
                <div className="card-actions mt-3 justify-between items-center">
                    <p className='font-bold'>Price: $15000000</p>
                <button className="btn">Choose Player</button>
                </div>
            </div>
            </div> */}
        </div>
    );
};

export default AvailablePlayers;