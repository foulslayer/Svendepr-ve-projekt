import { Box, Typography, List, ListItem, ListItemText } from "@mui/material";
import RoomIcon from "@mui/icons-material/Room";
import CallIcon from "@mui/icons-material/Call";
import EmailIcon from "@mui/icons-material/Email";

export default function Footer() {
  return (
    <Box component="footer" width="100%" display="flex" justifyContent="space-between" alignItems="flex-start" bgcolor="grey.300" p="2vh 5vw" mt={8}>
      <Box>
        <Typography variant="h5" fontWeight="bold">
          Kontakt
        </Typography>
        <Typography>
          <RoomIcon fontSize="large" />
          Hasselager Allé 28260 Viby
        </Typography>
        <Typography>
          <CallIcon fontSize="large" />
          +45 42 91 06 88
        </Typography>
        <Typography>
          <EmailIcon fontSize="large" />
          lumi@gmail.com
        </Typography>
      </Box>

      <Box>
        <Typography variant="h5" fontWeight="bold">
          Åbningstider
        </Typography>
        <List dense disablePadding>
          <ListItem>
            <ListItemText primary="Mandag 10:00 - 19:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Tirsdag 08:00 - 17:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Onsdag 08:00 - 19:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Torsdag 07:00 - 19:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Fredag 10:00 - 17:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Lørdag 09:00 - 14:00" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Søndag lukke" />
          </ListItem>
        </List>
      </Box>
    </Box>
  );
}
