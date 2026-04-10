exports.handleChat = async (req, res) => {
  const { message } = req.body;
  // placeholder: integrate OpenAI or local model here
  res.json({ reply: `Echo: ${message}` });
};
