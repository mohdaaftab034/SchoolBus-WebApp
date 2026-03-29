export const schools = [
  {
    id: 'sch-001',
    name: 'Springfield Public School',
    city: 'Lucknow',
    state: 'UP',
    plan: 'Enterprise',
    status: 'Active',
    studentCount: 1480,
    busCount: 38,
    driverCount: 42,
    mrr: 68400,
    joinedDate: '2024-02-14',
    principal: {
      name: 'Neha Sharma',
      email: 'principal@springfield.edu',
      phone: '+91 98111 22334'
    }
  },
  {
    id: 'sch-002',
    name: 'Delhi Scholars Academy',
    city: 'New Delhi',
    state: 'Delhi',
    plan: 'Enterprise',
    status: 'Active',
    studentCount: 1260,
    busCount: 33,
    driverCount: 37,
    mrr: 59220,
    joinedDate: '2024-04-06',
    principal: {
      name: 'Arvind Narang',
      email: 'arvind.narang@dsa.edu',
      phone: '+91 98760 11882'
    }
  },
  {
    id: 'sch-003',
    name: 'Green Valley International',
    city: 'Noida',
    state: 'UP',
    plan: 'Enterprise',
    status: 'Overdue',
    studentCount: 980,
    busCount: 24,
    driverCount: 26,
    mrr: 47840,
    joinedDate: '2023-12-10',
    principal: {
      name: 'Ritu Khanna',
      email: 'ritu.khanna@gvi.edu',
      phone: '+91 98990 77221'
    }
  },
  {
    id: 'sch-004',
    name: 'Harmony Public School',
    city: 'Kanpur',
    state: 'UP',
    plan: 'Pro',
    status: 'Active',
    studentCount: 860,
    busCount: 18,
    driverCount: 21,
    mrr: 27520,
    joinedDate: '2024-05-11',
    principal: {
      name: 'Priyanka Sinha',
      email: 'principal@harmony.edu',
      phone: '+91 98220 88441'
    }
  },
  {
    id: 'sch-005',
    name: 'Stellar Convent School',
    city: 'Ghaziabad',
    state: 'UP',
    plan: 'Pro',
    status: 'Trial',
    studentCount: 520,
    busCount: 11,
    driverCount: 12,
    mrr: 14560,
    joinedDate: '2025-11-19',
    principal: {
      name: 'Anita Dabas',
      email: 'adabas@stellar.edu',
      phone: '+91 97110 22441'
    }
  },
  {
    id: 'sch-006',
    name: 'Blue Ridge School',
    city: 'Gurugram',
    state: 'Haryana',
    plan: 'Pro',
    status: 'Active',
    studentCount: 730,
    busCount: 14,
    driverCount: 16,
    mrr: 21900,
    joinedDate: '2024-08-03',
    principal: {
      name: 'Kabir Batra',
      email: 'kabir@blueridge.edu',
      phone: '+91 99580 11450'
    }
  },
  {
    id: 'sch-007',
    name: 'Lotus Valley High',
    city: 'Faridabad',
    state: 'Haryana',
    plan: 'Pro',
    status: 'Active',
    studentCount: 610,
    busCount: 13,
    driverCount: 14,
    mrr: 17690,
    joinedDate: '2024-09-12',
    principal: {
      name: 'Meenal Arora',
      email: 'meenal@lotusvalley.edu',
      phone: '+91 98102 55110'
    }
  },
  {
    id: 'sch-008',
    name: 'Pine Crest School',
    city: 'Meerut',
    state: 'UP',
    plan: 'Pro',
    status: 'Suspended',
    studentCount: 430,
    busCount: 9,
    driverCount: 10,
    mrr: 10320,
    joinedDate: '2024-01-27',
    principal: {
      name: 'Vikas Rana',
      email: 'vikas.rana@pinecrest.edu',
      phone: '+91 98971 00457'
    }
  },
  {
    id: 'sch-009',
    name: 'Sunrise Model School',
    city: 'Agra',
    state: 'UP',
    plan: 'Basic',
    status: 'Trial',
    studentCount: 360,
    busCount: 8,
    driverCount: 8,
    mrr: 6120,
    joinedDate: '2026-01-15',
    principal: {
      name: 'Nitin Verma',
      email: 'nitin.verma@sunrise.edu',
      phone: '+91 98370 11052'
    }
  },
  {
    id: 'sch-010',
    name: 'Vidya Niketan School',
    city: 'Prayagraj',
    state: 'UP',
    plan: 'Basic',
    status: 'Overdue',
    studentCount: 290,
    busCount: 7,
    driverCount: 7,
    mrr: 4640,
    joinedDate: '2025-03-08',
    principal: {
      name: 'Shalini Dixit',
      email: 'sdixit@vidyaniketan.edu',
      phone: '+91 99190 88670'
    }
  },
  {
    id: 'sch-011',
    name: 'Riverdale Public School',
    city: 'Jaipur',
    state: 'Rajasthan',
    plan: 'Basic',
    status: 'Active',
    studentCount: 410,
    busCount: 10,
    driverCount: 10,
    mrr: 7380,
    joinedDate: '2024-11-29',
    principal: {
      name: 'Gaurav Mehta',
      email: 'gaurav@riverdale.edu',
      phone: '+91 98290 55430'
    }
  },
  {
    id: 'sch-012',
    name: 'Oakwood Senior School',
    city: 'Patna',
    state: 'Bihar',
    plan: 'Basic',
    status: 'Active',
    studentCount: 340,
    busCount: 7,
    driverCount: 8,
    mrr: 5780,
    joinedDate: '2025-06-18',
    principal: {
      name: 'Rakesh Tiwari',
      email: 'rtiwari@oakwood.edu',
      phone: '+91 93041 66552'
    }
  }
]

export const mrrHistory = [
  { month: 'Apr', mrr: 80000 },
  { month: 'May', mrr: 98000 },
  { month: 'Jun', mrr: 116000 },
  { month: 'Jul', mrr: 141000 },
  { month: 'Aug', mrr: 168000 },
  { month: 'Sep', mrr: 194000 },
  { month: 'Oct', mrr: 221000 },
  { month: 'Nov', mrr: 247000 },
  { month: 'Dec', mrr: 273000 },
  { month: 'Jan', mrr: 306000 },
  { month: 'Feb', mrr: 341000 },
  { month: 'Mar', mrr: 374000 }
]

export const newSchoolsByMonth = [
  { month: 'Oct', schools: 2 },
  { month: 'Nov', schools: 1 },
  { month: 'Dec', schools: 3 },
  { month: 'Jan', schools: 2 },
  { month: 'Feb', schools: 1 },
  { month: 'Mar', schools: 3 }
]

export const subscriptionEvents = [
  {
    id: 'evt-001',
    schoolId: 'sch-004',
    schoolName: 'Harmony Public School',
    event: 'Upgraded',
    fromPlan: 'Basic',
    toPlan: 'Pro',
    date: '2026-03-03',
    mrrImpact: 11200
  },
  {
    id: 'evt-002',
    schoolId: 'sch-009',
    schoolName: 'Sunrise Model School',
    event: 'Trial started',
    fromPlan: '-',
    toPlan: 'Basic',
    date: '2026-01-15',
    mrrImpact: 6120
  },
  {
    id: 'evt-003',
    schoolId: 'sch-003',
    schoolName: 'Green Valley International',
    event: 'Downgraded',
    fromPlan: 'Enterprise',
    toPlan: 'Pro',
    date: '2026-02-07',
    mrrImpact: -8360
  },
  {
    id: 'evt-004',
    schoolId: 'sch-010',
    schoolName: 'Vidya Niketan School',
    event: 'Cancelled',
    fromPlan: 'Basic',
    toPlan: '-',
    date: '2025-12-29',
    mrrImpact: -4640
  },
  {
    id: 'evt-005',
    schoolId: 'sch-005',
    schoolName: 'Stellar Convent School',
    event: 'Trial started',
    fromPlan: '-',
    toPlan: 'Pro',
    date: '2025-11-19',
    mrrImpact: 14560
  },
  {
    id: 'evt-006',
    schoolId: 'sch-008',
    schoolName: 'Pine Crest School',
    event: 'Cancelled',
    fromPlan: 'Pro',
    toPlan: '-',
    date: '2026-03-10',
    mrrImpact: -10320
  },
  {
    id: 'evt-007',
    schoolId: 'sch-002',
    schoolName: 'Delhi Scholars Academy',
    event: 'Upgraded',
    fromPlan: 'Pro',
    toPlan: 'Enterprise',
    date: '2025-10-25',
    mrrImpact: 18240
  },
  {
    id: 'evt-008',
    schoolId: 'sch-012',
    schoolName: 'Oakwood Senior School',
    event: 'Downgraded',
    fromPlan: 'Pro',
    toPlan: 'Basic',
    date: '2026-02-19',
    mrrImpact: -3920
  }
]

export const sentAnnouncements = [
  {
    id: 'msg-001',
    subject: 'Mandatory GPS audit this Friday',
    recipients: 'All schools',
    sentAt: '2026-03-21 10:30',
    openedPercent: 82,
    message:
      'Please verify that all buses have active GPS units and submit your compliance checklist before Friday 6 PM.'
  },
  {
    id: 'msg-002',
    subject: 'Enterprise plan invoicing cycle update',
    recipients: 'Enterprise schools',
    sentAt: '2026-03-17 14:15',
    openedPercent: 74,
    message:
      'Starting April, enterprise invoices will be generated on the 1st of each month with 7-day payment terms.'
  },
  {
    id: 'msg-003',
    subject: 'UP schools: route compliance reminder',
    recipients: 'State: UP',
    sentAt: '2026-03-11 09:10',
    openedPercent: 69,
    message:
      'Reminder to upload approved route maps for the new academic term by the end of this week.'
  },
  {
    id: 'msg-004',
    subject: 'Pro schools webinar invite',
    recipients: 'Pro schools',
    sentAt: '2026-03-04 16:40',
    openedPercent: 88,
    message:
      'Join our product webinar this Thursday to learn best practices for reducing route delays and parent escalations.'
  },
  {
    id: 'msg-005',
    subject: 'Scheduled maintenance notice',
    recipients: 'All schools',
    sentAt: '2026-02-26 18:00',
    openedPercent: 91,
    message:
      'SafeRoute services will undergo scheduled maintenance on Saturday from 2 AM to 3 AM IST. Live tracking may be delayed.'
  }
]
