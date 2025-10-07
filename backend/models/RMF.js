// compute last purchase, frequency, monetary per customer
const pipelineRFM = [
    { $match: { status: 'completed' } },
    { $group: {
        _id: '$customerId',
        lastPurchase: { $max: '$createdAt' },
        frequency: { $sum: 1 },
        monetary: { $sum: '$totalAmount' }
    }},
    { $project: {
        recencyDays: { $divide: [ { $subtract: [ new Date(), "$lastPurchase" ] }, 1000*60*60*24 ] },
        frequency: 1,
        monetary: 1
    }},
    // optional: compute RFM scores by bucketing
    { $addFields: {
       rScore: { $switch: {
         branches: [
           { case: { $lt: ["$recencyDays", 30] }, then: 5 },
           { case: { $lt: ["$recencyDays", 90] }, then: 4 },
           { case: { $lt: ["$recencyDays", 180] }, then: 3 },
           { case: { $lt: ["$recencyDays", 365] }, then: 2 }
         ],
         default: 1
       }},
       fScore: { $switch: {
         branches: [
           { case: { $gte: ["$frequency", 12] }, then: 5 },
           { case: { $gte: ["$frequency", 6] }, then: 4 },
           { case: { $gte: ["$frequency", 3] }, then: 3 }
         ],
         default: 1
       }},
       mScore: { $switch: {
         branches: [
           { case: { $gte: ["$monetary", 1000] }, then: 5 },
           { case: { $gte: ["$monetary", 500] }, then: 4 },
           { case: { $gte: ["$monetary", 100] }, then: 3 }
         ],
         default: 1
       }}
    }},
    { $project: { rScore:1, fScore:1, mScore:1, rfmScore: { $add: ["$rScore","$fScore","$mScore"] } } }
  ];
  