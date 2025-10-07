// average order value * avg purchase frequency * avg lifespan
const pipelineCLV = [
    { $match: { status: 'completed' }},
    { $group: {
      _id: '$customerId',
      totalSpent: { $sum: '$totalAmount' },
      orders: { $sum: 1 },
      firstOrder: { $min: '$createdAt' },
      lastOrder: { $max: '$createdAt' }
    }},
    { $project: {
      avgOrderValue: { $divide: ['$totalSpent', '$orders'] },
      frequencyPerPeriodDays: { $divide: ['$orders', { $divide: [ { $subtract: [ '$lastOrder', '$firstOrder' ] }, 1000*60*60*24 ] } ]},
      lifespanDays: { $divide: [ { $subtract: [ '$lastOrder', '$firstOrder' ] }, 1000*60*60*24 ]},
      totalSpent: 1
    }},
    // CLV (very simple) = avgOrderValue * (orders / lifespanYears)
    { $addFields: {
      lifespanYears: { $divide: ['$lifespanDays', 365] },
      CLV: { $cond: [
        { $gt: ['$lifespanYears', 0] },
        { $multiply: ['$avgOrderValue', { $divide: ['$orders', { $multiply: ['$lifespanYears', 1] } ] }] },
        '$avgOrderValue'
      ]}
    }},
    { $project: { CLV:1, avgOrderValue:1, orders:1 } }
  ];
  