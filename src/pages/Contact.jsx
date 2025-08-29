import {
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useContext } from "react";
import { MyThemeContext } from "../App";

const Contact = () => {
  let theme = useContext(MyThemeContext);
  return (
    <>
      <button className={`${theme == "dark" ? "dark_btn" : "light_btn"}`}>
        Testing theme
      </button>
      <Grid container width={"80%"} margin={"auto"} marginY={5}>
        <Grid size={{ xs: 12, md: 6 }} bgcolor={"success.light"} p={5}>
          <Typography variant="h4">Address</Typography>
          <Typography variant="h4">Kathmandu</Typography>
          <Typography variant="h5">Phone: 9840480600</Typography>
          <Typography variant="h6">Email: ankitasthaa@gmail.com</Typography>
          <Typography variant="h6">Web: info@kathford.com</Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }} bgcolor={"warning.light"} p={5}>
          <Typography variant="h4">Contact Form</Typography>
          <TextField
            label={"Email"}
            fullWidth
            required
            placeholder="Your email here"
            helperText="example: something@something.com"
          ></TextField>
          <TextField
            label={"Subject"}
            fullWidth
            required
            placeholder="Subject"
          ></TextField>
          <TextField
            label={"Message"}
            fullWidth
            multiline
            rows={4}
            sx={{ marginY: "10px" }}
          ></TextField>
          <Button variant="contained" fullWidth>
            Submit
          </Button>
          {/* <FormControlLabel
            control={<Checkbox defaultChecked icon={""} />}
          ></FormControlLabel> */}
        </Grid>
        <Grid size={12} bgcolor={"info.light"}>
          Map
        </Grid>
      </Grid>
    </>
  );
};

export default Contact;
