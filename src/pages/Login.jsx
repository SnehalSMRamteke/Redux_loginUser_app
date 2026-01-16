import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";
import { useDispatch } from "react-redux";
import { loginUser } from "../features/auth/authSlice";

const Login = () => {

  const dispatch = useDispatch();


  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     if (!formData.email || !formData.password) {
       toast.error("Email and password are required");
      return;
    }
    console.log("Login Data: ", formData);

                // const res = await loginUser(formData)
                // try {
                //       if(res.data.success){
                //       toast.success(res.data.msg)
                //       localStorage.setItem('token',res.data.token)
                //       navigate('/dashboard')
                //     }else{
                //         toast.error(res.data.msg)
                //     }
                // } catch (error) {
                //     console.log(error)
                //     toast.error(error.response?.data?.msg || "Server connection failed");
                // }
                //------------------------------------------------------------------------------------


    
      e.preventDefault();
      // MUST use dispatch for Redux actions
      dispatch(loginUser(formData))
        .unwrap()
        .then((payload) => {
          // payload will be the 'res.data' you returned from the thunk
          console.log("Login Success, navigating...");
          toast.success("Welcome back!");
          navigate('/dashboard');
        })
        .catch((err) => {
          // This will show the actual error message from your backend
          toast.error(err.msg || "Invalid credentials");
        });


   
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center">
              <h4>Login</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                
                  {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input type="email"  className="form-control" name="email" value={formData.email} onChange={handleChange} />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password *</label>
                  <input type="password" className="form-control" name="password" value={formData.password}
                    onChange={handleChange} required />
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-100">
                  Login
                </button>
                 <div className="text-center mt-3">
                        <span className="text-muted">  Don’t have an account?  </span>
                    <Button variant="link" className="fw-semibold text-decoration-none" onClick={() => navigate('/register')} > Register </Button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
