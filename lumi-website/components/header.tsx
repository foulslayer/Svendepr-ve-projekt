import { Box, Typography } from "@mui/material";

export default function Header() {
  return (
    <Box component="header" height="10vh" width="100%" display="flex" alignItems="center" justifyContent="center" bgcolor="grey.300">
      <Typography variant="h3" fontWeight="bold">
        Lumi
      </Typography>
    </Box>
  );
}
