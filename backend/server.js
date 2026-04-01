const express = require("express");
const cors = require("cors");
const { routeMessage } = require("./workflow/router.js");
const { build } = require("./protocol/a2uiBuilder.js");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  try {
    let { userId, message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "message is required" });
    }

    if (message.actionType === "FLOW_NEXT") {
      message = message.payload;
    }

    const planner = await routeMessage(userId, message);

    const response = build(planner.response?.ui || planner.ui || []);

    return res.json(response);
  } catch (error) {
    console.error("Error in /chat:", error);

    return res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`AG-UI Enterprise Assistant active - A2-UI Protocol enabled`);
});
