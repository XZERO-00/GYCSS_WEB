exports.track = (req, res) => {
  // placeholder: persist analytics events
  console.log('analytics event', req.body);
  res.json({ ok: true });
};
