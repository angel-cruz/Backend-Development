const { Schema, model } = require('mongoose');

const taskSchema = new Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, default: '', maxlength: 2000 },
  status: { type: String, enum: ['To Do', 'In Progress', 'Done'], default: 'To Do' },
  project: { type: Schema.Types.ObjectId, ref: 'Project', required: true, index: true }
}, { timestamps: true });

module.exports = model('Task', taskSchema);
