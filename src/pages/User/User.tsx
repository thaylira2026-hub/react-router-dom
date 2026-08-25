import { useParams } from "react-router"
import { Link } from "react-router-dom"

const UserPage = () => {
    const { id } = useParams()
  return (
    <div>
      <h1>Usuário {id}</h1>
      <Link to="/">Voltar para Home</Link>
    </div>
  )
}

export default UserPage
 