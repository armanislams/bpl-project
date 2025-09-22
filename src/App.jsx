
import './App.css'
import { ToastContainer} from 'react-toastify';
import SelectedPlayers from './components/selected-players/selectedPlayers'
import Nav from './components/Navbar/Nav'
import { Suspense, useState } from 'react'
import AvailablePlayers from './components/availablePlayers/availableplayers'

const fetchPlayers = async () =>{
  const res = await fetch('/players.json')
  return res.json()
}
const playersPromise = fetchPlayers()


function App() {
  const [toggle, setToggle] = useState(true)
  const [availableBalance, setAvailableBalance] = useState(60000000)
  const [purchasedPlayers, setPurchasedPlayers] = useState([])
  const removeCard =(p)=>{
  const removedData = purchasedPlayers.filter(player=>player.id!==p.id)
  // const newBalance = availableBalance + p.price
  setPurchasedPlayers(removedData)
  setAvailableBalance(availableBalance + p.price)
}
  return (
    <>
      <Nav availableBalance={availableBalance}/>
      <div className='max-w-[1200px] mx-auto flex justify-between items-center'>
          <h1 className='font-bold text-2xl'>{
            toggle?'Available Players':`Selected Players (${purchasedPlayers.length}/6)`
            }</h1>
          <div className=' font-bold'>
            <button onClick={() => setToggle(true)} className={`border-1 border-r-0 border-gray-400 px-4 py-3 rounded-l-2xl ${toggle ===true?'bg-[#E7FE29]':'!'}`}>Available</button>
            <button onClick={() => setToggle(false)} className={`border-1 border-l-0 border-gray-400 px-4 py-3 rounded-r-2xl ${toggle ===false?'bg-[#E7FE29]':'!'} `}>Selected <span>({purchasedPlayers.length})</span></button>
          </div>
      </div>
        {
          toggle === true?<Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
            <AvailablePlayers setAvailableBalance={setAvailableBalance} availableBalance={availableBalance} playersPromise={playersPromise}
            purchasedPlayers={purchasedPlayers} setPurchasedPlayers={setPurchasedPlayers}/>
          </Suspense>:<SelectedPlayers removeCard={removeCard} purchasedPlayers={purchasedPlayers}/>
        }
        <ToastContainer/>
    </>
  )
}

export default App
