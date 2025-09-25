require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Booking = require('./models/Booking');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true });

app.post('/api/bookings', async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.send({ message: 'Booking saved!' });
});

app.get('/', (req, res) => res.send('Ruchita Makeup Artist API'));

app.listen(5000, () => console.log('Backend running on port 5000'));

app.get('/api/bookings', async (req, res) => {
    const bookings = await Booking.find();
    res.json(bookings);
  });
  