
// import React, { useState, useEffect } from "react";
// import {
//   Container,
//   Typography,
//   TextField,
//   Button,
//   Card,
//   CardContent,
//   CardActions,
// } from "@mui/material";
// import { useParams, useNavigate } from "react-router-dom";
// import axios from "axios";

// const JobApplication = () => {
//   const { jobId } = useParams(); // get job ID from URL
//   const navigate = useNavigate();
//   const [job, setJob] = useState({});
//   const [form, setForm] = useState({
//     name: "",
//     age: "",
//     gender: "",
//     address: "",
//     phone: "",
//     idNumber: "",
//     bankAccount: "",
//   });

//   // fetch job details to display
//   useEffect(() => {
//     axios
//       .get(`http://localhost:4000/api/jobs/${jobId}`)
//       .then((res) => setJob(res.data))
//       .catch((err) => console.log(err));
//   }, [jobId]);

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async () => {
//     try {
//       await axios.post("http://localhost:4000/api/jobApplications", {
//         jobId,
//         jobName: job.title,
//         ...form,
//       });
//       alert("Application submitted successfully!");
//       navigate("/jobs"); // go back to job listings
//     } catch (err) {
//       console.error(err);
//       alert("Error submitting application");
//     }
//   };

//   return (
//     <Container maxWidth="sm" sx={{ pt: 10 }}>
//       <Card
//         sx={{
//           borderRadius: 3,
//           boxShadow: 5,
//           bgcolor: "#f9f9f9",
//           p: 2,
//         }}
//       >
//         <CardContent>
//           <Typography
//             variant="h5"
//             gutterBottom
//             sx={{ fontWeight: "bold", mb: 3, color: "#0277bd" }}
//           >
//             Apply for: {job.title}
//           </Typography>

//           {[
//             "name",
//             "age",
//             "gender",
//             "address",
//             "phone",
//             "idNumber",
//             "bankAccount",
//           ].map((field) => (
//             <TextField
//               key={field}
//               label={field.replace(/([A-Z])/g, " $1")}
//               name={field}
//               fullWidth
//               margin="normal"
//               value={form[field]}
//               onChange={handleChange}
//               sx={{ bgcolor: "white", borderRadius: 1 }}
//             />
//           ))}
//         </CardContent>

//         <CardActions>
//           <Button
//             fullWidth
//             variant="contained"
//             sx={{
//               mt: 1,
//               background: "linear-gradient(to right, #0288d1, #4fc3f7)",
//               fontWeight: "bold",
//               color: "#fff",
//               "&:hover": {
//                 background: "linear-gradient(to right, #0277bd, #0288d1)",
//               },
//             }}
//             onClick={handleSubmit}
//           >
//             Submit Application
//           </Button>
//         </CardActions>
//       </Card>
//     </Container>
//   );
// };

// export default JobApplication;
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  CardActions,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const JobApplication = () => {
  const { jobId } = useParams(); // get job ID from URL
  const navigate = useNavigate();

  const [job, setJob] = useState({});
  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    address: "",
    phone: "",
    idNumber: "",
    bankAccount: "",
  });
  const [errors, setErrors] = useState({});

  // fetch job details to display
  useEffect(() => {
    axios
      .get(`http://localhost:4000/api/jobs/${jobId}`)
      .then((res) => setJob(res.data))
      .catch((err) => console.log(err));
  }, [jobId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.age || isNaN(form.age) || Number(form.age) <= 0)
      newErrors.age = "Age must be a valid number";

    if (!form.gender) newErrors.gender = "Gender is required";

    if (!form.address.trim()) newErrors.address = "Address is required";

    const phoneRegex = /^\+\d{1,4}\d{6,14}$/;
    if (!phoneRegex.test(form.phone))
      newErrors.phone = "Phone must include country code, e.g., +911234567890";

    const idRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d]+$/;
    if (!idRegex.test(form.idNumber))
      newErrors.idNumber = "ID must include letters and numbers";

    const bankRegex = /^\d{11}$/;
    if (!bankRegex.test(form.bankAccount))
      newErrors.bankAccount = "Bank Account must be exactly 11 digits";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await axios.post("http://localhost:4000/api/jobApplications", {
        jobId,
        jobName: job.title,
        ...form,
      });
      alert("Application submitted successfully!");
      navigate("/jobs"); // go back to job listings
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 10 }}>
      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 5,
          bgcolor: "#f9f9f9",
          p: 2,
        }}
      >
        <CardContent>
          <Typography
            variant="h5"
            gutterBottom
            sx={{ fontWeight: "bold", mb: 3, color: "#0277bd" }}
          >
            Apply for: {job.title}
          </Typography>

          <TextField
            label="Name"
            name="name"
            fullWidth
            margin="normal"
            value={form.name}
            onChange={handleChange}
            error={!!errors.name}
            helperText={errors.name}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <TextField
            label="Age"
            name="age"
            type="number"
            fullWidth
            margin="normal"
            value={form.age}
            onChange={handleChange}
            error={!!errors.age}
            helperText={errors.age}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <FormControl
            component="fieldset"
            margin="normal"
            error={!!errors.gender}
          >
            <FormLabel component="legend">Gender</FormLabel>
            <RadioGroup
              row
              name="gender"
              value={form.gender}
              onChange={handleChange}
            >
              <FormControlLabel value="male" control={<Radio />} label="Male" />
              <FormControlLabel
                value="female"
                control={<Radio />}
                label="Female"
              />
              <FormControlLabel value="other" control={<Radio />} label="Other" />
            </RadioGroup>
            {errors.gender && (
              <Typography color="error" variant="caption">
                {errors.gender}
              </Typography>
            )}
          </FormControl>

          <TextField
            label="Address"
            name="address"
            fullWidth
            margin="normal"
            value={form.address}
            onChange={handleChange}
            error={!!errors.address}
            helperText={errors.address}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <TextField
            label="Phone (+CountryCode)"
            name="phone"
            fullWidth
            margin="normal"
            value={form.phone}
            onChange={handleChange}
            error={!!errors.phone}
            helperText={errors.phone}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <TextField
            label="ID Number"
            name="idNumber"
            fullWidth
            margin="normal"
            value={form.idNumber}
            onChange={handleChange}
            error={!!errors.idNumber}
            helperText={errors.idNumber}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />

          <TextField
            label="Bank Account (11 digits)"
            name="bankAccount"
            fullWidth
            margin="normal"
            value={form.bankAccount}
            onChange={handleChange}
            error={!!errors.bankAccount}
            helperText={errors.bankAccount}
            sx={{ bgcolor: "white", borderRadius: 1 }}
          />
        </CardContent>

        <CardActions>
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 1,
              background: "linear-gradient(to right, #0288d1, #4fc3f7)",
              fontWeight: "bold",
              color: "#fff",
              "&:hover": {
                background: "linear-gradient(to right, #0277bd, #0288d1)",
              },
            }}
            onClick={handleSubmit}
          >
            Submit Application
          </Button>
        </CardActions>
      </Card>
    </Container>
  );
};

export default JobApplication;
