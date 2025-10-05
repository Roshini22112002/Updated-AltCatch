import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Stack,
} from "@mui/material";
import WorkIcon from "@mui/icons-material/Work";
import SchoolIcon from "@mui/icons-material/School";
import AssignmentIcon from "@mui/icons-material/Assignment";
import { useNavigate } from "react-router-dom";

const AdminHome = () => {
  const navigate = useNavigate();

  // Card data
  const actions = [
    {
      title: "Add Job",
      description: "Post and manage job opportunities for fishermen.",
      icon: <WorkIcon sx={{ fontSize: 50, color: "#0288d1" }} />,
      color: "primary",
      path: "/adminhome/addjob",
    },
    {
      title: "Add Training",
      description: "Create new training programs to skill fishermen.",
      icon: <SchoolIcon sx={{ fontSize: 50, color: "#2e7d32" }} />,
      color: "success",
      path: "/adminhome/addtraining",
    },
    {
      title: "Add Scheme",
      description: "Introduce new government schemes for fishermen.",
      icon: <AssignmentIcon sx={{ fontSize: 50, color: "#7b1fa2" }} />,
      color: "secondary",
      path: "/adminhome/addscheme",
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ pt: 10, pb: 6 }}>
      {/* Page Title */}
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{
          fontWeight: "bold",
          mb: 6,
          background: "linear-gradient(to right, #0288d1, #26c6da)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Admin Dashboard
      </Typography>

      {/* Cards Section */}
      <Grid container spacing={4} justifyContent="center">
        {actions.map((action, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 5,
                textAlign: "center",
                height: "100%",
                transition: "0.3s",
                "&:hover": { transform: "translateY(-5px)", boxShadow: 8 },
              }}
            >
              <CardContent>
                <Stack alignItems="center" spacing={2}>
                  {action.icon}
                  <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                    {action.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {action.description}
                  </Typography>
                </Stack>
              </CardContent>
              <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                <Button
                  variant="contained"
                  color={action.color}
                  onClick={() => navigate(action.path)}
                >
                  {action.title}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default AdminHome;
