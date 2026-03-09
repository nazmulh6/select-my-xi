
import './App.css'
import { Suspense, useState } from 'react'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers'
import Navbar from './components/Navbar/Navbar'
import Banner from './components/Banner/Banner'

const fetchPlayers = async () => {
  const res = await fetch("/players.json")
  return res.json()
  // console.log(url)
}
const playerPromise = fetchPlayers();
function App() {
  
  const [toggle, setToggle]=useState(true);
  const [availableBalance, setAvailableBalance]=useState(600000000)

  return (
    <>
      
        <Navbar availableBalance={availableBalance}></Navbar>
        <Banner></Banner>
      

      

      <div className=' max-w-[1200px] my-10 mx-auto '>
        <div className='flex justify-between'>
          <h1 className='text-2xl font-bold'>Available Players: </h1>
        <div>
          <button onClick={()=> setToggle(true)} className={` btn font-bold rounded-l-xl  border-r-0 py-3 px-4 ${toggle===true?"bg-[#E7FE29]":""}`}>Available</button>
          <button onClick={()=> setToggle(false)} className={`btn text-gray-400 font-semibold rounded-r-xl border-l-0 py-3 px-4 ${toggle===false? "bg-[#E7FE29]":""} `}>Selected <span>(0)</span></button>
        </div>
        </div>
      </div>
{
  toggle===true? 
  <Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
        <AvailablePlayers playerPromise={playerPromise} availableBalance={availableBalance} setAvailableBalance={setAvailableBalance}></AvailablePlayers>
      </Suspense>:
       <Suspense>
        <SelectedPlayers></SelectedPlayers>
      </Suspense>
}
      

      

    </>
  )
}

export default App
