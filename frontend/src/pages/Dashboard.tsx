import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
// import { Booking, getBookings } from "../api/booking.api";
import type { Booking } from "../api/booking.api";
import { getBookings } from "../api/booking.api";
import BookingForm from "../components/BookingForm";
import BookingTable from "../components/BookingTable";

export default function Dashboard() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const load = async () => {
    const data = await getBookings();
    setBookings(data);
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Booking Dashboard
      </Typography>

      <BookingForm onSuccess={load} />
      <BookingTable bookings={bookings} onRefresh={load} />
    </Container>
  );
}
