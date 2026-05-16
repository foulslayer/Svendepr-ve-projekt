"use client";
import { useState, useEffect } from "react";
import { Box, Typography, Button, FormControlLabel, Checkbox, CardMedia, Card, CardContent, CardActions } from "@mui/material";
import Header from "@/components/header";
import { useRouter } from "next/navigation";
import axios from "axios";

export default function choosehairdresser() {
  const [employees, setEmployees] = useState<any[]>([]);
  const [filter, setFilter] = useState({
    herreklip: false,
    dameklip: false,
    skæg: false,
    farvning: false,
    brynVipper: false,
  });

  useEffect(() => {
    async function getEmployees() {
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get("http://localhost:3000/employees", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setEmployees(response.data);
        console.log(response.data);
        console.log(response.status);
      } catch (error) {
        alert("failed to login " + error);
      }
    }

    getEmployees();
  }, []);

  const filteredEmployees = employees.filter((employee) => {
    if (filter.herreklip && !employee.services.some((service: { name: string }) => service.name === "herreklip")) return false;
    if (filter.dameklip && !employee.services.some((service: { name: string }) => service.name.toLowerCase() === "dameklip")) return false;
    if (filter.skæg && !employee.services.some((service: { name: string }) => service.name.toLowerCase() === "skæg")) return false;
    if (filter.farvning && !employee.services.some((service: { name: string }) => service.name.toLowerCase() === "farvning")) return false;
    if (filter.brynVipper && !employee.services.some((service: { name: string }) => service.name.toLowerCase() === "brynvipper")) return false;

    return true;
  });

  const router = useRouter();
  return (
    <Box display="flex" flexDirection="column" alignItems="center" gap={4}>
      <Header />
      <Typography variant="h3" fontWeight="bold" mt={2}>
        vælg din frisør
      </Typography>
      <Box>
        <FormControlLabel control={<Checkbox checked={filter.herreklip} onChange={(e) => setFilter({ ...filter, herreklip: e.target.checked })} />} label="Herreklip" />
        <FormControlLabel control={<Checkbox checked={filter.dameklip} onChange={(e) => setFilter({ ...filter, dameklip: e.target.checked })} />} label="dameklip" />
        <FormControlLabel control={<Checkbox checked={filter.skæg} onChange={(e) => setFilter({ ...filter, skæg: e.target.checked })} />} label="skæg" />
        <FormControlLabel control={<Checkbox checked={filter.farvning} onChange={(e) => setFilter({ ...filter, farvning: e.target.checked })} />} label="farvning" />
        <FormControlLabel control={<Checkbox checked={filter.brynVipper} onChange={(e) => setFilter({ ...filter, brynVipper: e.target.checked })} />} label="brynVipper" />
      </Box>

      <Box display="flex" flexDirection="row" gap={4} flexWrap="wrap" justifyContent="flex-start" width="100%">
        {filteredEmployees.map((employee) => (
          <Card key={employee.id} sx={{ maxWidth: 345 }}>
            <CardMedia sx={{ height: 250 }} image="/avatar.png" title="avatar" />
            <CardContent>
              <Typography variant="h5" component="div">
                {employee.first_name + " " + employee.last_name}
              </Typography>
              <Typography variant="h6" component="div">
                {"email:" + employee.email + " " + "tlf:" + employee.tlf}
              </Typography>
              <Typography variant="body2" component="div" sx={{ color: "text.secondary" }}>
                tilbyder:
                <ul style={{ display: "flex" }}>
                  {employee.services.map((service: { id: number; name: string }) => (
                    <li key={service.id}>{service.name}, </li>
                  ))}
                </ul>
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => router.push(`/tidsbestilling/${employee.id}`)}>
                vælg
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
