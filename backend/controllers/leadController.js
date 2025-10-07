// backend/controllers/leadController.js
import express from 'express';
import Lead from '../models/Lead.js';
import { identityHash } from '../utils/hashing.js';
import PriorityQueue from '../utils/priorityQueue.js';
import { initFirebase } from '../firebase/firebaseAdminInit.js';

const router = express.Router();
const { db } = initFirebase();

// in-memory Priority Queue for qualification demo
const pq = new PriorityQueue((a, b) => a.priority > b.priority);

function computeInitialPriority(lead) {
  const channelWeights = { facebook: 5, google: 4, referral: 6, organic: 2 };
  const w = channelWeights[lead.channel] || 1;
  const recencyFactor =
    1 / (((Date.now() - (lead.createdAt || Date.now())) / (1000 * 60 * 60)) + 1);
  return w * 10 * recencyFactor;
}

router.post('/', async (req, res) => {
  try {
    const { name, email, phone, source, channel, metadata } = req.body;
    const idHash = identityHash(email, phone);

    let lead = await Lead.findOne({ identityHash: idHash });
    if (lead) {
      return res.status(200).json({ message: 'Duplicate lead', lead });
    }

    lead = await Lead.create({
      name,
      email,
      phone,
      source,
      channel,
      identityHash: idHash,
      metadata,
    });

    lead.priority = computeInitialPriority(lead);
    await lead.save();

    pq.push({ id: lead._id.toString(), priority: lead.priority });

    // Push to Firebase Firestore
    await db.collection('realtime').doc('summary').set(
      {
        lastLeadAt: new Date(),
        lastLead: { id: lead._id.toString(), name: lead.name, channel: lead.channel },
      },
      { merge: true }
    );

    res.json({ message: 'Lead saved', lead });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.post('/qualify-top', async (req, res) => {
  try {
    const top = pq.pop();
    if (!top) return res.status(404).json({ message: 'No leads in queue' });

    const lead = await Lead.findById(top.id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    lead.status = 'Qualified';
    await lead.save();

    await db.collection('realtime').doc('summary').set(
      {
        lastQualifiedAt: new Date(),
        lastQualified: { id: lead._id.toString(), name: lead.name },
      },
      { merge: true }
    );

    res.json({ message: 'Qualified lead', lead });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
