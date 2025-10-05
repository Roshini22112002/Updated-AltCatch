import React from "react";
import { Box, Typography, Grid, Paper } from "@mui/material";

const AboutUs = () => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url('/images/Home.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white", // default text color
        p: 4,
        pt: 12, // avoid navbar overlap
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Header */}
      <Typography
        variant="h3"
        fontWeight="bold"
        sx={{ textAlign: "center", textShadow: "2px 2px 6px rgba(0,0,0,0.7)", mb: 4 }}
      >
        About Us
      </Typography>

      {/* Description */}
      <Typography
        variant="h6"
        sx={{
          textAlign: "center",
          maxWidth: "800px",
          textShadow: "1px 1px 4px rgba(0,0,0,0.7)",
          mb: 6,
        }}
      >
        AltCatch is a unique platform that connects skilled individuals with income
        opportunities in alternative trades and maritime professions. We focus on
        empowering workers who already possess skills like net repairing, engine
        maintenance, and other hands-on trades, helping them maximize their earning
        potential while contributing to sustainable practices in their industry.
        <br />
        <strong>During off-fishing periods, we provide alternate job opportunities</strong>
        to ensure a steady income and continuous professional growth.
      </Typography>

      {/* Core Values / Features */}
      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} sm={6} md={4}>
          <Paper
            sx={{
              p: 3,
              bgcolor: "rgba(0,0,0,0.5)", // transparent
              color: "white", // text color
              borderRadius: 3,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
              },
            }}
          >
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Empowerment
            </Typography>
            <Typography variant="body2">
              We provide workers with visibility and opportunities to monetize their
              skills effectively.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper
            sx={{
              p: 3,
              bgcolor: "rgba(0,0,0,0.5)",
              color: "white",
              borderRadius: 3,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
              },
            }}
          >
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Sustainability
            </Typography>
            <Typography variant="body2">
              Our platform promotes responsible practices that benefit the environment
              and the community.
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper
            sx={{
              p: 3,
              bgcolor: "rgba(0,0,0,0.5)",
              color: "white",
              borderRadius: 3,
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
              transition: "transform 0.3s, box-shadow 0.3s",
              "&:hover": {
                transform: "translateY(-8px)",
                boxShadow: "0 15px 35px rgba(0,0,0,0.5)",
              },
            }}
          >
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Income Opportunities
            </Typography>
            <Typography variant="body2">
              We connect skilled workers to reliable income sources, including alternate
              jobs during off-fishing periods, helping them grow professionally and
              financially.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AboutUs;
