// backend/models/Lead.js
import mongoose from 'mongoose';

const LeadSchema = new mongoose.Schema({
  name: String,
  email: { type: String, lowercase: true },
  phone: String,
  source: String,      // e.g., 'facebook', 'organic', 'referral'
  channel: String,     // channel name
  createdAt: { type: Date, default: Date.now },
  status: { type: String, enum: ['Prospect','Qualified','Customer','Loyal'], default: 'Prospect' },
  priority: { type: Number, default: 0 },
  identityHash: { type: String, required: true, unique: true, index: true },
  metadata: Object
});

const Lead = mongoose.model('Lead', LeadSchema);
export default Lead;
