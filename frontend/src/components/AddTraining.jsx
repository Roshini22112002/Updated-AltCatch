import React, { useState } from "react";
import { Box, TextField, Button, Typography, Stack } from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AddTraining = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    location: "",
    startDate: "",
    endDate: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const tempErrors = {};

    // Title: required + starts with capital letter
    if (!form.title.trim()) tempErrors.title = "Title is required";
    else if (!/^[A-Z]/.test(form.title)) tempErrors.title = "Title must start with a capital letter";

    // Duration: required + alphanumeric
    if (!form.duration.trim()) tempErrors.duration = "Duration is required";
    else if (!/^[a-zA-Z0-9\s]+$/.test(form.duration)) tempErrors.duration = "Duration must be alphanumeric";

    if (!form.description.trim()) tempErrors.description = "Description is required";
    if (!form.location.trim()) tempErrors.location = "Location is required";
    if (!form.startDate) tempErrors.startDate = "Start date is required";
    if (!form.endDate) tempErrors.endDate = "End date is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:4000/api/trainings", form, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({ title: "", description: "", duration: "", location: "", startDate: "", endDate: "" });
      navigate("/adminhome/managetrainings");
    } catch (err) {
      console.error(err.response?.data);
      setErrors({ server: err.response?.data?.message || "Failed to add training" });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // clear field error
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
          background: "linear-gradient(to right, #1976d2, #42a5f5)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textAlign: "center",
        }}
      >
        Add New Training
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
            label="Training Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            error={!!errors.title}
            helperText={errors.title}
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
            label="Duration"
            name="duration"
            value={form.duration}
            onChange={handleChange}
            error={!!errors.duration}
            helperText={errors.duration}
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
            type="date"
            label="Start Date"
            name="startDate"
            InputLabelProps={{ shrink: true }}
            value={form.startDate}
            onChange={handleChange}
            error={!!errors.startDate}
            helperText={errors.startDate}
          />
          <TextField
            fullWidth
            type="date"
            label="End Date"
            name="endDate"
            InputLabelProps={{ shrink: true }}
            value={form.endDate}
            onChange={handleChange}
            error={!!errors.endDate}
            helperText={errors.endDate}
          />

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button type="submit" variant="contained" color="primary">
              Add Training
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

export default AddTraining;
