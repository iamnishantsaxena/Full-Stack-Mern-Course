// import { useState } from "react";

// function SignUp() {
//     const [form, setForm] = useState({
//         name: "", email: "", password: "", terms: false,
//     });
//     const [errors, setErrors] = useState({});
//     const [submitted, setSubmitted] = useState(false);
//     const [show, setShow] = useState(false)

//     function handleChange(e) {
//         const { name, value, type, checked } = e.target;
//         setForm({ ...form, [name]: type === "checkbox" ? checked : value });
//     }

//     function validate(values) {
//         const errors = {};
//         if (!values.name.trim()) errors.name = "Name is Required!";
//         if (!values.email.includes("@")) errors.email = "Enter a valid email";
//         if (values.password.length < 6) errors.password = "Use 6+ characters";
//         if (!values.terms) errors.terms = "You must read and accept the terms!";
//         return errors;
//     }

//     function handleSubmit(e) {
//         e.preventDefault();
//         // console.log(form);
//         const found = validate(form);
//         setErrors(found);
//         setSubmitted(Object.keys(found).length === 0);
//     }

//     return (
//         <div className='card'>
//             <form onSubmit={handleSubmit}>
//                 <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
//                 {errors.name && <p className="error">{errors.name}</p>}

//                 <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
//                 {errors.email && <p className="error">{errors.email}</p>}

//                 <input name="password" type={show ? "text" : "password"} placeholder="Password"
//                     value={form.password} onChange={handleChange} />
//                 {errors.password && <p className="error">{errors.password}</p>}

//                 <label>
//                     <input
//                         name="showPass"
//                         type="checkbox"
//                         checked={show}
//                         onChange={(e) => setShow(e.target.checked)}
//                     />
//                     Show Password
//                 </label>

//                 <label>
//                     <input name="terms" type="checkbox" checked={form.terms} onChange={handleChange} />
//                     I agree to the terms
//                 </label>
//                 {errors.terms && <p className="error">{errors.terms}</p>}

//                 <button type="submit">Sign up</button>
//                 {submitted && <p>Welcome, {form.name}!</p>}
//             </form>
//         </div>
//     );
// }

// export default SignUp();