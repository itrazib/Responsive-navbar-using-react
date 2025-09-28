
import './App.css'
import Navbar from './components/Navbar'
import PricingCard from './components/PricingCard'

const pricingPromise = fetch('/public/Pricing.json')
       .then(res => res.json())

function App() {
  return (
    <>
           <header className='bg-gray-500 text-white mx-4'>
                 <Navbar></Navbar>
           </header>
           <main>
               <PricingCard pricingPromise={pricingPromise}></PricingCard>
           </main>
    </>
  )
}

export default App
