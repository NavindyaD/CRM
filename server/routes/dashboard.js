const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { auth } = require('./auth');

router.get('/', auth, (req, res) => {
  const stats = {};

  db.serialize(() => {
    // Total Leads
    db.get("SELECT COUNT(*) as total FROM leads", (err, row) => {
      stats.totalLeads = row.total;
    });

    // Count by Status
    db.get("SELECT COUNT(*) as count FROM leads WHERE status = 'New'", (err, row) => {
      stats.newLeads = row.count;
    });

    db.get("SELECT COUNT(*) as count FROM leads WHERE status = 'Qualified'", (err, row) => {
      stats.qualifiedLeads = row.count;
    });

    db.get("SELECT COUNT(*) as count FROM leads WHERE status = 'Won'", (err, row) => {
      stats.wonLeads = row.count;
    });

    db.get("SELECT COUNT(*) as count FROM leads WHERE status = 'Lost'", (err, row) => {
      stats.lostLeads = row.count;
    });

    // Deal Values
    db.get("SELECT SUM(deal_value) as total_value FROM leads", (err, row) => {
      stats.totalDealValue = row.total_value || 0;
    });

    db.get("SELECT SUM(deal_value) as won_value FROM leads WHERE status = 'Won'", (err, row) => {
      stats.wonDealValue = row.won_value || 0;
      
      // Send response after last query
      res.json(stats);
    });
  });
});

module.exports = router;
