
import React, { useEffect, useState } from "react";
import { Card, Row, Col, Spinner } from "react-bootstrap";
//import { getloggedUser} from "../api/userAPI";
import { toast } from "react-toastify";
import "./profile.css";
import { useDispatch, useSelector } from "react-redux";
import { getUserInfo } from "../features/auth/authSlice";

const Profile = () => {
  // const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  // const fetchProfile = async () => {
  //   try {
  //     const res = await getloggedUser();
  //     setUser(res.data.user);
  //   } catch (error) {
  //     toast.error("Failed to load profile");
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchProfile = async (e) => {
     // e.preventDefault();
     
        // MUST use dispatch for Redux actions
        dispatch(getUserInfo())
          .unwrap()
          .then((payload) => {
            // payload will be the 'res.data' you returned from the thunk
          
            //console.log("User Data Received:", payload);
            // If your backend sends { success: true, user: {...} }
            if(payload.success){
              console.log("pay....",payload);
            //   setUser(payload.user || payload);  
            } else {
              console.log(payload); // If the payload IS the user object directly
            }
        
          })
          .catch((err) => {
            // This will show the actual error message from your backend
            console.log("///..." , err );
            toast.error("Failed to load profile");
            setLoading(false);
            //toast.error(err.msg || "Invalid credentials");
          });
  
    };
  

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="profile-loader">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <Row className="justify-content-center mt-5">
      <Col md={6} lg={5}>
        <Card className="profile-card shadow" style={{background : "#EBF2F2"}}>
          <Card.Body>
            <div className="profile-header">
              <div className="avatar">
                {/* {user.name.charAt(0).toUpperCase()} */}
                <img src={user.imagePath} alt={user.name} width={80} height={80} style={{borderRadius:"30px"}} />
              </div>
               
              <h4>{user.name} ({user.role})</h4>
              <p className="text-muted">{user.email}</p>
            </div>

            <hr />

            <div className="profile-info">
              <div className="info-row">
                <span>User ID</span>
                <strong>{user._id}</strong>
              </div>

              <div className="info-row">
                <span>Contact Number</span>
                <strong>{user.contactNumber || "N/A"}</strong>
              </div>

              <div className="info-row">
                <span>Address</span>
                <strong>{user.address || "N/A"}</strong>
              </div>
            </div>
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default Profile;
