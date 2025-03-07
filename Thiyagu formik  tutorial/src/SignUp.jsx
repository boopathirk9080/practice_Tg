import axios from 'axios';
import { useFormik } from 'formik'
import { useNavigate } from 'react-router-dom';

function validate(values) {
    let errors = {};
    //email validatetion
    if (!values.email.trim()) {
        errors.email = "required"
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(values.email)) {
        errors.email = "invalid email address";
    }
    if (!values.password.trim()) {
        errors.password = 'required'
    }
    else if (!/^(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(values.password)) {
        errors.password = 'Password must be at least 8 characters, contain 1 uppercase letter, and 1 special character.'
    }

    return errors

}
function SignUp() {
    const navigate= useNavigate()

    const formikvar = useFormik({
        initialValues: {
            email: '',
            password: ''
        },
        validate,
        onSubmit: async (values) => {
            try {
                // console.log(values);
                const response = await axios.post('https://67aeede79e85da2f020ed455.mockapi.io/usedsignup/data', values)
                // console.log(response.data);
                alert("Data Added Successfully")

                formikvar.values.email = ""
                formikvar.values.password = ""
               navigate('/login')
            }
            catch (error) {
                // console.log("Post Method Error :", error);
                alert('Post Error')
            }
        }
    })

    return (
        <div>
            <form onSubmit={formikvar.handleSubmit}>
                <h3>Sign Up </h3>
                {formikvar.errors.email && <p>{formikvar.errors.email}</p>}
                <label htmlFor="email">Email</label>
                <input type="email"
                    placeholder='Enter Email'
                    id='email'
                    value={formikvar.values.email}
                    onChange={formikvar.handleChange}
                /> <br />
                {formikvar.errors.password && <p> {formikvar.errors.password} </p>}
                <br />
                <label htmlFor="password">Password</label>
                <input type="password"
                    placeholder='Enter Password'
                    id='password'
                    value={formikvar.values.password}
                    onChange={formikvar.handleChange}
                /> <br />
                <button type='submit' >Submit</button>
               
            </form>
            <button onClick={()=>navigate('/login')} >Login</button>
            {formikvar.values.email && <p>Your Email is : {formikvar.values.email} </p>}
            {formikvar.values.password && <p>Your Password is : {formikvar.values.password} </p>}
        </div>
    )
}

export default SignUp
