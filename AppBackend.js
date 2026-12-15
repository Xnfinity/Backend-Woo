const express = require('express');
const mongoose = require('mongoose');

const pointSchema = new mongoose.Schema({
  name: String,
  content: String,
});

const PointTest = mongoose.model('PointTest', pointSchema);
module.exports = PointTest;

const app = express();
app.use(express.json());

// Note: Rotate this database password in MongoDB Atlas and move the URI to an environment variable
mongoose.connect('mongodb+srv://imandiabudy_db_user:p2kWLxT1J9gQVBoY@webdev.iimgyf9.mongodb.net/mydb')
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.error('MongoDB connection error:', err));

// Quick browser test (creates a document via GET)
app.get('/', async (req, res) => {
  try {
    const point = await PointTest.create({
      name: req.query.name || 'Browser Test',
      content: req.query.content || 'Created from browser visit',
    });
    res.status(201).json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// CREATE a new point (POST)
app.post('/points', async (req, res) => {
  try {
    const point = await PointTest.create({
      name: req.body.name,
      content: req.body.content,
    });
    res.status(201).json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// READ all points (GET)
app.get('/points', async (req, res) => {
  try {
    const points = await PointTest.find();
    res.status(200).json(points);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// READ a single point by ID (GET)
app.get('/points/:id', async (req, res) => {
  try {
    const point = await PointTest.findById(req.params.id);
    if (!point) return res.status(404).json({ error: 'Point not found' });
    res.status(200).json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE a point by ID (PUT)
app.put('/points/:id', async (req, res) => {
  try {
    const point = await PointTest.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name, content: req.body.content },
      { new: true }
    );
    if (!point) return res.status(404).json({ error: 'Point not found' });
    res.status(200).json(point);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE a point by ID (DELETE)
app.delete('/points/:id', async (req, res) => {
  try {
    const point = await PointTest.findByIdAndDelete(req.params.id);
    if (!point) return res.status(404).json({ error: 'Point not found' });
    res.status(200).json({ message: 'Point deleted', point });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));