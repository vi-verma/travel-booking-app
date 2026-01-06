import { useState } from "react";
import { Button, TextField, Paper, Stack } from "@mui/material";
import { createBooking } from "../api/booking.api";
import { useSnackbar } from "../context/SnackbarContext";
// import { createBooking } from "../api/booking.api";

interface Props {
  onSuccess: () => void;
}

export default function BookingForm({ onSuccess }: Props) {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    bookingDate: "",
  });
  const [loading, setLoading] = useState(false);
  const { showMessage } = useSnackbar();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // await createBooking(form);
    try {
      await createBooking(form);
      showMessage("Booking created successfully", "success");
    } catch (err: any) {
      showMessage(err.message, "error");
    }
    setForm({ customerName: "", email: "", bookingDate: "" });
    setLoading(false);
    onSuccess();
  };

  return (
    <Paper sx={{ p: 3 }}>
      <form onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Customer Name"
            name="customerName"
            value={form.customerName}
            onChange={handleChange}
            required
          />

          <TextField
            label="Email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <TextField
            label="Booking Date"
            type="date"
            name="bookingDate"
            InputLabelProps={{ shrink: true }}
            value={form.bookingDate}
            onChange={handleChange}
            required
          />

          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? "Creating..." : "Create Booking"}
          </Button>
        </Stack>
      </form>
    </Paper>
  );
}
