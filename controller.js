const getalldata = (req, res) => {
  res.json({ data: 'Here is all the data' });
};
const createdata = (req, res) => {
  res.json({ message: 'Data created successfully' });
};

module.exports = { getalldata, createdata };