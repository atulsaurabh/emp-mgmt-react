// src/pages/AddDepartment.jsx
import { useState } from "react";
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert
} from "@mui/material";

export default function AddDepartment() {
  const [departmentName, setDepartmentName] = useState("");
  const [description, setDescription] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    if (!departmentName.trim()) {
      setError("Department name is required");
      setSuccess(false);
      return;
    }

    // Simulate API call
    console.log({
      departmentName,
      description
    });

    setSuccess(true);
    setError("");

    // Reset form
    setDepartmentName("");
    setDescription("");
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={6} sx={{ p: 4, mt: 6, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>
          Add Department
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={2}>
          Create a new department in the organization
        </Typography>

        <Box component="form" onSubmit={handleSubmit}>
          <TextField
            label="Department Name"
            fullWidth
            margin="normal"
            value={departmentName}
            onChange={(e) => setDepartmentName(e.target.value)}
          />

          <TextField
            label="Description"
            fullWidth
            margin="normal"
            multiline
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Department added successfully!
            </Alert>
          )}

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 3, py: 1.2 }}
          >
            Add Department
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}