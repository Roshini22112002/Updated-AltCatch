
import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Grid,
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/jobs");
      setJobs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApply = (jobId) => {
    navigate(`/jobapplication/${jobId}`);
  };

  const handleLearnMore = (job) => {
    setSelectedJob(job);
  };

  const handleClose = () => {
    setSelectedJob(null);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", py: 8, px: 2 }}>
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", mb: 6, textAlign: "center", color: "black" }}
      >
        Explore Fisherman's Jobs
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {jobs.map((job) => (
          <Grid item xs={12} sm={6} md={4} key={job._id}>
            <JobCard
              job={job}
              onApply={handleApply}
              onLearnMore={handleLearnMore}
            />
          </Grid>
        ))}
      </Grid>

      {/* Learn More Dialog */}
      {selectedJob && (
        <Dialog open onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedJob.title}</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {selectedJob.description}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Company:</strong> {selectedJob.company}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Location:</strong> {selectedJob.location}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Salary:</strong> ₹{selectedJob.salary}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Close</Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleApply(selectedJob._id)}
            >
              Apply
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

// ---------------- JobCard Component ----------------
const JobCard = ({ job, onApply, onLearnMore }) => {
  const [saved, setSaved] = useState(false);
  const cardRef = useRef();

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === job._id && item.type === "job"
    );
    if (exists) setSaved(true);
  }, [job._id]);

  const handleSave = () => {
    let savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === job._id && item.type === "job"
    );

    if (!exists) {
      savedItems.push({ ...job, type: "job" });
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(true);
      alert("Job saved!");
    } else {
      // Optional: toggle remove
      savedItems = savedItems.filter(
        (item) => item._id !== job._id || item.type !== "job"
      );
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(false);
      alert("Job removed from saved!");
    }

    // Trigger storage event for Navbar badge update
    window.dispatchEvent(new Event("storage"));
  };

  const truncatedDesc =
    job.description.length > 100
      ? job.description.slice(0, 100) + "..."
      : job.description;

  const toggleSave = () => setSaved(!saved);

  // Hover tilt effect
  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5; // subtle tilt
    const rotateY = ((x - centerX) / centerX) * 5;
    cardRef.current.style.transform = `rotateX(${-rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    cardRef.current.style.transform = "rotateX(0deg) rotateY(0deg)";
  };

  return (
    <Card
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      sx={{
        maxWidth: 400,
        mx: "auto",
        my: 2,
        p: 2,
        position: "relative",
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        transition: "transform 0.2s ease, box-shadow 0.3s ease",
      }}
    >
      {/* Job Title */}
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "#0288d1", mb: 1 }}>
        {job.title}
      </Typography>

      {/* Company + Logo */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            bgcolor: "#0288d1",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            fontWeight: "bold",
            fontSize: "1rem",
            mr: 1,
          }}
        >
          {job.company?.charAt(0)}
        </Box>
        <Typography variant="subtitle1" color="text.secondary">
          {job.company}
        </Typography>

        <IconButton
          onClick={handleSave}
          sx={{ ml: "auto", p: 0.5 }}
          size="small"
        >
          {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
      </Box>

      {/* Posted time & Salary */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 1,
          color: "text.secondary",
          "& svg": { mr: 0.5, fontSize: "1rem" },
        }}
      >
        <Box sx={{ mx: 1 }}>•</Box>
        <Typography variant="body2">₹{job.salary}</Typography>
      </Box>

      {/* Description */}
      <Typography
        variant="body2"
        sx={{
          mb: 1,
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {truncatedDesc}
      </Typography>

      {/* Learn More */}
      {job.description.length > 100 && (
        <Button
          size="small"
          sx={{ textTransform: "none", mb: 1 }}
          onClick={() => onLearnMore(job)}
        >
          Learn More
        </Button>
      )}

      {/* Location */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        <strong>Location:</strong> {job.location}
      </Typography>

      {/* Apply button */}
      <CardActions sx={{ p: 0 }}>
        <Button
          variant="contained"
          fullWidth
          sx={{
            textTransform: "none",
            mt: 1,
            py: 1,
            borderRadius: 2,
            background: "linear-gradient(90deg, #0288d1, #26c6da)",
            "&:hover": { background: "linear-gradient(90deg, #26c6da, #0288d1)" },
          }}
          onClick={() => onApply(job._id)}
        >
          Apply
        </Button>
      </CardActions>
    </Card>
  );
};

export default Jobs;
