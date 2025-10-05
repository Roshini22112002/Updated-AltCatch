// import React, { useState } from "react";
// import { Box, Paper, Typography, TextField, Button, Grid } from "@mui/material";
// import GoogleIcon from "@mui/icons-material/Google";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";
// import { useGoogleLogin } from '@react-oauth/google';
// import Navbar from "./Navbar"; // include Navbar here

// const Signup = ({ setIsAuthenticated,setRole }) => {
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     password: "",
//     phone: "",
//     location: "",
//   });
//   const navigate = useNavigate();

//   const handleRegister = async (e) => {
//     e.preventDefault();

//     // ✅ Frontend validation
//     if (!form.name || !form.email || !form.password || !form.phone || !form.location) {
//       alert("All fields are required");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:4000/api/auth/user/register", form);

//       alert(res.data.message);

//       if (res.data.usertoken) {
//         localStorage.setItem("token", res.data.usertoken);
//         localStorage.setItem("role","user");
//         setIsAuthenticated(true);
//         setRole("user")
//         navigate("/userhome");
//       }
//     } catch (err) {
//       console.error(err.response?.data);
//       alert(err.response?.data?.message || "Registration failed");
//     }
//   };
//   const googleLogin = useGoogleLogin({
//     onSuccess: async (tokenResponse) => {
//       try {
//         const res = await axios.post("http://localhost:4000/api/auth/google-login", {
//           token: tokenResponse.credential || tokenResponse.access_token,
//         });
//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("role", res.data.role);
//         navigate(res.data.role === "admin" ? "/adminhome" : "/userhome");
//       } catch (err) {
//         console.error("Google signup backend error:", err);
//         alert("Google signup failed");
//       }
//     },
//     onError: () => alert("Google login failed"),
//   });

//   return (
//     <>
//       <Navbar />
//       <Box
//         sx={{
//           minHeight: "100vh",
//           backgroundImage: "url('/images/Home.jpg')",
//           backgroundSize: "cover",
//           backgroundPosition: "center",
//           backgroundRepeat: "no-repeat",
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           p: 2,
//           pt: 10,
//         }}
//       >
//         <Paper
//           sx={{
//             maxWidth: 400,
//             width: "100%",
//             p: 3,
//             bgcolor: "rgba(0,0,0,0.4)",
//             color: "white",
//             borderRadius: 3,
//             backdropFilter: "blur(6px)",
//             boxShadow: 6,
//           }}
//         >
//           <Typography variant="h4" align="center" gutterBottom>
//             Sign Up
//           </Typography>

//           <TextField
//             fullWidth
//             label="Username"
//             margin="dense"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//             InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//           />
//           <TextField
//             fullWidth
//             label="Email"
//             margin="dense"
//             type="email"
//             value={form.email}
//             onChange={(e) => setForm({ ...form, email: e.target.value })}
//             InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//             InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//           />
//           <TextField
//             fullWidth
//             label="Password"
//             margin="dense"
//             type="password"
//             value={form.password}
//             onChange={(e) => setForm({ ...form, password: e.target.value })}
//             InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//             InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//           />
//           <TextField
//             fullWidth
//             label="Phone"
//             margin="dense"
//             type="tel"
//             value={form.phone}
//             onChange={(e) => setForm({ ...form, phone: e.target.value })}
//             InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//             InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//           />
//           <TextField
//             fullWidth
//             label="Location"
//             margin="dense"
//             value={form.location}
//             onChange={(e) => setForm({ ...form, location: e.target.value })}
//             InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
//             InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
//           />

//           <Button
//             fullWidth
//             variant="contained"
//             sx={{ mt: 2, mb: 1 }}
//             onClick={handleRegister}
//           >
//             Sign Up
//           </Button>

//           <Button
//             fullWidth
//             variant="outlined"
//             startIcon={<GoogleIcon />}
//             sx={{
//               color: "white",
//               borderColor: "white",
//               "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "white" },
//               mb: 1,
//             }}
//             onClick={() => googleLogin()}
//           >
//             Continue with Google
//           </Button>

//           <Grid container justifyContent="center">
//             <Typography variant="body2">
//               Already have an account?{" "}
//               <Button component={Link} to="/login" sx={{ color: "#90caf9" }}>
//                 Login
//               </Button>
//             </Typography>
//           </Grid>
//         </Paper>
//       </Box>
//     </>
//   );
// };

// export default Signup;
import React, { useState } from "react";
import { Box, Paper, Typography, TextField, Button, Grid } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useGoogleLogin } from '@react-oauth/google';
import Navbar from "./Navbar"; // include Navbar here

const Signup = ({ setIsAuthenticated, setRole }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    location: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const tempErrors = {};

    if (!form.name.trim()) tempErrors.name = "Name is required";

    if (!form.email.trim()) tempErrors.email = "Email is required";
    else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(form.email))
      tempErrors.email = "Email must be a valid @gmail.com address";

    if (!form.phone.trim()) tempErrors.phone = "Phone is required";
    else if (!/^\+\d{1,3}\d{10}$/.test(form.phone))
      tempErrors.phone = "Phone must include country code, e.g., +911234567890";

    if (!form.location.trim()) tempErrors.location = "Location is required";

    if (!form.password.trim()) tempErrors.password = "Password is required";
    else if (form.password.length < 6)
      tempErrors.password = "Password must be at least 6 characters";
    else if (!/(?=.*[a-z])/.test(form.password))
      tempErrors.password = "Password must include at least one lowercase letter";
    else if (!/(?=.*[A-Z])/.test(form.password))
      tempErrors.password = "Password must include at least one uppercase letter";
    else if (!/(?=.*\d)/.test(form.password))
      tempErrors.password = "Password must include at least one number";
    else if (!/(?=.*[!@#$%^&*])/.test(form.password))
      tempErrors.password = "Password must include at least one special character (!@#$%^&*)";

    setErrors(tempErrors);

    return Object.keys(tempErrors).length === 0;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:4000/api/auth/user/register", form);

      if (res.data.usertoken) {
        localStorage.setItem("token", res.data.usertoken);
        localStorage.setItem("role", "user");
        setIsAuthenticated(true);
        setRole("user");
        navigate("/userhome");
      }
    } catch (err) {
      console.error(err.response?.data);
      if (err.response?.data?.message) {
        setErrors({ server: err.response.data.message });
      }
    }
  };

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      try {
        const res = await axios.post("http://localhost:4000/api/auth/google-login", {
          token: tokenResponse.credential || tokenResponse.access_token,
        });
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("role", res.data.role);
        navigate(res.data.role === "admin" ? "/adminhome" : "/userhome");
      } catch (err) {
        console.error("Google signup backend error:", err);
        setErrors({ server: "Google signup failed" });
      }
    },
    onError: () => setErrors({ server: "Google login failed" }),
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // Clear error on change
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
            Sign Up
          </Typography>

          {errors.server && (
            <Typography color="error" variant="body2" align="center">
              {errors.server}
            </Typography>
          )}

          <TextField
            fullWidth
            label="Username"
            margin="dense"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <TextField
            fullWidth
            label="Email"
            margin="dense"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            error={!!errors.email}
            helperText={errors.email}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <TextField
            fullWidth
            label="Password"
            margin="dense"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            error={!!errors.password}
            helperText={errors.password}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <TextField
            fullWidth
            label="Phone (+CountryCode)"
            margin="dense"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            error={!!errors.phone}
            helperText={errors.phone}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <TextField
            fullWidth
            label="Location"
            margin="dense"
            name="location"
            value={form.location}
            onChange={handleChange}
            error={!!errors.location}
            helperText={errors.location}
            InputLabelProps={{ style: { color: "white", fontSize: 14 } }}
            InputProps={{ style: { color: "white", height: 40, fontSize: 14 } }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{ mt: 2, mb: 1 }}
            onClick={handleRegister}
          >
            Sign Up
          </Button>

          <Button
            fullWidth
            variant="outlined"
            startIcon={<GoogleIcon />}
            sx={{
              color: "white",
              borderColor: "white",
              "&:hover": { backgroundColor: "rgba(255,255,255,0.1)", borderColor: "white" },
              mb: 1,
            }}
            onClick={() => googleLogin()}
          >
            Continue with Google
          </Button>

          <Grid container justifyContent="center">
            <Typography variant="body2">
              Already have an account?{" "}
              <Button component={Link} to="/login" sx={{ color: "#90caf9" }}>
                Login
              </Button>
            </Typography>
          </Grid>
        </Paper>
      </Box>
    </>
  );
};

export default Signup;
