import React, { useState, useRef, useEffect } from "react";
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

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [selectedScheme, setSelectedScheme] = useState(null);

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/schemes");
      setSchemes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleApply = (link) => {
    if (link) window.open(link, "_blank");
    else alert("No application link available!");
  };

  const handleLearnMore = (scheme) => setSelectedScheme(scheme);
  const handleClose = () => setSelectedScheme(null);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", py: 8, px: 2 }}>
      <Typography
        variant="h3"
        sx={{ fontWeight: "bold", mb: 6, textAlign: "center", color: "black" }}
      >
        Government Schemes for Fishermen
      </Typography>

      <Grid container spacing={4} justifyContent="center">
        {schemes.map((scheme) => (
          <Grid item xs={12} sm={6} md={4} key={scheme._id}>
            <SchemeCard
              scheme={scheme}
              onApply={handleApply}
              onLearnMore={handleLearnMore}
            />
          </Grid>
        ))}
      </Grid>

      {/* Learn More Dialog */}
      {selectedScheme && (
        <Dialog open onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedScheme.name}</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body1" sx={{ mb: 2 }}>
              {selectedScheme.description}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Eligibility:</strong> {selectedScheme.eligibility}
            </Typography>
            <Typography variant="body2" sx={{ mb: 1 }}>
              <strong>Last Date:</strong>{" "}
              {selectedScheme.lastDate
                ? new Date(selectedScheme.lastDate).toLocaleDateString()
                : "N/A"}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Close</Button>
            <Button
              variant="contained"
              onClick={() => {
                handleApply(selectedScheme.link);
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

// ---------------- SchemeCard ----------------
const SchemeCard = ({ scheme, onApply, onLearnMore }) => {
  const cardRef = useRef();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === scheme._id && item.type === "scheme"
    );
    if (exists) setSaved(true);
  }, [scheme._id]);

  const handleSave = () => {
    let savedItems = JSON.parse(localStorage.getItem("savedItems")) || [];
    const exists = savedItems.find(
      (item) => item._id === scheme._id && item.type === "scheme"
    );

    if (!exists) {
      savedItems.push({ ...scheme, type: "scheme" });
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(true);
      alert("Scheme saved!");
    } else {
      savedItems = savedItems.filter(
        (item) => item._id !== scheme._id || item.type !== "scheme"
      );
      localStorage.setItem("savedItems", JSON.stringify(savedItems));
      setSaved(false);
      alert("Scheme removed from saved!");
    }

    // Trigger storage event for Navbar badge update
    window.dispatchEvent(new Event("storage"));
  };
  const truncatedDesc =
    scheme.description.length > 100
      ? scheme.description.slice(0, 100) + "..."
      : scheme.description;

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
        position: "relative",
        borderRadius: 3,
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        transition: "transform 0.2s ease, box-shadow 0.3s ease",
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
        {/* Rounded circle near title */}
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
          {scheme.name?.charAt(0)}
        </Box>

        <Typography variant="h5" sx={{ fontWeight: "bold", color: "#0288d1" }}>
          {scheme.name}
        </Typography>

        <IconButton
          onClick={handleSave}
          sx={{ ml: "auto", p: 0.5 }}
          size="small"
        >
          {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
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
      {scheme.description.length > 100 && (
        <Button
          size="small"
          sx={{ textTransform: "none", mb: 1 }}
          onClick={() => onLearnMore(scheme)}
        >
          Learn More
        </Button>
      )}

      {/* Eligibility */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        <strong>Eligibility:</strong> {scheme.eligibility}
      </Typography>

      {/* Last Date */}
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        <strong>Last Date:</strong>{" "}
        {scheme.lastDate ? new Date(scheme.lastDate).toLocaleDateString() : "N/A"}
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
          onClick={() => onApply(scheme.link)}
        >
          Apply
        </Button>
      </CardActions>
    </Card>
  );
};

export default Schemes;
