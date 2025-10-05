import React from "react";
import { Box, Typography, Grid, Card, CardContent, Button } from "@mui/material";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import UserFooter from "./UserFooter";

const UserHome = () => {
  const sections = [
    {
      title: "Jobs",
      description: "Find the latest job opportunities.",
      path: "/jobs",
      image: "/images/jobs.jpg",
    },
    {
      title: "Training",
      description: "Explore training programs.",
      path: "/training",
      image: "/images/training.jpg",
    },
    {
      title: "Schemes",
      description: "Check out government schemes.",
      path: "/schemas",
      image: "/images/sheme.png",
    },
  ];

  const sliderImages = [
    "/images/Slide1.jpg",
    "/images/Slide2.jpg",
    "/images/Slide4.jpg",
    "/images/Slide6.jpg",
    "/images/Slide8.jpg",
    "/images/Slide9.jpg",
    "/images/Slide9.png",
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
  };

  return (
    <Box sx={{ mt: 10, px: { xs: 2, md: 4 } }}>
      {/* Image Slider */}
      <Box sx={{ mb: 4 }}>
        <Slider {...sliderSettings}>
          {sliderImages.map((img, index) => (
            <Box
              key={index}
              sx={{
                height: { xs: "200px", md: "400px" },
                backgroundImage: `url(${img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: 2,
              }}
            />
          ))}
        </Slider>
      </Box>

      {/* Welcome Section */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          mb: 4,
        }}
      >
        <Typography
          variant="h3"
          sx={{ fontWeight: "bold", textShadow: "2px 2px 4px rgba(0,0,0,0.7)" }}
        >
          Welcome to AltCatch!
        </Typography>
      </Box>

      {/* Sections / Cards */}
      <Grid container spacing={3} justifyContent="center">
        {sections.map((section) => (
          <Grid key={section.title}>
            <Card
              sx={{
                height: "100%",
                textAlign: "center",
                borderRadius: 3,
                boxShadow: 3,
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "scale(1.05)", // enlarge the whole card
                  boxShadow: "0 10px 25px rgba(0,0,0,0.3)", // shadow effect
                  cursor: "pointer",
                },
              }}
            >
              {/* Card Image */}
              <Box
                component="img"
                src={section.image}
                alt={section.title}
                sx={{
                  width: "100%",
                  height: 180,
                  objectFit: "cover",
                  borderTopLeftRadius: 12,
                  borderTopRightRadius: 12,
                  transition: "transform 0.3s, box-shadow 0.3s",
                }}
              />
              <CardContent>
                <Typography variant="h5" sx={{ mb: 1, mt: 1 }}>
                  {section.title}
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  {section.description}
                </Typography>
                <Button
                  variant="contained"
                  component={Link}
                  to={section.path}
                  sx={{ backgroundColor: "#1976d2", "&:hover": { backgroundColor: "#1565c0" } }}
                >
                  Explore
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* CREATE PROFILE Text */}
      <Box sx={{ mt: 5, textAlign: "center" }}>
        <Typography
          component={Link}
          to="/create-profile"
          sx={{
            fontSize: "1.5rem",
            fontWeight: "bold",
            color: "black",
            textDecoration: "none",
            cursor: "pointer",
            "&:hover": {
              color: "#1565c0",
              textDecoration: "underline",
            },
          }}
        >
        </Typography>
      </Box>

      {/* Footer */}
      <Box sx={{ mt: 6 }}>
        <UserFooter />
      </Box>
    </Box>
  );
};

export default UserHome;
