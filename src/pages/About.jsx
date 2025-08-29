import { Box, Button, Typography } from "@mui/material";
import React from "react";

const About = () => {
  return (
    <>
      <Box bgcolor={"lavender"} py={5}>
        <Typography
          variant="h3"
          sx={{ textDecoration: "underline" }}
          color="primary.dark"
          textAlign={"center"}
        >
          ABOUT
        </Typography>
        <Box
          display={"flex"}
          width={"90%"}
          bgcolor={"skyblue"}
          p={10}
          margin={"auto"}
          alignItems={"center"}
        >
          <Box width={"60%"}>
            <Typography variant="h3" marginBottom={2}>
              Border hero with cropped image and shadows
            </Typography>
            <Typography variant="body1" paddingRight={10} marginBottom={2}>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque
              quos, adipisci temporibus dolorem corrupti est ut dignissimos hic
              qui illum nisi, placeat doloremque aspernatur eos! Repellendus
              maiores aliquid nisi quis!
            </Typography>
            <Button
              variant="contained"
              color="blue"
              sx={{ marginRight: "5px" }}
            >
              Primary
            </Button>
            <Button variant="outlined">Default</Button>
          </Box>
          <Box width={"40%"} className="bg-blue-200">
            <img src="3.avif" alt="image" />
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default About;
