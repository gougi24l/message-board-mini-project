import { useEffect, useState } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Paper,
  Box,
} from "@mui/material";

import MessageForm from "./components/messageForm";
import MessageList from "./components/messageList";

const API_URL = "http://localhost:5001/messages";

function App() {
  const [messages, setMessages] = useState([]);
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");

  const fetchMessages = async () => {
    const res = await axios.get(API_URL);
    setMessages(res.data);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post(API_URL, {
      username,
      message,
    });

    setUsername("");
    setMessage("");
    fetchMessages();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchMessages();
  };

  return (
    <Box sx={{ backgroundColor: "#f5f5f5", minHeight: "100vh", py: 5 }}>
      <Container maxWidth="sm">

        <Paper elevation={4} sx={{ padding: 3, borderRadius: 3 }}>
          <Typography variant="h4" align="center" gutterBottom>
            Message Board
          </Typography>

          <MessageForm
            username={username}
            setUsername={setUsername}
            message={message}
            setMessage={setMessage}
            handleSubmit={handleSubmit}
          />

          <MessageList
            messages={messages}
            handleDelete={handleDelete}
          />
        </Paper>

      </Container>
    </Box>
  );
}

export default App;