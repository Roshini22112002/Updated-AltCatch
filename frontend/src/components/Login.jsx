// import React, {useState } from "react";
// import { Box, Paper, Typography, TextField, Button, Grid } from "@mui/material";
// import GoogleIcon from "@mui/icons-material/Google";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import Navbar from "./Navbar"; 
// import { GoogleLogin } from "@react-oauth/google";

// const Login = ({ setIsAuthenticated,setRole }) => {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const[isAdmin,setIsAdmin]=useState(false);
//   const[error,setError]=useState("")
//   const navigate = useNavigate();
//   // useEffect(()=>{
//   //   if(isAuthenticated){
//   //     const role=localStorage.getItem("role");
//   //     if(role === "user") navigate("/userhome");
//   //     else if (role === "admin") navigate ("/adminhome")
//   //   }
//   // },[isAuthenticated,navigate])

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setError("");


//     if (!form.email || !form.password) {
//       alert("Email and password are required");
//       return;
//     }
//     const url=isAdmin
//     ? "http://localhost:4000/api/auth/admin/login" : "http://localhost:4000/api/auth/user/login";

//       try {
//        const res=await axios.post(url, form);
//        const token = res.data.usertoken || res.data.admintoken || res.data.token;
//         if (!token) {
//           setError("Login failed:invalid response from server");
//           return;
//         }
//           localStorage.setItem("token",token);
//           localStorage.setItem("role",isAdmin ? "admin" : "user");
//           setIsAuthenticated(true);
//           setRole(isAdmin ? "admin" : "user")
//           alert("Login Successfull")
//           navigate( isAdmin ?"/adminhome":"/userhome");
//       }catch (err) {
//         console.log("Login error",err.response?.data)
//         }
//         try{
//         const adminRes = await axios.post("http://localhost:4000/api/auth/admin/login", form)

//         if (adminRes.data.token) {
//           localStorage.setItem("token", adminRes.data.token);
//           localStorage.setItem("role", "admin");
//           setIsAuthenticated(true);
//           setRole("admin");
//           navigate("/adminhome");
//           return;
//         }
//       } catch (adminErr) {
//       console.log("Admin login failed:",adminErr.response?.data)
//         setError(err.response?.data?.message || "Invalid email or password");
//       }
//     };

//     return (
//       <>
//         <Navbar />
//         <Box
//           sx={{
//             minHeight: "100vh",
//             backgroundImage: "url('/images/Home.jpg')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             p: 2,
//             pt: 10,
//           }}
//         >
//           <Paper
//             sx={{
//               maxWidth: 400,
//               width: "100%",
//               p: 3,
//               bgcolor: "rgba(0,0,0,0.4)",
//               color: "white",
//               borderRadius: 3,
//               backdropFilter: "blur(6px)",
//               boxShadow: 6,
//             }}
//           >
//             <Typography variant="h4" align="center" gutterBottom>
//               {isAdmin ? "Admin Login" : "User Login"}
//             </Typography>

//             <TextField
//               fullWidth
//               label="Email"
//               margin="dense"
//               type="email"
//               value={form.email}
//               onChange={(e) => setForm({ ...form, email: e.target.value })}
//               InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//               InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//             />
//             <TextField
//               fullWidth
//               label="Password"
//               margin="dense"
//               type="password"
//               value={form.password}
//               onChange={(e) => setForm({ ...form, password: e.target.value })}
//               InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//               InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//             />

//             <Button
//               fullWidth
//               variant="contained"
//               sx={{ mt: 2, mb: 1 }}
//               onClick={handleLogin}
//             >
//               Login
//             </Button>

//             <Button
//               fullWidth
//               variant="outlined"
//               startIcon={<GoogleIcon />}
//               sx={{
//                 color: "white",
//                 borderColor: "white",
//                 "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "white" },
//                 mb: 1,
//               }}
//             >
//               Continue with Google
//             </Button>
//             <Grid container justifyContent="center" sx={{ mb: 1 }}>
//             <Button
//               onClick={() => setIsAdmin(!isAdmin)}
//               sx={{ color: "#90caf9" }}
//             >
//               {isAdmin ? "Switch to User Login" : "Switch to Admin Login"}
//             </Button>
//           </Grid>

//           {error && (
//             <Typography variant="body2" color="error" align="center" sx={{ mb: 1 }}>
//               {error}
//             </Typography>
//           )}


//             <Grid container justifyContent="center">
//               <Typography variant="body2">
//                 Don't have an account?{" "}
//                 <Button component={Link} to="/signup" sx={{ color: "#90caf9" }}>
//                   Sign Up
//                 </Button>
//               </Typography>
//             </Grid>
//           </Paper>
//         </Box>
//       </>
//     );
//   };
//   export default Login;
import React, { useState } from "react";
import { Box, Paper, Typography, TextField, Button, Grid } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar"; 
import { GoogleLogin } from "@react-oauth/google";

const Login = ({ setIsAuthenticated, setRole }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle traditional email/password login
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      alert("Email and password are required");
      return;
    }

    const url = isAdmin
      ? "http://localhost:4000/api/auth/admin/login"
      : "http://localhost:4000/api/auth/user/login";

    try {
      const res = await axios.post(url, form);
      const token = res.data.usertoken || res.data.admintoken || res.data.token;
      if (!token) {
        setError("Login failed: invalid response from server");
        return;
      }

      localStorage.setItem("token", token);
      localStorage.setItem("role", isAdmin ? "admin" : "user");
      setIsAuthenticated(true);
      setRole(isAdmin ? "admin" : "user");
      alert("Login Successful");
      navigate(isAdmin ? "/adminhome" : "/userhome");
    } catch (err) {
      console.log("Login error", err.response?.data);
      setError(err.response?.data?.message || "Invalid email or password");
    }
  };

  // Handle Google Login
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const res = await axios.post("http://localhost:4000/api/auth/google-login", {
        token: credentialResponse.credential,
      });

      const token = res.data.token;
      const role = res.data.role; // "user" or "admin"

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      setIsAuthenticated(true);
      setRole(role);
      navigate(role === "admin" ? "/adminhome" : "/userhome");
    } catch (err) {
      console.error("Google login backend error:", err);
      alert("Google login failed");
    }
  };

  return (
    <>
      <Navbar />
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: "url('/images/Home.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          p: 2,
          pt: 10,
        }}
      >
        <Paper
          sx={{
            maxWidth: 400,
            width: "100%",
            p: 3,
            bgcolor: "rgba(0,0,0,0.4)",
            color: "white",
            borderRadius: 3,
            backdropFilter: "blur(6px)",
            boxShadow: 6,
          }}
        >
          <Typography variant="h4" align="center" gutterBottom>
            {isAdmin ? "Admin Login" : "User Login"}
          </Typography>

          <TextField
            fullWidth
            label="Email"
            margin="dense"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />
          <TextField
            fullWidth
            label="Password"
            margin="dense"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, mb: 1 }}
            onClick={handleLogin}
          >
            Login
          </Button>

          {/* Google Login Button */}
          <GoogleLogin
            onSuccess={handleGoogleLogin}
            onError={() => {
              console.log("Google login failed");
              alert("Google login failed");
            }}
          />

          <Grid container justifyContent="center" sx={{ mt: 1, mb: 1 }}>
            <Button
              onClick={() => setIsAdmin(!isAdmin)}
              sx={{ color: "#90caf9" }}
            >
              {isAdmin ? "Switch to User Login" : "Switch to Admin Login"}
            </Button>
          </Grid>

          {error && (
            <Typography variant="body2" color="error" align="center" sx={{ mb: 1 }}>
              {error}
            </Typography>
          )}

          <Grid container justifyContent="center">
            <Typography variant="body2">
              Don't have an account?{" "}
              <Button component={Link} to="/signup" sx={{ color: "#90caf9" }}>
                Sign Up
              </Button>
            </Typography>
          </Grid>
        </Paper>
      </Box>
    </>
  );
};

export default Login;
