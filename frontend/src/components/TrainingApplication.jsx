
// import React, { useState } from "react";
// import {
//   Container,
//   TextField,
//   Button,
//   Typography,
//   Card,
//   CardContent,
//   CardActions,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";

// function loadScript(src) {
//   return new Promise((resolve) => {
//     const script = document.createElement("script");
//     script.src = src;
//     script.onload = () => resolve(true);
//     script.onerror = () => resolve(false);
//     document.body.appendChild(script);
//   });
// }

// const TrainingApplication = ({ trainingId, trainingName }) => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     amount: 100,
//     paymentStatus: "Pending", // default
//   });

//   const handleChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   // Apply without paying
//   const handleApply = async () => {
//     try {
//       await axios.post("http://localhost:4000/api/trainingApplications", {
//         trainingId,
//         trainingName,
//         ...form,
//       });
//       alert("Application submitted! Payment is optional.");
//       navigate("/training");
//     } catch (err) {
//       console.error(err);
//       alert("Error submitting application");
//     }
//   };

//   const handlePay = async () => {
//     const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

//     if (!res) {
//       alert("Razorpay SDK failed to load. Are you online?");
//       return;
//     }

//     const options = {
//       key: "rzp_test_ROHSR3AUljEmeH", // Replace with your Test Key ID
//       amount: form.amount * 100, // amount in paise
//       currency: "INR",
//       name: "AltCatch Training",
//       description: `Training: ${trainingName}`,
//       handler: async function (response) {
//         try {
//           await axios.post("http://localhost:4000/api/trainingApplications", {
//             trainingId,
//             trainingName,
//             ...form,
//             paymentStatus: "Paid",
//           });
//           alert("Payment successful and application submitted!");
//           navigate("/training");
//         } catch (err) {
//           console.error(err);
//           alert("Failed to save application after payment");
//         }
//       },
//       prefill: {
//         name: form.name,
//         email: form.email,
//         contact: form.phone,
//       },
//       theme: {
//         color: "#3399cc",
//       },
//     };

//     const paymentObject = new window.Razorpay(options);
//     paymentObject.open();
//   };

//   return (
//     <Container maxWidth="sm" sx={{ pt: 10 }}>
//       <Card sx={{ borderRadius: 3, boxShadow: 5, p: 3 }}>
//         <CardContent>
//           <Typography
//             variant="h6"
//             gutterBottom
//             sx={{ fontWeight: "bold", mb: 3, color: "#0277bd" }}
//           >
//             Apply for: {trainingName}
//           </Typography>

//           {["name", "email", "phone"].map((field) => (
//             <TextField
//               key={field}
//               label={field.charAt(0).toUpperCase() + field.slice(1)}
//               name={field}
//               fullWidth
//               size="small"
//               margin="normal"
//               value={form[field]}
//               onChange={handleChange}
//             />
//           ))}

//           <Typography sx={{ mt: 2, fontWeight: "bold" }}>
//             Payment (advance booking confirm): ₹{form.amount}
//           </Typography>
//         </CardContent>

//         <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
//           <Button
//             variant="contained"
//             color="success"
//             onClick={handlePay}
//             sx={{
//               flex: 1,
//               mr: 1,
//               background: "linear-gradient(to right, #43a047, #66bb6a)",
//               "&:hover": { background: "linear-gradient(to right, #388e3c, #43a047)" },
//             }}
//           >
//             Pay & Apply
//           </Button>

//           <Button
//             variant="contained"
//             color="primary"
//             onClick={handleApply}
//             sx={{
//               flex: 1,
//               ml: 1,
//               background: "linear-gradient(to right, #0288d1, #4fc3f7)",
//               "&:hover": { background: "linear-gradient(to right, #0277bd, #0288d1)" },
//             }}
//           >
//             Apply Without Payment
//           </Button>
//         </CardActions>
//       </Card>
//     </Container>
//   );
// };

// export default TrainingApplication;
import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  CardActions,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function loadScript(src) {
  return new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

const TrainingApplication = ({ trainingId, trainingName }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    amount: 100,
    paymentStatus: "Pending",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Validation function
  const validate = () => {
    const tempErrors = {};
    if (!form.name.trim()) tempErrors.name = "Name is required";

    if (!form.email.trim()) tempErrors.email = "Email is required";
    else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(form.email))
      tempErrors.email = "Email must be a valid @gmail.com address";

    if (!form.phone.trim()) tempErrors.phone = "Phone number is required";
    else if (!/^\+\d{1,4}\d{6,14}$/.test(form.phone))
      tempErrors.phone = "Phone must include country code (+91...)";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  // Apply without payment
  const handleApply = async () => {
    if (!validate()) return;

    try {
      await axios.post("http://localhost:4000/api/trainingApplications", {
        trainingId,
        trainingName,
        ...form,
      });
      alert("Application submitted! Payment is optional.");
      navigate("/training");
    } catch (err) {
      console.error(err);
      alert("Error submitting application");
    }
  };

  // Apply with payment
  const handlePay = async () => {
    if (!validate()) return;

    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");

    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const options = {
      key: "rzp_test_ROHSR3AUljEmeH",
      amount: form.amount * 100,
      currency: "INR",
      name: "AltCatch Training",
      description: `Training: ${trainingName}`,
      handler: async function () {
        try {
          await axios.post("http://localhost:4000/api/trainingApplications", {
            trainingId,
            trainingName,
            ...form,
            paymentStatus: "Paid",
          });
          alert("Payment successful and application submitted!");
          navigate("/training");
        } catch (err) {
          console.error(err);
          alert("Failed to save application after payment");
        }
      },
      prefill: {
        name: form.name,
        email: form.email,
        contact: form.phone,
      },
      theme: { color: "#3399cc" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  return (
    <Container maxWidth="sm" sx={{ pt: 10 }}>
      <Card sx={{ borderRadius: 3, boxShadow: 5, p: 3 }}>
        <CardContent>
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: "bold", mb: 3, color: "#0277bd" }}
          >
            Apply for: {trainingName}
          </Typography>

          {["name", "email", "phone"].map((field) => (
            <TextField
              key={field}
              label={field.charAt(0).toUpperCase() + field.slice(1)}
              name={field}
              fullWidth
              size="small"
              margin="normal"
              value={form[field]}
              onChange={handleChange}
              error={!!errors[field]}
              helperText={errors[field]}
            />
          ))}

          <Typography sx={{ mt: 2, fontWeight: "bold" }}>
            Payment (advance booking confirm): ₹{form.amount}
          </Typography>
        </CardContent>

        <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
          <Button
            variant="contained"
            color="success"
            onClick={handlePay}
            sx={{
              flex: 1,
              mr: 1,
              background: "linear-gradient(to right, #43a047, #66bb6a)",
              "&:hover": {
                background: "linear-gradient(to right, #388e3c, #43a047)",
              },
            }}
          >
            Pay & Apply
          </Button>

          <Button
            variant="contained"
            color="primary"
            onClick={handleApply}
            sx={{
              flex: 1,
              ml: 1,
              background: "linear-gradient(to right, #0288d1, #4fc3f7)",
              "&:hover": {
                background: "linear-gradient(to right, #0277bd, #0288d1)",
              },
            }}
          >
            Apply Without Payment
          </Button>
        </CardActions>
      </Card>
    </Container>
  );
};

export default TrainingApplication;
