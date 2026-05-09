const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { auth } = require('./auth');

// Get all leads with filtering
router.get('/', auth, (req, res) => {
  let query = "SELECT * FROM leads";
  const params = [];
  const filters = [];

  if (req.query.status) {
    filters.push("status = ?");
    params.push(req.query.status);
  }
  if (req.query.source) {
    filters.push("source = ?");
    params.push(req.query.source);
  }
  if (req.query.salesperson) {
    filters.push("salesperson = ?");
    params.push(req.query.salesperson);
  }
  if (req.query.search) {
    filters.push("(name LIKE ? OR company LIKE ? OR email LIKE ?)");
    const searchVal = `%${req.query.search}%`;
    params.push(searchVal, searchVal, searchVal);
  }

  if (filters.length > 0) {
    query += " WHERE " + filters.join(" AND ");
  }

  query += " ORDER BY created_at DESC";

  db.all(query, params, (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(rows);
  });
});

// Get single lead with notes
router.get('/:id', auth, (req, res) => {
  db.get("SELECT * FROM leads WHERE id = ?", [req.params.id], (err, lead) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    db.all("SELECT * FROM notes WHERE lead_id = ? ORDER BY created_at DESC", [req.params.id], (err, notes) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      lead.notes = notes;
      res.json(lead);
    });
  });
});

// Create lead
router.post('/', auth, (req, res) => {
  const { name, company, email, phone, source, salesperson, status, deal_value } = req.body;
  
  const query = `INSERT INTO leads (name, company, email, phone, source, salesperson, status, deal_value) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;
  const params = [name, company, email, phone, source, salesperson, status || 'New', deal_value || 0];

  db.run(query, params, function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.status(201).json({ id: this.lastID, ...req.body });
  });
});

// Update lead
router.put('/:id', auth, (req, res) => {
  const { name, company, email, phone, source, salesperson, status, deal_value } = req.body;
  const updatedAt = new Date().toISOString();

  const query = `UPDATE leads SET 
                 name = ?, company = ?, email = ?, phone = ?, 
                 source = ?, salesperson = ?, status = ?, deal_value = ?, 
                 updated_at = ? 
                 WHERE id = ?`;
  const params = [name, company, email, phone, source, salesperson, status, deal_value, updatedAt, req.params.id];

  db.run(query, params, function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (this.changes === 0) return res.status(404).json({ message: 'Lead not found' });
    res.json({ id: req.params.id, ...req.body });
  });
});

// Delete lead
router.delete('/:id', auth, (req, res) => {
  db.run("DELETE FROM leads WHERE id = ?", [req.params.id], function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json({ message: 'Lead deleted' });
  });
});

// Add note to lead
router.post('/:id/notes', auth, (req, res) => {
  const { content } = req.body;
  const lead_id = req.params.id;
  const created_by = req.user.name;

  db.run("INSERT INTO notes (lead_id, content, created_by) VALUES (?, ?, ?)", 
    [lead_id, content, created_by], function(err) {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.status(201).json({ id: this.lastID, lead_id, content, created_by, created_at: new Date().toISOString() });
  });
});

module.exports = router;
