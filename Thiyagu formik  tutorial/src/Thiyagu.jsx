import { useFormik } from 'formik';

function validate(values) {
  let errors = {};
  // Email validation
  if (!values.email.trim()) {
    errors.email = "required";
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(values.email)) {
    errors.email = "invalid email address";
  }

  // Password validation
  if (!values.password.trim()) {
    errors.password = "required";
  } else if (!/^(?=.*[A-Z])(?=.*[\W_]).{8,}$/.test(values.password)) {
    errors.password =
      "Password must be at least 8 characters, contain 1 uppercase letter, and 1 special character.";
  }

  return errors;
}

function App() {
  const formikVariable = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validate,
    // onSubmit: (values) => {
    //   console.log("Form Submitted", values);
    // },
  });

  return (
    <>
      <form onSubmit={formikVariable.handleSubmit}>
        {/* Email Section */}
        {formikVariable.errors.email && (
          <p style={{ color: "red", fontSize: "12px" }}>{formikVariable.errors.email}</p>
        )}
        <label htmlFor="email">Email: </label>
        <input
          name="email"
          placeholder="Enter your email"
          id="email"
          type="text"
          value={formikVariable.values.email}
          onChange={formikVariable.handleChange}
          onBlur={formikVariable.handleBlur}
        />
        <br />

        {/* Password Section */}
        {formikVariable.errors.password && (
          <p style={{ color: "red", fontSize: "12px" }}>{formikVariable.errors.password}</p>
        )}
        <label htmlFor="password">Password: </label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          id="password"
          value={formikVariable.values.password}
          onChange={formikVariable.handleChange}
          onBlur={formikVariable.handleBlur}
        />
        <br />

        <button type="submit">Register</button>
        <br />
        Your email ID is: {formikVariable.values.email}
        <br />
        Your password is: {formikVariable.values.password}
      </form>
    </>
  );
}

export default App;
