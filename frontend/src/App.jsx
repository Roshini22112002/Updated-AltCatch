import React, { useState, useEffect } from "react";
import {Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Homee from "./components/Homee";
import AboutUs from "./components/AboutUs";
import Contact from "./components/Contact";
import Login from "./components/Login";
import Register from "./components/Register";
import UserNavbar from "./components/UserNavbar";
import UserHome from "./components/UserHome";
import AdminHome from "./components/AdminHome";
import Jobs from "./components/Jobs";
import Training from "./components/Training";
import Schemas from "./components/Schemas";
import AddJob from "./components/AddJob";
import ManageJobs from "./components/ManageJobs";
import ManageTrainings from "./components/ManageTrainings";
import AddTraining from "./components/AddTraining";
import AddSchemes from "./components/AddSchemes";
import ManageSchemes from "./components/ManageSchemes";
import JobApplication from "./components/JobApplication";
import ManageApplications from "./components/ManageApplications";
import TrainingApplication from "./components/TrainingApplication";
import ManageTrainingApplications from "./components/ManageTrainingApplications";
import AboutContact from "./components/AboutContact";
import SavedItems from "./components/SavedItems";


function App() {
  const drawerOpen = false;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const[role,setRole]=useState(localStorage.getItem("role") || "")
  const [loading, setLoading] = useState(true);
  

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("token");
      const storedRole=localStorage.getItem("role");
      if (!token) {
        setIsAuthenticated(false);
        setRole("");
        setLoading(false);
        return;
      }

      try {
        const res = await fetch("http://localhost:5000/api/auth/me", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          setIsAuthenticated(true);
          if (storedRole) setRole(storedRole);
        } else {
          localStorage.removeItem("token");
          localStorage.removeItem("role")
          setIsAuthenticated(false);
          setRole("");
        }
      } catch (err) {
        console.error("Auth check failed:", err);
        localStorage.removeItem("token");
        localStorage.removeItem("role")
        setIsAuthenticated(false);
        setRole("");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // Layouts
  const LandingLayout = ({ children }) => (
    <>
      <Navbar />
      {children}
    </>
  );

  const UserLayout = ({ children }) => (
    <>
      <UserNavbar setIsAuthenticated={setIsAuthenticated}/>
      {children}
    </>
  );

  if (loading) {
    return <div>Loading...</div>; 
  }

  return (
      <Routes>
        {/* Public Routes */}
        <Route
          path="/"
          element={
            <LandingLayout>
              <Homee open={drawerOpen} />
            </LandingLayout>
          }
        />
        <Route
          path="/about"
          element={
            <LandingLayout>
              <AboutUs />
            </LandingLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <LandingLayout>
              <Contact />
            </LandingLayout>
          }
        />

        {/* Auth Routes */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              role === "admin"?(
                <Navigate to="/adminhome"/>
              ):(
              <Navigate to="/userhome" />
              )
            ) : (
              <LandingLayout>
              <Login setIsAuthenticated={setIsAuthenticated} setRole={setRole} />
              </LandingLayout>
            )
          }
        />
        <Route
          path="/signup"
          element={
            isAuthenticated ? (
              <Navigate to="/userhome" />
            ) : (
              <LandingLayout>
              <Register setIsAuthenticated={setIsAuthenticated} setRole={setRole} />
              </LandingLayout>
            )
          }
        />

        {/* Protected Routes */}
        <Route
          path="/userhome"
          element={
            isAuthenticated && role === "user" ? (
              <UserLayout>
                <UserHome />
              </UserLayout>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
        path="/adminhome"
        element={
          isAuthenticated && role === "admin" ? (
            <UserLayout>
              <AdminHome/>
            </UserLayout>
          ) : (
            <Navigate to="/login" />
          )
        }
        />
        <Route
  path="/jobs"
  element={
    isAuthenticated && role === "user" ? (
      <UserLayout>
        <Jobs />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/training"
  element={
    isAuthenticated && role === "user" ? (
      <UserLayout>
        <Training />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/schemas"
  element={
    isAuthenticated  && role === "user"? (
      <UserLayout>
        <Schemas />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/adminhome/addjob"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <AddJob />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>

        <Route
  path="/adminhome/managejobs"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <ManageJobs />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/adminhome/addtraining"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <AddTraining />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>

        <Route
  path="/adminhome/managetrainings"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <ManageTrainings />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/adminhome/addscheme"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <AddSchemes />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>

        <Route
  path="/adminhome/manageschemes"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <ManageSchemes />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/jobapplication/:jobId"
  element={
    isAuthenticated && role === "user" ? (
      <UserLayout>
        <JobApplication />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/adminhome/manageapplications"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <ManageApplications />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/trainingapplication/:trainingId"
  element={
    isAuthenticated && role === "user" ? (
      <UserLayout>
        <TrainingApplication />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/adminhome/managetrainingapplications"
  element={
    isAuthenticated && role === "admin" ? (
      <UserLayout>
        <ManageTrainingApplications />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route
  path="/aboutcontact"
  element={
    isAuthenticated && role === "user" ? (
      <UserLayout>
        <AboutContact />
      </UserLayout>
    ) : (
      <Navigate to="/login" />
    )
  }
/>
<Route path="/saved" element={<SavedItems />} />

        {/* Catch-all */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? role ==="admin" ? "/adminhome" : "/userhome" : "/"} />}
        />
      </Routes>
    
  );
}

export default App;
