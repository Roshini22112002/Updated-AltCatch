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

const ManageApplications = () => {
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/jobApplications");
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
      const res = await axios.patch(`http://localhost:4000/api/jobApplications/accept/${id}`);
      fetchApplications();
      alert(res.data.message || "Application accepted! SMS sent successfully.");
    } catch (err) {
      console.error(err);
      alert("Failed to accept application");
    }
  };

  const handleReject = async (id) => {
    try {
      const res = await axios.patch(`http://localhost:4000/api/jobApplications/reject/${id}`);
      alert(res.data.message);
      fetchApplications();
    } catch (err) {
      console.error(err);
      alert("Error rejecting application");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:4000/api/jobApplications/${id}`);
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
        Job Applications
      </Typography>

      <TableContainer component={Paper} sx={{ maxHeight: 600 }}>
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell>Job Title</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Gender</TableCell>
              <TableCell>Address</TableCell>
              <TableCell>Phone</TableCell>
              <TableCell>ID Number</TableCell>
              <TableCell>Bank Account</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {applications.map((app) => (
              <TableRow key={app._id}>
                <TableCell>{app.jobName}</TableCell>
                <TableCell>{app.name}</TableCell>
                <TableCell>{app.age}</TableCell>
                <TableCell>{app.gender}</TableCell>
                <TableCell>{app.address}</TableCell>
                <TableCell>{app.phone}</TableCell>
                <TableCell>{app.idNumber}</TableCell>
                <TableCell>{app.bankAccount}</TableCell>
                <TableCell>{app.status}</TableCell>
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
                        variant="outlined"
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

export default ManageApplications;
