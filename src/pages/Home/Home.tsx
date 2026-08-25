import './Home.css'
import { Link } from 'react-router-dom'

const HomePage = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <Link to='/about'>Ir para Sobre</Link>
    </div>
  )
}

export default HomePage