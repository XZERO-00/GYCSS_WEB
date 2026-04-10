exports.handleContact = async (req, res) => {
  const payload = req.body;
  // placeholder: send email or store in DB
  res.json({ success: true, received: payload });
};
