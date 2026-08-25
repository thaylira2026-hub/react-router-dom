import { useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const NotFoundPage = () => {
  const navigate = useNavigate()

  useEffect(() => {
  
    const timer = setTimeout(() => {
      navigate('/')
    }, 3000)

    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div>
      <h1>Página Não Encontrada</h1>
      <p>Você será redirecionado em 3 segundos...</p>
      <Link to="/">Ir para Home agora</Link>
    </div>
  )
}

export default NotFoundPage