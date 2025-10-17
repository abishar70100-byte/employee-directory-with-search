const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  position: { type: String },
  department: { type: String },
  salary: { type: Number }
});

module.exports = mongoose.model('Employee', employeeSchema);
