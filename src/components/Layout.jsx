import { Grid, Paper } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
  return (
    <Grid container>
      <Grid item xs={3}>
        <Paper sx={{ height: "100vh" }}>
          <Sidebar />
        </Paper>
      </Grid>

      <Grid item xs={9} sx={{ padding: 3 }}>
        <Outlet />
      </Grid>
    </Grid>
  );
}
