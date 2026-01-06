import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Button,
  Stack,
} from "@mui/material";
// import { Booking, updateBookingStatus } from "../api/booking.api";
import type { Booking } from "../api/booking.api";
import { updateBookingStatus } from "../api/booking.api";

interface Props {
  bookings: Booking[];
  onRefresh: () => void;
}

export default function BookingTable({ bookings, onRefresh }: Props) {
  const updateStatus = async (
    id: string,
    status: "CONFIRMED" | "CANCELLED"
  ) => {
    await updateBookingStatus(id, status);
    onRefresh();
  };

  return (
    <Paper sx={{ mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Customer</TableCell>
            <TableCell>Email</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Actions</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {bookings.map((b) => (
            <TableRow key={b._id}>
              <TableCell>{b.customerName}</TableCell>
              <TableCell>{b.email}</TableCell>
              <TableCell>
                {new Date(b.bookingDate).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <Chip
                  label={b.status}
                  color={
                    b.status === "CONFIRMED"
                      ? "success"
                      : b.status === "CANCELLED"
                      ? "error"
                      : "warning"
                  }
                />
              </TableCell>
              <TableCell>
                {b.status === "PENDING" && (
                  <Stack direction="row" spacing={1}>
                    <Button
                      size="small"
                      variant="contained"
                      color="success"
                      onClick={() => updateStatus(b._id, "CONFIRMED")}
                    >
                      Confirm
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => updateStatus(b._id, "CANCELLED")}
                    >
                      Cancel
                    </Button>
                  </Stack>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
