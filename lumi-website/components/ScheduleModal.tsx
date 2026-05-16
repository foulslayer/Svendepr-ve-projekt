import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";
import axios from "axios";

export default function ScheduleModal({ open, handleClose, event }: { open: boolean; handleClose: () => void; event: any }) {
  const [selectService, setselectService] = useState("");

  const router = useRouter();

  const handleChange = (event: SelectChangeEvent) => {
    setselectService(event.target.value);
  };

  const style = {
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    justifyContent: "center",
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: 400,
    bgcolor: "background.paper",
    border: "2px solid #000",
    boxShadow: 24,
    p: 4,
  };

  const Book = async () => {
    const token = localStorage.getItem("token");
    try {
      console.log(event.id, selectService, token);
      const response = await axios.post(
        "http://localhost:3000/bookings",
        { employeeAvailability_id: Number(event.id), service_id: Number(selectService) },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      router.push("/confirmation");
    } catch (e) {
      console.error("Failed fetching events:", e);
    }
  };

  return (
    <Modal open={open} onClose={handleClose} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">
      <Box sx={style}>
        <Typography variant="h6" component="h1">
          {event ? `Din frisør: ${event.people}` : "Loading..."}
        </Typography>
        <Typography variant="h6" component="h2">
          {event ? `Tiden du har valgt: ${event.start.toPlainTime().toString()}` : "Loading..."}
        </Typography>
        <Typography sx={{ mt: 2, display: "flex", justifyContent: "center" }}>Vælg klip eller behandling</Typography>
        <FormControl sx={{ m: 1, minWidth: 80 }}>
          <InputLabel></InputLabel>
          <Select value={selectService} onChange={handleChange} autoWidth label="service">
            {event ? (
              event.services.map((service: { id: number; name: string }) => (
                <MenuItem key={service.id} value={service.id}>
                  {service.name}
                </MenuItem>
              ))
            ) : (
              <MenuItem disabled>Loading...</MenuItem>
            )}
          </Select>

          <Button variant="contained" onClick={Book} disabled={!selectService}>
            Bekræft tid og behandling
          </Button>
        </FormControl>
      </Box>
    </Modal>
  );
}
