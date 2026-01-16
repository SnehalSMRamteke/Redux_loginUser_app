
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Button } from "react-bootstrap";
import { registerUser } from "../features/auth/authSlice";
import { useDispatch } from "react-redux";

const Register = () => {

  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactNumber: "",
    address: "",
    imagePath: null,
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
  if (e.target.name === "imagePath") {
    // Files is an array; take the first file [0]
    setFormData({ ...formData, imagePath: e.target.files[0] });
  } else {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("-----",formData.imagePath.name)
    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("contactNumber", formData.contactNumber);
    data.append("address", formData.address);
    data.append("imagePath", formData.imagePath.name);
    console.log("Register Data:", formData);

    console.log("DAta Data:", data);

    // const res = await registerUser(formData);
    // if (res.data.success) {
    //   toast.success(res.data.msg);
    //   navigate("/");
    // } else {
    //   toast.error(res.data.msg);
    // }

    if (!formData.email || !formData.password) {
    toast.error("All fields are required");
    return;
  }
     // Use dispatch with unwrap()
  dispatch(registerUser(formData))
    .unwrap()
    .then((payload) => {
      // 'payload' is the res.data from your backend
      console.log(payload)
      toast.success(payload.msg || "Registration Successful!");
      navigate("/");
    })
    .catch((err) => {
      // 'err' is the rejected value from your thunk
      console.log(err)
      toast.error(err?.msg || "Registration failed");
    });
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center">
              <h4>Register</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label">Name *</label>
                  <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email *</label>
                  <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} />
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label">Password *</label>
                  <input type="password" className="form-control" name="password" value={formData.password} onChange={handleChange} required
                  />
                </div>

                {/* Contact Number */}
                <div className="mb-3">
                  <label className="form-label">Contact Number</label>
                  <input type="text" className="form-control" name="contactNumber" value={formData.contactNumber} onChange={handleChange}
                  />
                </div>

                {/* Address */}
                <div className="mb-3">
                  <label className="form-label">Address</label>
                  <textarea className="form-control" name="address" rows="3" value={formData.address} onChange={handleChange} ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Profile image</label>
                  <input type="file" className="form-control" name="imagePath" rows="3" accept="image/*" onChange={handleChange} required />
                </div>

                {/* Submit */}
                <button type="submit" className="btn btn-primary w-100">
                  Register
                </button>

                <div className="text-center mt-3">
                  <span className="text-muted"> Already have an account? </span>
                  <Button variant="link" className="fw-semibold text-decoration-none" onClick={() => navigate('/')} > 
                    Login
                  </Button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;