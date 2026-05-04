import express from 'express';
import Conversion from '../models/Conversion.js';

const router = express.Router();

const units = {
  Length: { mm: 0.001, cm: 0.01, m: 1, km: 1000, inch: 0.0254, foot: 0.3048, yard: 0.9144, mile: 1609.344 },
  Weight: { mg: 0.000001, g: 0.001, kg: 1, lb: 0.453592, oz: 0.0283495, ton: 1000 },
  Volume: { ml: 0.001, l: 1, cup: 0.236588, pint: 0.473176, quart: 0.946353, gallon: 3.78541 },
  Speed: { 'km/h': 1, 'mph': 1.60934, 'm/s': 3.6, knot: 1.852 },
};

function convert(category, fromUnit, toUnit, value) {
  if (category === 'Temperature') {
    if (fromUnit === 'Celsius' && toUnit === 'Fahrenheit') return (value * 9) / 5 + 32;
    if (fromUnit === 'Celsius' && toUnit === 'Kelvin') return value + 273.15;
    if (fromUnit === 'Fahrenheit' && toUnit === 'Celsius') return ((value - 32) * 5) / 9;
    if (fromUnit === 'Fahrenheit' && toUnit === 'Kelvin') return ((value - 32) * 5) / 9 + 273.15;
    if (fromUnit === 'Kelvin' && toUnit === 'Celsius') return value - 273.15;
    if (fromUnit === 'Kelvin' && toUnit === 'Fahrenheit') return ((value - 273.15) * 9) / 5 + 32;
    return value;
  }
  const map = units[category];
  if (!map) throw new Error('Invalid category');
  if (!map[fromUnit] || !map[toUnit]) throw new Error('Invalid unit');
  return (value * map[fromUnit]) / map[toUnit];
}

// POST /api/convert
router.post('/convert', async (req, res) => {
  try {
    const { category, fromUnit, toUnit, value } = req.body;
    if (!category || !fromUnit || !toUnit || value === undefined)
      return res.status(400).json({ error: 'Missing required fields' });

    const result = parseFloat(convert(category, fromUnit, toUnit, parseFloat(value)).toFixed(6));
    const record = await Conversion.create({ category, fromUnit, toUnit, value, result });
    res.json({ result, id: record._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/history
router.get('/history', async (req, res) => {
  try {
    const history = await Conversion.find().sort({ createdAt: -1 }).limit(50);
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch history' });
  }
});

// DELETE /api/history/:id
router.delete('/history/:id', async (req, res) => {
  try {
    await Conversion.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete entry' });
  }
});

export default router;
