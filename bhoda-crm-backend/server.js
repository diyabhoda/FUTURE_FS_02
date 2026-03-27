// server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db'); // Import db.js
const app = express();

app.use(cors());
app.use(express.json()); // For parsing JSON request bodies

// --- API Routes ---

// Get all leads
app.get('/api/leads', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    console.error('GET /api/leads error:', err);
    res.status(500).json({ error: 'Database query failed' });
  }
});

// Add a new lead
app.post('/api/leads', async (req, res) => {
  const { name, email, source, status, notes } = req.body;
  try {
    const [result] = await pool.query(
      'INSERT INTO leads (name, email, source, status, notes) VALUES (?, ?, ?, ?, ?)',
      [name, email, source, status || 'new', notes || '']
    );
    res.json({ id: result.insertId, name, email, source, status, notes });
  } catch (err) {
    console.error('POST /api/leads error:', err);
    res.status(500).json({ error: 'Failed to add lead' });
  }
});

// Update lead status or notes
app.put('/api/leads/:id', async (req, res) => {
  const { id } = req.params;
  const { status, notes } = req.body;
  try {
    await pool.query(
      'UPDATE leads SET status = ?, notes = ? WHERE id = ?',
      [status, notes, id]
    );
    res.json({ id, status, notes });
  } catch (err) {
    console.error(`PUT /api/leads/${id} error:`, err);
    res.status(500).json({ error: 'Failed to update lead' });
  }
});

// Delete a lead
app.delete('/api/leads/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM leads WHERE id = ?', [id]);
    res.json({ message: 'Lead deleted', id });
  } catch (err) {
    console.error(`DELETE /api/leads/${id} error:`, err);
    res.status(500).json({ error: 'Failed to delete lead' });
  }
});

// --- Start Server ---
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));