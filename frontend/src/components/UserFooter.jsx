import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const UserFooter = () => {
  return (
    <Box
    
      sx={{
        width:"100%",
        mt: 5,
        py: 6,
        backgroundColor: "black", // Your background image
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        color: "white",
        textAlign: "center",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      {/* Description */}
      <Typography variant="h6" sx={{ mb: 2, px: { xs: 2, md: 6 } }}>
        AltCatch is your go-to platform for jobs, training, and government schemes. Explore the best opportunities tailored for you.
      </Typography>

      {/* Contact info */}
      <Typography variant="body1" sx={{ mb: 1 }}>
        Phone: +91 9087414708
      </Typography>
      <Typography variant="body1" sx={{ mb: 3 }}>
        Email: roshiniroshini284@gmail.com
      </Typography>

      {/* Social Icons */}
      <Box sx={{ mb: 3 }}>
        <IconButton sx={{ color: "white" }} href="https://facebook.com" target="_blank">
          <FacebookIcon />
        </IconButton>
        <IconButton sx={{ color: "white" }} href="https://twitter.com" target="_blank">
          <TwitterIcon />
        </IconButton>
        <IconButton sx={{ color: "white" }} href="https://instagram.com" target="_blank">
          <InstagramIcon />
        </IconButton>
        <IconButton sx={{ color: "white" }} href="https://linkedin.com" target="_blank">
          <LinkedInIcon />
        </IconButton>
      </Box>

      {/* Copyright */}
      <Typography variant="body2">
        &copy; {new Date().getFullYear()} AltCatch. All rights reserved.
      </Typography>
    </Box>
  );
};

export default UserFooter;
