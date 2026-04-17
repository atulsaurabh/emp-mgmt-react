// src/pages/CreateEmployee.jsx
import { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Grid,
  Alert,
  Box,
  Snackbar
} from "@mui/material";
import { createEmployee } from "../services/api.js";

export default function CreateEmployee() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    username: "",
    password: ""
  });

  const [error, setError] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { firstName, lastName, email, department, username, password } = formData;

    if (!firstName || !lastName || !email || !department || !username || !password) {
      setError("All fields are required");
      return;
    }

    try {
      await createEmployee(formData);
      setError("");
      setSnackbarOpen(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        department: "",
        username: "",
        password: ""
      });
    } catch {
      setError("Failed to add employee. Please try again.");
    }
  };

  return (
    <Container maxWidth="md">
      <Paper elevation={6} sx={{ p: 4, mt: 5, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>
          Create Employee
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={2}>
          Fill in the details to add a new employee
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* First Name */}
            <Grid item xs={12} md={6}>
              <TextField
                label="First Name"
                name="firstName"
                fullWidth
                value={formData.firstName}
                onChange={handleChange}
              />
            </Grid>

            {/* Last Name */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Last Name"
                name="lastName"
                fullWidth
                value={formData.lastName}
                onChange={handleChange}
              />
            </Grid>

            {/* Email */}
            <Grid item xs={12}>
              <TextField
                label="Email"
                name="email"
                type="email"
                fullWidth
                value={formData.email}
                onChange={handleChange}
              />
            </Grid>

            {/* Department */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Department"
                name="department"
                fullWidth
                value={formData.department}
                onChange={handleChange}
              />
            </Grid>

            {/* Username */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Username"
                name="username"
                fullWidth
                value={formData.username}
                onChange={handleChange}
              />
            </Grid>

            {/* Password */}
            <Grid item xs={12} md={6}>
              <TextField
                label="Password"
                name="password"
                type="password"
                fullWidth
                value={formData.password}
                onChange={handleChange}
              />
            </Grid>
          </Grid>

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3, py: 1.3 }}
          >
            Add Employee
          </Button>
        </Box>
      </Paper>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
          Employee added successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
}
