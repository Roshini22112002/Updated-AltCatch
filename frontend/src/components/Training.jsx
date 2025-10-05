import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import BookmarkBorderIcon from "@mui/icons-material/BookmarkBorder";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Training = () => {
  const [trainings, setTrainings] = useState([]);
  const [selectedTraining, setSelectedTraining] = useState(null);
  const navigate = useNavigate();

  const fetchTrainings = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/trainings");
      setTrainings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTrainings();
  }, []);

  const handleApply = (trainingId) => {
    navigate(`/trainingapplication/${trainingId}`);
  };

  const handleLearnMore = (training) => {
    setSelectedTraining(training);
  };

  const handleClose = () => setSelectedTraining(null);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", py: 8, px: 2 }}>
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", mb: 6, textAlign: "center", color: "black" }}
      >
        Explore Fishermen Trainings
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {trainings.map((training) => (
          <Grid item xs={12} sm={6} md={4} key={training._id}>
            <TrainingCard
              training={training}
              onApply={handleApply}
              onLearnMore={handleLearnMore}
            />
          </Grid>
        ))}
      </Grid>

      {/* Learn More Dialog */}
      {selectedTraining && (
        <Dialog open onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedTraining.title}</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {selectedTraining.description}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Duration:</strong> {selectedTraining.duration}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Location:</strong> {selectedTraining.location || "🏞️"}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Start Date:</strong> {selectedTraining.startDate}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>End Date:</strong> {selectedTraining.endDate}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Close</Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => {
                handleApply(selectedTraining._id);
                handleClose();
              }}
            >
              Apply
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </Box>
  );
};

// ---------------- TrainingCard Component ----------------
const TrainingCard = ({ training, onApply, onLearnMore }) => {
  const [saved, setSaved] = useState(false);
  const cardRef = useRef();

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === training._id && item.type === "training"
    );
    if (exists) setSaved(true);
  }, [training._id]);

  const handleSave = () => {
    let savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === training._id && item.type === "training"
    );

    if (!exists) {
      savedItems.push({ ...training, type: "training" });
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(true);
      alert("Training saved!");
    } else {
      savedItems = savedItems.filter(
        (item) => item._id !== training._id || item.type !== "training"
      );
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(false);
      alert("Training removed from saved!");
    }

    // Trigger storage event for Navbar badge update
    window.dispatchEvent(new Event("storage"));
  };

  const truncatedDesc =
    training.description.length > 100
      ? training.description.slice(0, 100) + "..."
      : training.description;

  const toggleSave = () => setSaved(!saved);

  // Hover tilt effect
  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * 5;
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
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        transition: "transform 0.2s ease, box-shadow 0.3s ease",
      }}
    >
      {/* Top Row: Title + Bookmark */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#0288d1", flex: 1 }}>
          {training.title}
        </Typography>
        <IconButton onClick={handleSave} sx={{ p: 0.5 }}>
          {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
      </Box>

      {/* Duration */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <AccessTimeIcon sx={{ fontSize: 18, mr: 0.5 }} />
        <Typography variant="body2">{training.duration}</Typography>
      </Box>

      {/* Location */}
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        <Box
          sx={{
            width: 35,
            height: 35,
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
          {training.logo ? (
            <img src={training.logo} alt="logo" style={{ width: 25, height: 25 }} />
          ) : (
            "🏞️"
          )}
        </Box>
        <Typography variant="body2">{training.location || "N/A"}</Typography>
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

      {training.description.length > 100 && (
        <Button
          size="small"
          sx={{ textTransform: "none", mb: 1 }}
          onClick={() => onLearnMore(training)}
        >
          Learn More
        </Button>
      )}

      {/* Start Date */}
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        <strong>Start Date:</strong> {training.startDate}
      </Typography>

      {/* End Date */}
      <Typography variant="body2" sx={{ mb: 1 }}>
        <strong>End Date:</strong> {training.endDate}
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
          onClick={() => onApply(training._id)}
        >
          Apply
        </Button>
      </CardActions>
    </Card>
  );
};

export default Training;
