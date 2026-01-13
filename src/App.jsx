import { useState } from 'react'
import Navigation from './Components/Navigation/Navigation';
import Home from './Pages/Home/Home';
import './input.css';
import 'bulma/css/bulma.min.css';

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <Navigation />
      <Home />
      
    </div>
  )
};

export default App;
