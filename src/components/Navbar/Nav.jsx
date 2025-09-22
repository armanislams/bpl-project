import React from 'react';
import navimg from '../../assets/logo.png'
import coinimg from '../../assets/Currency.png'

const Nav = ({availableBalance}) => {
    return (
         <div className="navbar bg-base-100 shadow-sm max-w-[1200px] mx-auto">
        <div className="flex-1">
          <a className="w-[60px] h-[60px] text-xl">
            <img src={navimg} alt="logo image" />
          </a>
        </div>
        <div className="flex items-center">
          <span>{availableBalance}</span>
          <span className='mx-2'>Coin</span>
          <img src={coinimg} alt="" />
        </div>
      </div>
    );
};

export default Nav;