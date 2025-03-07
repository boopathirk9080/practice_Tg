import axios from 'axios'
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom'

function Login() {
    const navigate = useNavigate()
    const formikvar = useFormik({
        initialValues: {
            email: "",
            password: ""
        },
        onSubmit: async (values) => {
            try {
                const response = await axios.get('https://67aeede79e85da2f020ed455.mockapi.io/usedsignup/data')
                const data = response.data.find(
                    (data) => data.email === values.email && data.password === values.password
                )
                if (data) {
                    alert("login Successful")
                    navigate('/')
                }
                else {
                    alert('invalid mail or password')
                }
            } catch (error) {
                console.error('Login error or fetchError :', error);
                alert('Fetch Error');

            }
        }


    })
    return (
        <div>
            <h3>Login</h3>
            <form onSubmit={formikvar.handleSubmit} >
                <label htmlFor="email">Email</label>
                <input type="email"
                    id='email'
                    placeholder='Enter Email'
                    value={formikvar.values.email}
                    onChange={formikvar.handleChange}
                /> <br />
                <label htmlFor="password">Password</label>
                <input type="password"
                    id='password'
                    placeholder='Enter Password'
                    value={formikvar.values.password}
                    onChange={formikvar.handleChange}
                />
                <button type='submit' >Login</button>

            </form>
            <p>forget Password</p>
            <button onClick={() => navigate('/signup')} >SignUp</button>
        </div>
    )
}

export default Login
