// // import React, { useState } from "react";
// // import { Box, TextField, Button, Typography } from "@mui/material";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // const AddSchemes = () => {
// //   const navigate=useNavigate();
// //   const [form, setForm] = useState({
// //     name: "",
// //     description:"",
// //     eligibility:"",
// //     lastDate:"",
// //     link:"",
// //   });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const token = localStorage.getItem("token"); 
// //       await axios.post("http://localhost:4000/api/schemes", form, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       alert("Schemes added successfully!");
// //       setForm({ name: "",description: "",eligibility:"",lastDate:"",link:"",});
// //       navigate("/adminhome/manageschemes")
// //     } catch (err) {
// //       console.error(err.response?.data);
// //       alert(err.response?.data?.message || "Failed to add schemes");
// //     }
// //   };

// //   return (
// //     <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3, bgcolor: "#f0f0f0", borderRadius: 2 }}>
// //       <Typography variant="h5" gutterBottom>Add Scheme</Typography>
// //       <form onSubmit={handleSubmit}>
// //         <TextField
// //           fullWidth
// //           label="Scheme Name"
// //           margin="dense"
// //           value={form.name}
// //           onChange={(e) => setForm({ ...form, name: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="Description"
// //           margin="dense"
// //           multiline
// //           rows={4}
// //           value={form.description}
// //           onChange={(e) => setForm({ ...form, description: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="Eligibility"
// //           margin="dense"
// //           value={form.eligibility}
// //           onChange={(e) => setForm({ ...form, eligibility: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="LastDate"
// //           type="date"
// //           margin="dense"
// //           InputLabelProps={{ shrink: true }}
// //           value={form.lastDate}
// //           onChange={(e) => setForm({ ...form, lastDate: e.target.value })}
// //         />
// //          <TextField
// //           fullWidth
// //           label="Application Link"
// //           margin="dense"
// //           value={form.link}
// //           onChange={(e) => setForm({ ...form, link: e.target.value })}
// //         />
// //         <Button type="submit" variant="contained" sx={{ mt: 2 }}>
// //           Add Schemes
// //         </Button>
// //         <Button
// //             type="button"
// //             variant="outlined"
// //             color="secondary"
// //             onClick={() => navigate("/adminhome")}
// //           >
// //             Go Back Home
// //           </Button>
// //       </form>
// //     </Box>
// //   );
// // };

// // export default AddSchemes;
// import React, { useState } from "react";
// import { Box, TextField, Button, Typography, Stack } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const AddSchemes = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     description: "",
//     eligibility: "",
//     lastDate: "",
//     link: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const token = localStorage.getItem("token");
//       await axios.post("http://localhost:4000/api/schemes", form, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       alert("Scheme added successfully!");
//       setForm({ name: "", description: "", eligibility: "", lastDate: "", link: "" });
//       navigate("/adminhome/manageschemes");
//     } catch (err) {
//       console.error(err.response?.data);
//       alert(err.response?.data?.message || "Failed to add scheme");
//     }
//   };

//   return (
//     <Box
//       sx={{
//         maxWidth: 600,
//         mx: "auto",
//         mt: 12, // increased margin to separate from navbar
//         p: 4,
//         bgcolor: "#f9f9f9",
//         borderRadius: 3,
//         boxShadow: 4,
//       }}
//     >
//       <Typography
//         variant="h5"
//         gutterBottom
//         sx={{
//           mb: 4,
//           fontWeight: "bold",
//           textAlign: "center",
//           background: "linear-gradient(to right, #1976d2, #42a5f5)",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//         }}
//       >
//         Add New Scheme
//       </Typography>

//       <form onSubmit={handleSubmit}>
//         <Stack spacing={2}>
//           <TextField
//             fullWidth
//             label="Scheme Name"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Description"
//             multiline
//             rows={3}
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Eligibility"
//             value={form.eligibility}
//             onChange={(e) => setForm({ ...form, eligibility: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             type="date"
//             label="Last Date"
//             InputLabelProps={{ shrink: true }}
//             value={form.lastDate}
//             onChange={(e) => setForm({ ...form, lastDate: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Application Link"
//             value={form.link}
//             onChange={(e) => setForm({ ...form, link: e.target.value })}
//           />

//           <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
//             <Button type="submit" variant="contained" color="primary">
//               Add Scheme
//             </Button>
//             <Button
//               type="button"
//               variant="outlined"
//               color="secondary"
//               onClick={() => navigate("/adminhome")}
//             >
//               Go Back Home
//             </Button>
//           </Stack>
//         </Stack>
//       </form>
//     </Box>
//   );
// };

// export default AddSchemes;
import React, { useState } from "react";
import { Box, TextField, Button, Typography, Stack } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddSchemes = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    description: "",
    eligibility: "",
    lastDate: "",
    link: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};

    if (!form.name.trim()) tempErrors.name = "Scheme name is required";
    if (!form.description.trim()) tempErrors.description = "Description is required";
    if (!form.eligibility.trim()) tempErrors.eligibility = "Eligibility is required";
    if (!form.lastDate) tempErrors.lastDate = "Last date is required";

    // If eligibility is "fisherman", link is required
    if (form.eligibility.toLowerCase() === "fisherman") {
      if (!form.link.trim()) tempErrors.link = "Application link is required for fishermen";
      else {
        // Validate URL format
        try {
          new URL(form.link);
        } catch {
          tempErrors.link = "Enter a valid URL (starting with http/https)";
        }
      }
    } else if (form.link) {
      // If link is provided, validate URL format
      try {
        new URL(form.link);
      } catch {
        tempErrors.link = "Enter a valid URL (starting with http/https)";
      }
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:4000/api/schemes", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm({ name: "", description: "", eligibility: "", lastDate: "", link: "" });
      navigate("/adminhome/manageschemes");
    } catch (err) {
      console.error(err.response?.data);
      setErrors({ server: err.response?.data?.message || "Failed to add scheme" });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear error for field
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        mt: 12,
        p: 4,
        bgcolor: "#f9f9f9",
        borderRadius: 3,
        boxShadow: 4,
      }}
    >
      <Typography
        variant="h5"
        gutterBottom
        sx={{
          mb: 4,
          fontWeight: "bold",
          textAlign: "center",
          background: "linear-gradient(to right, #1976d2, #42a5f5)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Add New Scheme
      </Typography>

      {errors.server && (
        <Typography color="error" variant="body2" sx={{ mb: 2 }}>
          {errors.server}
        </Typography>
      )}

      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            fullWidth
            label="Scheme Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
          />
          <TextField
            fullWidth
            label="Description"
            name="description"
            multiline
            rows={3}
            value={form.description}
            onChange={handleChange}
            error={!!errors.description}
            helperText={errors.description}
          />
          <TextField
            fullWidth
            label="Eligibility"
            name="eligibility"
            value={form.eligibility}
            onChange={handleChange}
            error={!!errors.eligibility}
            helperText={errors.eligibility}
          />
          <TextField
            fullWidth
            type="date"
            label="Last Date"
            name="lastDate"
            InputLabelProps={{ shrink: true }}
            value={form.lastDate}
            onChange={handleChange}
            error={!!errors.lastDate}
            helperText={errors.lastDate}
          />
          <TextField
            fullWidth
            label="Application Link"
            name="link"
            value={form.link}
            onChange={handleChange}
            error={!!errors.link}
            helperText={errors.link}
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Add Scheme
            </Button>
            <Button
              type="button"
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/adminhome")}
            >
              Go Back Home
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default AddSchemes;
