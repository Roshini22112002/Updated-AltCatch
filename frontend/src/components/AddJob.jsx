// // import React, { useState } from "react";
// // import { Box, TextField, Button, Typography } from "@mui/material";
// // import axios from "axios";
// // import { useNavigate } from "react-router-dom";

// // const AddJob = () => {
// //   const navigate=useNavigate();
// //   const [form, setForm] = useState({
// //     title: "",
// //     company: "",
// //     location: "",
// //     salary: "",
// //     description: "",
// //   });

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       const token = localStorage.getItem("token"); // Admin JWT token
// //       await axios.post("http://localhost:4000/api/jobs", form, {
// //         headers: { Authorization: `Bearer ${token}` },
// //       });
// //       alert("Job added successfully!");
// //       setForm({ title: "", company: "", location: "", salary: "", description: "" });
// //       navigate("/adminhome/managejobs")
// //     } catch (err) {
// //       console.error(err.response?.data);
// //       alert(err.response?.data?.message || "Failed to add job");
// //     }
// //   };

// //   return (
// //     <Box sx={{ maxWidth: 600, mx: "auto", mt: 5, p: 3, bgcolor: "#f0f0f0", borderRadius: 2 }}>
// //       <Typography variant="h5" gutterBottom>Add Job</Typography>
// //       <form onSubmit={handleSubmit}>
// //         <TextField
// //           fullWidth
// //           label="Job Title"
// //           margin="dense"
// //           value={form.title}
// //           onChange={(e) => setForm({ ...form, title: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="Company"
// //           margin="dense"
// //           value={form.company}
// //           onChange={(e) => setForm({ ...form, company: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="Location"
// //           margin="dense"
// //           value={form.location}
// //           onChange={(e) => setForm({ ...form, location: e.target.value })}
// //         />
// //         <TextField
// //           fullWidth
// //           label="Salary"
// //           margin="dense"
// //           value={form.salary}
// //           onChange={(e) => setForm({ ...form, salary: e.target.value })}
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
// //         <Button type="submit" variant="contained" sx={{ mt: 2 }}>
// //           Add Job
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

// // export default AddJob;
// import React, { useState } from "react";
// import { Box, TextField, Button, Typography, Stack } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// const AddJob = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     title: "",
//     company: "",
//     location: "",
//     salary: "",
//     description: "",
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const token = localStorage.getItem("token"); // Admin JWT token
//       await axios.post("http://localhost:4000/api/jobs", form, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       alert("Job added successfully!");
//       setForm({ title: "", company: "", location: "", salary: "", description: "" });
//       navigate("/adminhome/managejobs");
//     } catch (err) {
//       console.error(err.response?.data);
//       alert(err.response?.data?.message || "Failed to add job");
//     }
//   };

//   return (
//     <Box
//       sx={{
//         maxWidth: 600,
//         mx: "auto",
//         mt: 8,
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
//           background: "linear-gradient(to right, #1976d2, #42a5f5)",
//           WebkitBackgroundClip: "text",
//           WebkitTextFillColor: "transparent",
//           textAlign: "center",
//         }}
//       >
//         Add New Job
//       </Typography>

//       <form onSubmit={handleSubmit}>
//         <Stack spacing={2}>
//           <TextField
//             fullWidth
//             label="Job Title"
//             value={form.title}
//             onChange={(e) => setForm({ ...form, title: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Company"
//             value={form.company}
//             onChange={(e) => setForm({ ...form, company: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Location"
//             value={form.location}
//             onChange={(e) => setForm({ ...form, location: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Salary"
//             value={form.salary}
//             onChange={(e) => setForm({ ...form, salary: e.target.value })}
//           />
//           <TextField
//             fullWidth
//             label="Description"
//             multiline
//             rows={4}
//             value={form.description}
//             onChange={(e) => setForm({ ...form, description: e.target.value })}
//           />

//           <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
//             <Button type="submit" variant="contained" color="primary">
//               Add Job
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

// export default AddJob;
import React, { useState } from "react";
import { Box, TextField, Button, Typography, Stack } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddJob = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    salary: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};

    // Job title validation: required + starts with capital letter
    if (!form.title.trim()) tempErrors.title = "Job title is required";
    else if (!/^[A-Z]/.test(form.title)) tempErrors.title = "Job title must start with a capital letter";

    if (!form.company.trim()) tempErrors.company = "Company is required";
    if (!form.location.trim()) tempErrors.location = "Location is required";

    if (!form.salary.trim()) tempErrors.salary = "Salary is required";
    else if (!/^\d+$/.test(form.salary)) tempErrors.salary = "Salary must be a number";

    if (!form.description.trim()) tempErrors.description = "Description is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:4000/api/jobs", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({ title: "", company: "", location: "", salary: "", description: "" });
      navigate("/adminhome/managejobs");
    } catch (err) {
      console.error(err.response?.data);
      setErrors({ server: err.response?.data?.message || "Failed to add job" });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear field error on change
  };

  return (
    <Box
      sx={{
        maxWidth: 600,
        mx: "auto",
        mt: 8,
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
          background: "linear-gradient(to right, #1976d2, #42a5f5)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center",
        }}
      >
        Add New Job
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
            label="Job Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            error={!!errors.title}
            helperText={errors.title}
          />
          <TextField
            fullWidth
            label="Company"
            name="company"
            value={form.company}
            onChange={handleChange}
            error={!!errors.company}
            helperText={errors.company}
          />
          <TextField
            fullWidth
            label="Location"
            name="location"
            value={form.location}
            onChange={handleChange}
            error={!!errors.location}
            helperText={errors.location}
          />
          <TextField
            fullWidth
            label="Salary"
            name="salary"
            value={form.salary}
            onChange={handleChange}
            error={!!errors.salary}
            helperText={errors.salary}
          />
          <TextField
            fullWidth
            label="Description"
            name="description"
            multiline
            rows={4}
            value={form.description}
            onChange={handleChange}
            error={!!errors.description}
            helperText={errors.description}
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Add Job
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

export default AddJob;
