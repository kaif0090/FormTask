import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
const Home = () => {
    const navigate = useNavigate()
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const data = localStorage.getItem("data");
    if (data) {
      setUserData(JSON.parse(data));
    }
  }, []);
  const handleDelete = () => {
    localStorage.removeItem("data");
    setUserData(null);
  };
  return (
    <>
      <div className=" Home p-5 ">
        <h1 className="text-center">User Data</h1>
        <div className=" d-flex justify-content-center mt-5">
          <div className="card col-12 col-sm-6 col-md-4 col-lg-4 col-xl-3 mb-3">
            <div className=" card-body shodow-sm">
              {userData ? (
                <div>
                  <p>
                    <b>Name : </b> {userData.username}
                  </p>
                  <p>
                    <b>Email : </b>
                    {userData.email}
                  </p>
                  <p>
                    <b>Phone : </b> {userData.phone}
                  </p>
                  <p>
                    <b>Age : </b>
                    {userData.age}
                  </p>
                  <p>
                    <b>Message : </b> {userData.message}
                  </p>
                  <button className="btn btn-danger" onClick={handleDelete}>
                    Delete
                  </button>
                </div>
              ) : (
                <div>
                  <p>data not found ......</p>
                  <button onClick={()=> navigate('/')} className="btn btn-warning">Go Back</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
