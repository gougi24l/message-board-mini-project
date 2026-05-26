import { TextField, Button, Stack } from "@mui/material";

export default function MessageForm({
  username,
  setUsername,
  message,
  setMessage,
  handleSubmit,
}) {
  return (
    <form onSubmit={handleSubmit}>
      <Stack spacing={2} sx={{ mb: 3 }}>

        <TextField
          label="Username"
          variant="outlined"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          fullWidth
          required
        />

        <TextField
          label="Message"
          variant="outlined"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          fullWidth
          multiline
          rows={3}
          required
        />

        <Button variant="contained" type="submit">
          Post Message
        </Button>

      </Stack>
    </form>
  );
}