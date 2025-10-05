import React from "react";
import { Container, Typography, Box, Paper, Grid, Fab } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import InfoIcon from "@mui/icons-material/Info";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import CallIcon from "@mui/icons-material/Call";
import MailIcon from "@mui/icons-material/Mail";

const AboutContact = () => {
  return (
    <Container sx={{ pt: 12, pb: 8 }}>
      {/* Floating Contact Panel */}
      <Box
        sx={{
          position: "fixed",
          right: 16,
          bottom: 16,
          display: "flex",
          flexDirection: "column",
          gap: 2,
          zIndex: 1000,
        }}
      >
        <Fab
          color="primary"
          aria-label="call"
          href="tel:+919876543210"
          sx={{ bgcolor: "#1976d2", "&:hover": { bgcolor: "#115293" } }}
        >
          <CallIcon />
        </Fab>
        <Fab
          color="secondary"
          aria-label="email"
          href="mailto:support@altcatch.org"
          sx={{ bgcolor: "#f50057", "&:hover": { bgcolor: "#ab003c" } }}
        >
          <MailIcon />
        </Fab>
      </Box>

      <Box sx={{ maxWidth: 900, mx: "auto" }}>
        {/* About Section */}
        <Paper
          elevation={6}
          sx={{
            p: 5,
            mb: 5,
            borderRadius: 3,
            bgcolor: "#ffffff",
            textAlign: "center",
            background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 3 }}>
            <InfoIcon sx={{ fontSize: 40, mr: 1, color: "#1976d2" }} />
            <Typography variant="h4" component="h2" sx={{ fontWeight: "bold", color: "#1976d2" }}>
              About AltCatch
            </Typography>
          </Box>
          <Typography variant="body1" sx={{ mt: 2, fontSize: 16, lineHeight: 1.8 }}>
            AltCatch is a dedicated skill training and alternative income portal for fishermen. 
            We empower coastal communities by providing access to innovative training programs, 
            sustainable livelihood opportunities, and resources to improve financial stability.
          </Typography>
          <Typography variant="body1" sx={{ mt: 2, fontSize: 16, lineHeight: 1.8 }}>
            Our mission is to enhance the skills of fishermen, help them explore additional income sources, 
            and ensure better livelihood options while promoting sustainable practices in fishing.
          </Typography>
        </Paper>

        {/* Contact Section */}
        <Paper
          elevation={6}
          sx={{
            p: 5,
            borderRadius: 3,
            bgcolor: "#ffffff",
            background: "linear-gradient(135deg, #fdfbfb, #ebedee)",
          }}
        >
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", mb: 4 }}>
            <SupportAgentIcon sx={{ fontSize: 40, mr: 1, color: "#1976d2" }} />
            <Typography variant="h4" component="h2" sx={{ fontWeight: "bold", color: "#1976d2" }}>
              Contact Us
            </Typography>
          </Box>

          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} sm={6}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <PhoneIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Phone
                </Typography>
              </Box>
              <Typography variant="body1">+91 9087414708</Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                <EmailIcon sx={{ mr: 1, color: "#1976d2" }} />
                <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                  Email
                </Typography>
              </Box>
              <Typography variant="body1">roshiniroshini284@gmail.com</Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
                Message
              </Typography>
              <Typography variant="body1">
                For any inquiries, training program details, or assistance with alternative income opportunities, 
                please contact us via phone or email. Our team is dedicated to supporting fishermen and their communities.
              </Typography>
            </Grid>
          </Grid>
        </Paper>
      </Box>
    </Container>
  );
};

export default AboutContact;
