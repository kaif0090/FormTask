import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import { FormData } from "../../schema/yup";
import "./form.css"
const initialValues = {
  username: "",
  email: "",
  phone: "",
  age: "",
  message: "",
};

const Form = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState([]);

  const submit = (values, { resetForm }) => {
    setFormData(values);
    console.log(values);
    localStorage.setItem("data", JSON.stringify(values));
    resetForm();
    navigate("/home")
  };

  const {
    handleBlur,
    handleChange,
    handleSubmit,
    values,
    errors,
    touched,
    isValid,
    dirty
  } = useFormik({
    initialValues,
    onSubmit: submit,
    validationSchema: FormData,
  });

  return (
    <>
      <div className="form-Container">
        <div className="container " style={{ width: "350px" }}>
          <h1 className="text-center title"> Form</h1>
          <form
            onSubmit={handleSubmit}
            className="d-flex flex-column gap-3 p-3 Form-Box"
            
          >
            <div>
              <label htmlFor="username" className="form-label">
                {" "}
                Username
              </label>
              <input
                type="text"
                name="username"
                id="username"
                className={`form-control ${
                  errors.username && touched.username ? "is-invalid" : ""
                }`}
                placeholder="Enter username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {errors.username && touched.username && (
                <span className="invalid-feedback">{errors.username}</span>
              )}
            </div>
            <div>
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Enter your Email"
                className={`form-control ${
                  errors.email && touched.email ? "is-invalid" : ""
                }`}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
              />
              {errors.email && touched.email && (
                <span className="text-danger">{errors.email}</span>
              )}
            </div>
            <div>
              <label htmlFor="phone" className="form-label">
                Phone Number
              </label>
              <input
                type="number"
                name="phone"
                id="phone"
                className={`form-control ${
                  errors.phone && touched.phone ? "is-invalid" : ""
                }`}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phone}
                placeholder="Enter your Phone Number"
              />
              {errors.phone && touched.phone && (
                <span className="text-danger">{errors.phone}</span>
              )}
            </div>
            <div>
              <label htmlFor="age" className="form-label">
                Age
              </label>
              <input
                type="number"
                name="age"
                id="age"
                placeholder="Enter Your Age"
                className={`form-control ${
                  errors.age && touched.age ? "is-invalid" : ""
                }`}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.age}
              />
              {errors.age && touched.age && (
                <span className="text-danger">{errors.age}</span>
              )}
            </div>
            <div>
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                name="message"
                id="message"
                className="form-control"
                placeholder="Type Your Message"
                cols={20}
                rows={2}
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.message}
              ></textarea>
            </div>
            <div>
              <button type="submit" className="btn btn-warning w-100" disabled={!(isValid && dirty)}>
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default Form;
