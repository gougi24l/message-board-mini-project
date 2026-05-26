const express = require("express");
const cors = require("cors");
const db = require("./firebase");

const app = express();

app.use(cors());
app.use(express.json());

const messagesCollection = db.collection("messages");


// GET all posts
app.get("/messages", async (req, res) => {
  try {
    const snapshot = await messagesCollection.orderBy("createdAt", "desc").get();

    const messages = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// GET recent posts
app.get("/messages/recent/:time", async (req, res) => {
  try {
    const { time } = req.params;

    let milliseconds = 0;

    if (time === "hour") milliseconds = 3600000;
    else if (time === "day") milliseconds = 86400000;
    else if (time === "week") milliseconds = 604800000;

    const cutoff = Date.now() - milliseconds;

    const snapshot = await messagesCollection.get();

    const messages = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter((msg) => msg.createdAt >= cutoff);

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// POST new message
app.post("/messages", async (req, res) => {
  try {
    const { username, message } = req.body;

    const newMessage = {
      username,
      message,
      createdAt: Date.now(),
    };

    const docRef = await messagesCollection.add(newMessage);

    res.status(201).json({
      id: docRef.id,
      ...newMessage,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// PUT update message
app.put("/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { username, message } = req.body;

    await messagesCollection.doc(id).update({
      username,
      message,
    });

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// DELETE message
app.delete("/messages/:id", async (req, res) => {
  try {
    const { id } = req.params;

    await messagesCollection.doc(id).delete();

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});