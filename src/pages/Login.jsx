import { TextField, Button, Container, Paper, Typography } from "@mui/material";
import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {performLogin} from "../services/api.js";

export default function Login()
{
  const [username,setUserName] = useState();
  const [password,setPassword] = useState();
  const handleUserNameChange = (event) => {
    setUserName(event.target.value);
  }
  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  }

  const navigate = useNavigate();

  const handleLogin = async () => {
    const loginRequest = {
      username,
      password
    };
    const headers = {
      'Content-Type': 'application/json'
    };

    const response = await performLogin(loginRequest, headers);
    if (response) {
      navigate('/dashboard', { state: { data: response } });
    }
  }

  return (
    <Container maxWidth="sm">
      <Paper elevation={4} sx={{ padding: 4, marginTop: 10 }}>
        <Typography variant="h5" gutterBottom>
          Employee Management Login
        </Typography>

        <TextField label="Username" fullWidth margin="normal"  onChange={(event) => handleUserNameChange(event)}/>
        <TextField label="Password" type="password" fullWidth margin="normal" onChange={(event) => handlePasswordChange(event)}/>

        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => handleLogin()}>
          Login
        </Button>
      </Paper>
    </Container>
  );
}