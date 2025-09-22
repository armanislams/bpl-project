import React from 'react';
import deleteicon from '../../assets/delete.png'
const SelectedCard = ({player,removeCard}) => {
    const handleRemove = () =>{
        removeCard(player)
    }
    return (
        <div className='border-2 border-red-500 flex justify-between items-center rounded-xl my-3'>
            <div className=' h-[100px] p-[24px] flex items-center gap-3'>
                <div>
                    <img className='w-[50px] h-[50px] border-2 border-red-500 rounded-xl object-cover' src={player.img} alt="" />
                </div>
                <div>
                        <h1 className='text-xl font-semibold'>{player.name}</h1>
                        <p className='text-xs'>{player.battingStyle}</p>
                </div>
            </div>
            <div>
                <img onClick={handleRemove} className='mr-4' src={deleteicon} alt="" />
            </div>
        </div>
    );
};

export default SelectedCard;