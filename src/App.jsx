
import './App.css'
import navImg from './assets/logo.png'
import dollarImg from './assets/dollar-1.png'
import bannerImg from './assets/banner-main.png'
import { Suspense } from 'react'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'

const fetchPlayers = async ()=>{
 const res = await fetch("/players.json")
 return res.json()
  // console.log(url)
}

function App() {
  const playerPromise = fetchPlayers();

  return (
    <>
    <div className="navbar max-w-[1200px] mx-auto">
  <div className="flex-1">
    <a className=" text-xl">
      <img src={navImg} alt="" />
    </a>
  </div>
  <div className="flex items-center">
    <span className='mr-1'>6000000000</span>
    <span className='mr-1'>Coin</span>
    <img src={dollarImg} alt="" />
  </div>
</div>

    <div className='banner-container rounded-2xl text-center items-center p-15 max-w-[1200px] mx-auto'>
      <div className=' flex justify-center mb-5'><img  src={bannerImg} alt="" /></div>
      <h2 className='font-bold text-white text-2xl mb-5'>Assemble Your Ultimate Dream 11 Cricket Team</h2>
      <h4 className='text-gray-400 mb-5'>Beyond Boundaries Beyond Limits</h4>
      <button className="btn bg-[#E7FE29]">Claim Free Credit</button>

    </div>
    
<Suspense fallback={<span className="loading loading-spinner text-error"></span>}>
  <AvailablePlayers playerPromise={playerPromise}></AvailablePlayers>
</Suspense>

    </>
  )
}

export default App
