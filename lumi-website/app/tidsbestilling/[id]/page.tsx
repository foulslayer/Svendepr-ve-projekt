"use client";
import { useCalendarApp, ScheduleXCalendar } from "@schedule-x/react";
import { createViewWeek } from "@schedule-x/calendar";
import { createEventsServicePlugin } from "@schedule-x/events-service";
import "temporal-polyfill/global";
import "@schedule-x/theme-default/dist/index.css";
import { useEffect, useState } from "react";
import axios from "axios";
import { Box } from "@mui/material";
import ScheduleModal from "@/components/ScheduleModal";
import { use } from "react";
import Header from "@/components/header";

function availabilityToEvent(a: any) {
  const dateString = a.date.split("T")[0];
  const startISO = `${dateString}T${a.start_time}+00:00[UTC]`;
  const endISO = `${dateString}T${a.end_time}+00:00[UTC]`;
  return {
    id: a.id.toString(),
    title: "Availability",
    people: `${a.employee.first_name} ${a.employee.last_name}`,
    start: Temporal.ZonedDateTime.from(startISO),
    end: Temporal.ZonedDateTime.from(endISO),
    services: a.employee.services,
  };
}

export default function CalendarApp({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [open, setOpen] = useState(false);

  const handleOpen = (event: any) => {
    setSelectedEvent(event);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const eventsService = createEventsServicePlugin();
  const calendar = useCalendarApp({
    views: [createViewWeek()],
    events: [],
    plugins: [eventsService],
  });

  useEffect(() => {
    const fetchData = async () => {
      if (calendar) return;
      const token = localStorage.getItem("token");
      try {
        const response = await axios.get(`http://localhost:3000/employee-availabilities/${id}/available-times`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const events = response.data.map(availabilityToEvent);
        eventsService.set(events);
      } catch (e) {
        console.error("Failed fetching events:", e);
      }
    };
    fetchData();
  }, [eventsService]);

  const EventComponent = ({ calendarEvent }: { calendarEvent: any }) => {
    return (
      <div
        className="sx__time-grid-event sx__event is-event-new "
        style={{
          backgroundColor: "var(--sx-color-primary-container)",
          color: "var(--sx-color-on-primary-container)",
          borderInlineStart: "4px solid var(--sx-color-primary)",
        }}
        onClick={() => handleOpen(calendarEvent)}
      >
        <div className="sx__time-grid-event-inner">
          <div className="sx__time-grid-event-title">{calendarEvent.title}</div>
          <div className="sx__time-grid-event-time">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="sx__event-icon">
              <path d="M12 8V12L15 15" stroke="var(--sx-color-on-primary-container)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="12" cy="12" r="9" stroke="var(--sx-color-on-primary-container)" strokeWidth="2" />
            </svg>
            {calendarEvent.start.toPlainTime().toString()} – {calendarEvent.end.toPlainTime().toString()}
          </div>
        </div>
      </div>
    );
  };

  return (
    <Box sx={{ width: "100vw", height: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <Box
        sx={{
          flex: 1,
          height: "100%",
          overflow: "auto",
        }}
      >
        <ScheduleXCalendar calendarApp={calendar} customComponents={{ timeGridEvent: EventComponent }} />
        <ScheduleModal open={open} handleClose={handleClose} event={selectedEvent} />
      </Box>
    </Box>
  );
}
