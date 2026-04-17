import { List, ListItemButton, ListItemText } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <List>
      <ListItemButton onClick={() => navigate("/dashboard")}>
        <ListItemText primary="Dashboard" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate("/create")}>
        <ListItemText primary="Create Employee" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate("/search")}>
        <ListItemText primary="Advance Search" />
      </ListItemButton>

      <ListItemButton onClick={() => navigate("/department")}>
        <ListItemText primary="Add Department" />
      </ListItemButton>
    </List>
  );
}