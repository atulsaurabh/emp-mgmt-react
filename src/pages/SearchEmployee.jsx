// src/pages/SearchEmployee.jsx
import { useState } from "react";
import {
  Container,
  Paper,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Alert,
  Box
} from "@mui/material";

export default function SearchEmployee() {
  // Form state
  const [filters, setFilters] = useState({
    firstName: "",
    department: "",
    designation: ""
  });

  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  // Dummy employee data (replace with API later)
  const employees = [
    {
      id: 1,
      firstName: "Rahul",
      lastName: "Sharma",
      designation: "Developer",
      department: "IT"
    },
    {
      id: 2,
      firstName: "Priya",
      lastName: "Patel",
      designation: "HR Manager",
      department: "HR"
    },
    {
      id: 3,
      firstName: "Amit",
      lastName: "Verma",
      designation: "Accountant",
      department: "Finance"
    }
  ];

  const departments = ["HR", "IT", "Finance", "Marketing"];

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = () => {
    const filtered = employees.filter((emp) => {
      return (
        (filters.firstName === "" ||
          emp.firstName
            .toLowerCase()
            .includes(filters.firstName.toLowerCase())) &&
        (filters.department === "" ||
          emp.department === filters.department) &&
        (filters.designation === "" ||
          emp.designation
            .toLowerCase()
            .includes(filters.designation.toLowerCase()))
      );
    });

    setResults(filtered);
    setSearched(true);
  };

  const handleReset = () => {
    setFilters({
      firstName: "",
      department: "",
      designation: ""
    });
    setResults([]);
    setSearched(false);
  };

  return (
    <Container maxWidth="lg">
      <Paper elevation={6} sx={{ p: 4, mt: 5, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom>
          Advanced Employee Search
        </Typography>

        <Typography variant="body2" color="text.secondary" mb={3}>
          Filter employees using multiple criteria
        </Typography>

        {/* Filters */}
        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <TextField
              label="First Name"
              name="firstName"
              fullWidth
              value={filters.firstName}
              onChange={handleChange}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              label="Department"
              name="department"
              fullWidth
              value={filters.department}
              onChange={handleChange}
            >
              {departments.map((dept, index) => (
                <MenuItem key={index} value={dept}>
                  {dept}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              label="Designation"
              name="designation"
              fullWidth
              value={filters.designation}
              onChange={handleChange}
            />
          </Grid>
        </Grid>

        {/* Buttons */}
        <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
          <Button variant="contained" onClick={handleSearch}>
            Search
          </Button>

          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Box>

        {/* Results */}
        <Box sx={{ mt: 4 }}>
          {searched && results.length === 0 && (
            <Alert severity="info">No employees found</Alert>
          )}

          {results.length > 0 && (
            <TableContainer component={Paper} sx={{ mt: 2 }}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>ID</TableCell>
                    <TableCell>First Name</TableCell>
                    <TableCell>Last Name</TableCell>
                    <TableCell>Designation</TableCell>
                    <TableCell>Department</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {results.map((emp) => (
                    <TableRow key={emp.id}>
                      <TableCell>{emp.id}</TableCell>
                      <TableCell>{emp.firstName}</TableCell>
                      <TableCell>{emp.lastName}</TableCell>
                      <TableCell>{emp.designation}</TableCell>
                      <TableCell>{emp.department}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </Box>
      </Paper>
    </Container>
  );
}