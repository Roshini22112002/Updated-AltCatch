import React from "react";
import { Box, Typography, Grid, Card, CardMedia, CardContent } from "@mui/material";

const Home = () => {
  const skills = [
    {
      img: "/images/skill1.jpg",
      title: "Safety Training",
      description: "This program equips commercial fishermen with essential first aid, CPR, and safety training.",
    },
    {
      img: "/images/Skill2.jpg",
      title: "Repair & Maintanance",
      description: "Learn essential skills for diagnosing, repairing, and maintaining engines efficiently.",
    },
    {
      img: "/images/Skill3.jpg",
      title: "Maintaining fishing nets",
      description: "This job supports a steady income while contributing to a productive and sustainable fishing operation.",
    },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url('/images/Home.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pt: 10,
        px: 2,
      }}
    >
      {/* Page Header */}
      <Typography
        variant="h3"
        fontWeight="bold"
        sx={{
          textAlign: "center",
          textShadow: "3px 3px 8px rgba(0,0,0,0.8)",
          mb: 3,
        }}
      >
        Welcome to AltCatch
      </Typography>
      <Typography
        variant="h6"
        sx={{
          textAlign: "center",
          maxWidth: "600px",
          textShadow: "1px 1px 5px rgba(0,0,0,0.9)",
          mb: 6,
        }}
      >
        SKILL TRAINING & ALTERNATIVE INCOME PORTAL
      </Typography>

      {/* Skills Cards */}
      <Grid container spacing={4} justifyContent="center">
        {skills.map((skill, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                position: "relative",
                bgcolor: "transparent",
                color: "white",
                borderRadius: 3,
                boxShadow: "0 8px 20px rgba(0,0,0,0.6)",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-10px) scale(1.03) rotate(-1deg)",
                  boxShadow: "0 15px 30px rgba(0,0,0,0.8)",
                },
              }}
            >
             
              <Box sx={{ position: "relative" }}>
                <CardMedia
                  component="img"
                  image={skill.img}
                  alt={skill.title}
                  sx={{
                    height: 220,
                    objectFit: "cover",
                    borderRadius: 3,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    borderRadius: 3,
                    background:
                      "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.7))",
                  }}
                />
              </Box>

              <CardContent sx={{ position: "absolute", bottom: 0, zIndex: 2 }}>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {skill.title}
                </Typography>
                <Typography variant="body2">{skill.description}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Home;
