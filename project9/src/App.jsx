import { useState } from 'react'
import reactLogo from './assets/react.svg'
import styled from 'styled-components'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [count, setCount] = useState(0)

  const page = styled.div`
    display: flex;
    flex-direction: column;
    
    align-items: center;
    justify-content: center;
    height: 100vh;
  `;

  const page1 = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100vh;
    background-color: red;
  `;

  return (
    <>
      <page>
        <h1>This is a styled components  - for div with special styles</h1>
      </page>
      <br></br>
      <page1>
        <h1>This is a styled components  - for div with special styles</h1>
      </page1>
      <button className="btn btn-primary">Primary</button>
                    <button className="btn btn-secondary">Secondary</button>
                    <button className="btn btn-success">Success</button>
                    <button className="btn btn-danger">Danger</button>
                    <button className="btn btn-warning">Warning</button>
                    <button className="btn btn-info">Info</button>
                    <button className="btn btn-light">Light</button>
                    <button className="btn btn-dark">Dark</button>

                    <button className="btn btn-outline-primary">Primary</button>
                    <button className="btn btn-outline-success">Success</button>
                    <button className="btn btn-outline-danger">Danger</button>
      <button>
        <h1>This is a styled components  - for div with special styles</h1>
      </button>


    </>
  )
}

export default App