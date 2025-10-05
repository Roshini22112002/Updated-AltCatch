
import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Stack,
} from "@mui/material";
import axios from "axios";

const ManageTrainingApplications = () => {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await axios.get(
        "http://localhost:4000/api/trainingApplications"
      );
      setApplications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleAccept = async (id) => {
    try {
      await axios.patch(
        `http://localhost:4000/api/trainingApplications/accept/${id}`
      );
      fetchApplications();
      alert("Application accepted!");
    } catch (err) {
      console.error(err);
      alert("Failed to accept application");
    }
  };

  const handleReject = async (id) => {
    try {
      await axios.patch(
        `http://localhost:4000/api/trainingApplications/reject/${id}`
      );
      fetchApplications();
      alert("Application rejected and SMS sent");
    } catch (err) {
      console.error(err);
      alert("Error rejecting application");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:4000/api/trainingApplications/${id}`
      );
      fetchApplications();
      alert("Application deleted!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete application");
    }
  };

  return (
    <Container sx={{ pt: 12, pb: 6 }}>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: "bold", textAlign: "center", mb: 4 }}
      >
        Training Applications
      </Typography>

      <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Training Name</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Payment Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {applications.map((app) => (
              <TableRow key={app._id}>
                <TableCell>{app.trainingName}</TableCell>
                <TableCell>{app.name}</TableCell>
                <TableCell>{app.email}</TableCell>
                <TableCell>{app.phone}</TableCell>
                <TableCell>{app.status}</TableCell>
                <TableCell>{app.paymentStatus}</TableCell>
                <TableCell>
                  <Stack direction="row" spacing={1}>
                    {app.status !== "Accepted" && (
                      <Button
                        variant="contained"
                        color="success"
                        size="small"
                        onClick={() => handleAccept(app._id)}
                      >
                        Accept
                      </Button>
                    )}
                    {app.status !== "Rejected" && (
                      <Button
                        variant="contained"
                        color="warning"
                        size="small"
                        onClick={() => handleReject(app._id)}
                      >
                        Reject
                      </Button>
                    )}
                    <Button
                      variant="contained"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(app._id)}
                    >
                      Delete
                    </Button>
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default ManageTrainingApplications;
