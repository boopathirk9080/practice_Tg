import { useParams, useNavigate } from "react-router-dom"

function Login() {
  let { NewUser } = useParams()
  const navigate = useNavigate()

  function movetohome() {
    navigate("/")
  }
  console.log(NewUser);
  return (
    <div>
      Login-{NewUser}
      <button onClick={movetohome} >Move to Home Page</button>
    </div>
  )
}

export default Login

