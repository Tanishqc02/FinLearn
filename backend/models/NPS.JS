const pipelineNPS = [
    { $group: {
      _id: null,
      total: { $sum: 1 },
      promoters: { $sum: { $cond: [ { $gte: ['$score', 9] }, 1, 0 ] } },
      passives:  { $sum: { $cond: [ { $and: [ { $gte: ['$score',7] }, { $lt: ['$score',9] } ] }, 1, 0 ] } },
      detractors: { $sum: { $cond: [ { $lt: ['$score',7] }, 1, 0 ] } }
    }},
    { $project: {
      nps: { $multiply: [ { $subtract: [ { $divide: ['$promoters','$total'] }, { $divide: ['$detractors','$total'] } ] }, 100 ] },
      total:1, promoters:1, detractors:1, passives:1
    }}
  ];
  