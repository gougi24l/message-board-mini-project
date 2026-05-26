import { Card, CardContent, Typography, Button, Stack } from "@mui/material";

export default function MessageCard({ msg, handleDelete }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>

        <Typography variant="h6">
          {msg.username}
        </Typography>

        <Typography variant="body1" sx={{ mb: 1 }}>
          {msg.message}
        </Typography>

        <Stack direction="row" justifyContent="flex-end">
          <Button
            color="error"
            variant="outlined"
            onClick={() => handleDelete(msg.id)}
          >
            Delete
          </Button>
        </Stack>

      </CardContent>
    </Card>
  );
}