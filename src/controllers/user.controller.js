export const profile = (req, res) => {
  res.json({
    message: 'Protected profile route',
    user: req.user
  });
};

export const admin = (req, res) => {
  res.json({
    message: 'Admin route access granted'
  });
};