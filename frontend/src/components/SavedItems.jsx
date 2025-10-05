import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  Card,
  Typography,
  Button,
  IconButton,
  Divider,
} from "@mui/material";
import BookmarkRemoveIcon from "@mui/icons-material/BookmarkRemove";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import { useNavigate } from "react-router-dom";
import UserNavbar from "./UserNavbar";

const SavedItems = () => {
  const [savedItems, setSavedItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSavedItems();
    window.addEventListener("storage", fetchSavedItems);
    return () => window.removeEventListener("storage", fetchSavedItems);
  }, []);

  const fetchSavedItems = () => {
    const items = JSON.parse(localStorage.getItem("savedItems")) || [];
    setSavedItems(items);
  };

  const removeItem = (item) => {
    const newItems = savedItems.filter(
      (i) => i._id !== item._id || i.type !== item.type
    );
    localStorage.setItem("savedItems", JSON.stringify(newItems));
    setSavedItems(newItems);
    window.dispatchEvent(new Event("storage"));

    if (item.type === "job") navigate("/jobs");
    else if (item.type === "training") navigate("/training");
    else if (item.type === "scheme") navigate("/schemas");
  };

  const getCardStyle = (type) => {
    const base = {
      backdropFilter: "blur(12px)",
      borderRadius: "20px",
      padding: 3,
      color: "white",
      boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
      transition: "transform 0.3s, box-shadow 0.3s",
      "&:hover": {
        transform: "translateY(-6px)",
        boxShadow: "0 12px 25px rgba(0,0,0,0.35)",
      },
    };

    switch (type) {
      case "job":
        return { ...base, background: "linear-gradient(135deg, #1E88E5, #42A5F5)" };
      case "training":
        return { ...base, background: "linear-gradient(135deg, #43A047, #66BB6A)" };
      case "scheme":
        return { ...base, background: "linear-gradient(135deg, #8E24AA, #BA68C8)" };
      default:
        return base;
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case "job":
        return <WorkIcon sx={{ fontSize: 40 }} />;
      case "training":
        return <SchoolIcon sx={{ fontSize: 40 }} />;
      case "scheme":
        return <AccountBalanceIcon sx={{ fontSize: 40 }} />;
      default:
        return null;
    }
  };

  return (
    <Box>
      <UserNavbar />
      <Box sx={{ minHeight: "100vh", py: 8, px: 2 }}>
        <Typography
          variant="h3"
          sx={{
            mb: 5,
            textAlign: "center",
            fontWeight: "bold",
            background: "linear-gradient(90deg, #2196F3, #9C27B0)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Saved Items
        </Typography>

        {savedItems.length === 0 ? (
          <Typography variant="h6" sx={{ textAlign: "center", mt: 6 }}>
            No saved items yet!
          </Typography>
        ) : (
          <Grid container spacing={4} justifyContent="center">
            {savedItems.map((item) => (
              <Grid item xs={12} sm={6} md={4} key={item._id + item.type}>
                <Card sx={getCardStyle(item.type)}>
                  <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                    {getIcon(item.type)}
                    <Typography
                      variant="h5"
                      sx={{ ml: 2, fontWeight: 600, textTransform: "capitalize" }}
                    >
                      {item.title || item.name}
                    </Typography>
                  </Box>

                  <Divider sx={{ borderColor: "rgba(255,255,255,0.4)", mb: 2 }} />

                  <Typography variant="body2" sx={{ mb: 1 }}>
                    <strong>Type:</strong> {item.type.toUpperCase()}
                  </Typography>

                  {item.type === "job" && (
                    <>
                      <Typography variant="body2">🏢 {item.company}</Typography>
                      <Typography variant="body2">📍 {item.location}</Typography>
                      <Typography variant="body2">💰 ₹{item.salary}</Typography>
                    </>
                  )}

                  {item.type === "training" && (
                    <>
                      <Typography variant="body2">⏱️ {item.duration}</Typography>
                      <Typography variant="body2">📍 {item.location}</Typography>
                      <Typography variant="body2">
                        🗓️ {item.startDate} → {item.endDate}
                      </Typography>
                    </>
                  )}

                  {item.type === "scheme" && (
                    <>
                      <Typography variant="body2">
                        🎯 Eligibility: {item.eligibility}
                      </Typography>
                      <Typography variant="body2">
                        📅 Last Date:{" "}
                        {item.lastDate
                          ? new Date(item.lastDate).toLocaleDateString()
                          : "N/A"}
                      </Typography>
                    </>
                  )}

                  <Box
                    sx={{
                      mt: 3,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Button
                      variant="contained"
                      sx={{
                        borderRadius: "20px",
                        backgroundColor: "rgba(255,255,255,0.2)",
                        color: "white",
                        fontWeight: "bold",
                        "&:hover": {
                          backgroundColor: "rgba(255,255,255,0.35)",
                        },
                      }}
                      onClick={() => {
                        if (item.type === "scheme" && item.link)
                          window.open(item.link, "_blank");
                        else if (item.type === "job")
                          navigate(`/jobapplication/${item._id}`);
                        else if (item.type === "training")
                          navigate(`/trainingapplication/${item._id}`);
                      }}
                    >
                      {item.type === "scheme" ? "Apply" : "Open"}
                    </Button>

                    <IconButton
                      onClick={() => removeItem(item)}
                      sx={{
                        backgroundColor: "rgba(255,255,255,0.15)",
                        "&:hover": { backgroundColor: "rgba(255,255,255,0.3)" },
                      }}
                    >
                      <BookmarkRemoveIcon sx={{ color: "#fff" }} />
                    </IconButton>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

export default SavedItems;
