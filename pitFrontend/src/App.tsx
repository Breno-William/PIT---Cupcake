import cupcake1 from './assets/cupcake1.jpg'
import cupcake2 from './assets/cupcake2.jpg'
import cupcake3 from './assets/cupcake3.jpg'
import cupcake4 from './assets/cupcake4.jpg'

import './App.css'
import { useNavigate } from 'react-router-dom'

function App() {

  const navigate = useNavigate()

  const handleClick = () => {
    navigate('/list')
  }

  return (
    <div className='page'>
      <div className='top'>

        <h1>CUPCAKE</h1>

        <div className='bottoms'>
          <span>Home</span>
          <span>Sign in</span>
        </div>
        
      </div>
      <div className='middle'>
        <div>
          <img src={cupcake4} alt="" />
        </div>
        <div className='mainText'>
          <h1>CUPCAKES DELICIOSOS</h1>
            <button onClick={handleClick}>
              Comprar agora
            </button>
        </div>
      </div>
      <div className='bottom'>
        <div>
          <img src={cupcake1} alt="" />
          <img src={cupcake2} alt="" />
          <img src={cupcake3} alt="" />
        </div>
      </div>
    </div>
  )
}

export default App
