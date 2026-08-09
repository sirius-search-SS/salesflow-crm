/* ==========================================================================
   SalesFlow CRM — mock dataset
   Swap these arrays for API responses; the UI reads nothing else.
   ========================================================================== */

const TEAM = [
  { id: 'u1', name: 'Sarah Johnson', role: 'Sales Manager',    initials: 'SJ', email: 'sarah@salesflow.io'  },
  { id: 'u2', name: 'David Chen',    role: 'Account Executive', initials: 'DC', email: 'david@salesflow.io'  },
  { id: 'u3', name: 'Maya Patel',    role: 'Account Executive', initials: 'MP', email: 'maya@salesflow.io'   },
  { id: 'u4', name: 'Alex Rivera',   role: 'SDR',               initials: 'AR', email: 'alex@salesflow.io'   }
];

const STAGES = [
  { id: 'New',         color: '#94A3B8' },
  { id: 'Contacted',   color: '#5B8CFF' },
  { id: 'Qualified',   color: '#8B5CF6' },
  { id: 'Proposal',    color: '#F59E0B' },
  { id: 'Negotiation', color: '#38BDF8' },
  { id: 'Won',         color: '#22C55E' },
  { id: 'Lost',        color: '#EF4444' }
];

const LEADS = [
  { id:'L-1041', name:'John Smith',      company:'ABC Company',        email:'john@abcco.com',        phone:'+66 2 123 4567',  source:'Website',  status:'New',       owner:'Sarah Johnson', createdAt:'2026-08-06', value:12000 },
  { id:'L-1040', name:'Emily Brown',     company:'XYZ Ltd.',           email:'emily@xyzltd.com',      phone:'+66 2 234 5678',  source:'Facebook', status:'Contacted', owner:'David Chen',    createdAt:'2026-08-05', value:8500  },
  { id:'L-1039', name:'Marcus Lee',      company:'Northwind Retail',   email:'marcus@northwind.co',   phone:'+65 6123 4455',   source:'LinkedIn', status:'Qualified', owner:'Maya Patel',    createdAt:'2026-08-05', value:18000 },
  { id:'L-1038', name:'Priya Nair',      company:'Helix Analytics',    email:'priya@helix.io',        phone:'+91 22 4001 2233',source:'Referral', status:'Contacted', owner:'Sarah Johnson', createdAt:'2026-08-04', value:9400  },
  { id:'L-1037', name:'Tom Nakamura',    company:'Sakura Logistics',   email:'tom@sakuralog.jp',      phone:'+81 3 5555 0122', source:'Website',  status:'New',       owner:'Alex Rivera',   createdAt:'2026-08-04', value:6200  },
  { id:'L-1036', name:'Hannah Weber',    company:'Bauer Manufacturing',email:'h.weber@bauer.de',      phone:'+49 30 8899 1122',source:'LinkedIn', status:'Qualified', owner:'David Chen',    createdAt:'2026-08-03', value:24000 },
  { id:'L-1035', name:'Chanida Wong',    company:'Siam Fresh Foods',   email:'chanida@siamfresh.th',  phone:'+66 2 345 6789',  source:'Referral', status:'New',       owner:'Maya Patel',    createdAt:'2026-08-03', value:5400  },
  { id:'L-1034', name:'Daniel Okafor',   company:'Lagos Fintech Group',email:'daniel@lfg.ng',         phone:'+234 1 270 0011', source:'Events',   status:'Contacted', owner:'Sarah Johnson', createdAt:'2026-08-02', value:15500 },
  { id:'L-1033', name:'Sofia Marino',    company:'Adriatic Travel',    email:'sofia@adriatic.it',     phone:'+39 06 4455 6677',source:'Website',  status:'Qualified', owner:'Alex Rivera',   createdAt:'2026-08-02', value:11200 },
  { id:'L-1032', name:'Kevin Doyle',     company:'Harbour Legal',      email:'kdoyle@harbourlegal.ie',phone:'+353 1 902 3344', source:'LinkedIn', status:'New',       owner:'David Chen',    createdAt:'2026-08-01', value:7800  },
  { id:'L-1031', name:'Aisha Rahman',    company:'Crescent Health',    email:'aisha@crescent.ae',     phone:'+971 4 355 6677', source:'Facebook', status:'Contacted', owner:'Maya Patel',    createdAt:'2026-08-01', value:21000 },
  { id:'L-1030', name:'Lucas Ferreira',  company:'Verde Energia',      email:'lucas@verde.br',        phone:'+55 11 3344 5566',source:'Website',  status:'Qualified', owner:'Sarah Johnson', createdAt:'2026-07-31', value:16800 },
  { id:'L-1029', name:'Grace Liu',       company:'Meridian Studios',   email:'grace@meridian.hk',     phone:'+852 2988 7766',  source:'Referral', status:'New',       owner:'Alex Rivera',   createdAt:'2026-07-31', value:4300  },
  { id:'L-1028', name:'Oliver Bennett',  company:'Kingsway Property',  email:'oliver@kingsway.co.uk', phone:'+44 20 7946 0011',source:'LinkedIn', status:'Contacted', owner:'David Chen',    createdAt:'2026-07-30', value:13400 },
  { id:'L-1027', name:'Nadia Petrova',   company:'Volt Mobility',      email:'nadia@voltmob.eu',      phone:'+31 20 555 8899', source:'Events',   status:'Qualified', owner:'Maya Patel',    createdAt:'2026-07-30', value:19500 },
  { id:'L-1026', name:'Ryan Cooper',     company:'Summit Insurance',   email:'ryan@summitins.com',    phone:'+1 415 555 0142', source:'Website',  status:'New',       owner:'Sarah Johnson', createdAt:'2026-07-29', value:9900  },
  { id:'L-1025', name:'Mei Tanaka',      company:'Orbit Robotics',     email:'mei@orbitrobotics.jp',  phone:'+81 6 6444 3322', source:'LinkedIn', status:'Contacted', owner:'Alex Rivera',   createdAt:'2026-07-29', value:27500 },
  { id:'L-1024', name:'Pablo Ruiz',      company:'Andes Coffee Co.',   email:'pablo@andescoffee.pe',  phone:'+51 1 611 2233',  source:'Facebook', status:'New',       owner:'David Chen',    createdAt:'2026-07-28', value:3900  },
  { id:'L-1023', name:'Isabelle Roy',    company:'Maple Tech Partners',email:'isabelle@maple.ca',     phone:'+1 514 555 0177', source:'Referral', status:'Qualified', owner:'Maya Patel',    createdAt:'2026-07-28', value:14600 },
  { id:'L-1022', name:'Samuel Adeyemi',  company:'Sunrise Education',  email:'samuel@sunrise.edu.ng', phone:'+234 1 460 7788', source:'Events',   status:'Contacted', owner:'Sarah Johnson', createdAt:'2026-07-27', value:8200  },
  { id:'L-1021', name:'Lena Fischer',    company:'Alpine Outdoors',    email:'lena@alpine.at',        phone:'+43 1 588 2211',  source:'Website',  status:'New',       owner:'Alex Rivera',   createdAt:'2026-07-27', value:6700  },
  { id:'L-1020', name:'Arjun Mehta',     company:'Indus Freight',      email:'arjun@indusfreight.in', phone:'+91 11 4055 6677',source:'LinkedIn', status:'Qualified', owner:'David Chen',    createdAt:'2026-07-26', value:22300 },
  { id:'L-1019', name:'Clara Dubois',    company:'Lumière Media',      email:'clara@lumiere.fr',      phone:'+33 1 4477 8899', source:'Facebook', status:'Contacted', owner:'Maya Patel',    createdAt:'2026-07-26', value:10500 },
  { id:'L-1018', name:'Ethan Walker',    company:'Redwood Ventures',   email:'ethan@redwoodvc.com',   phone:'+1 650 555 0198', source:'Referral', status:'New',       owner:'Sarah Johnson', createdAt:'2026-07-25', value:31000 },
  { id:'L-1017', name:'Yuna Park',       company:'Hanul Cosmetics',    email:'yuna@hanul.kr',         phone:'+82 2 3456 7890', source:'Website',  status:'Qualified', owner:'Alex Rivera',   createdAt:'2026-07-25', value:12800 },
  { id:'L-1016', name:'Miguel Santos',   company:'Costa Hospitality',  email:'miguel@costahotels.pt', phone:'+351 21 355 6644',source:'Events',   status:'Contacted', owner:'David Chen',    createdAt:'2026-07-24', value:17400 }
];

const CUSTOMERS = [
  {
    id:'C-201', company:'ABC Company', industry:'Technology', location:'Bangkok, Thailand',
    email:'customer@abc.com', phone:'+66 2 123 4567', status:'Active', since:'Jan 2025',
    owner:'Sarah Johnson', openDeals:3, lastActivity:'2 hours ago', revenue:18400, growth:12, invoices:24,
    notes:'Interested in annual subscription. Needs custom onboarding for a 20-person sales team. Requested pricing comparison with Enterprise plan.',
    timeline:[
      { title:'Proposal sent',              time:'10:24 AM',  body:'Enterprise proposal sent to Emily Brown',     kind:'info'    },
      { title:'Call completed',             time:'Yesterday', body:'Discussed onboarding timeline and pricing',   kind:'success' },
      { title:'Deal moved to Negotiation',  time:'Aug 4',     body:'Value updated to $12,000',                    kind:'warning' },
      { title:'Invoice #1043 paid',         time:'Aug 1',     body:'$4,200 received via bank transfer',           kind:'success' }
    ]
  },
  {
    id:'C-202', company:'XYZ Ltd.', industry:'Financial Services', location:'Singapore',
    email:'hello@xyzltd.com', phone:'+65 6123 4455', status:'Active', since:'Mar 2024',
    owner:'David Chen', openDeals:2, lastActivity:'Yesterday', revenue:42600, growth:19, invoices:41,
    notes:'Multi-year contract renewed in June. Expansion conversation open for the APAC team.',
    timeline:[
      { title:'Deal won',        time:'Today',   body:'Renewal closed at $8,500',              kind:'success' },
      { title:'Contract signed', time:'Aug 5',   body:'Legal approved the updated MSA',        kind:'success' },
      { title:'Follow-up call',  time:'Aug 2',   body:'Reviewed seat expansion for 12 users',  kind:'info'    }
    ]
  },
  {
    id:'C-203', company:'Northwind Retail', industry:'Retail', location:'Kuala Lumpur, Malaysia',
    email:'ops@northwind.co', phone:'+60 3 2020 8899', status:'Active', since:'Sep 2024',
    owner:'Maya Patel', openDeals:1, lastActivity:'3 days ago', revenue:26900, growth:8, invoices:18,
    notes:'Rolling out to 14 store locations. Needs offline mode on the mobile app.',
    timeline:[
      { title:'Onboarding session', time:'Aug 3', body:'Trained 14 store managers',        kind:'info'    },
      { title:'Support ticket closed', time:'Jul 30', body:'CSV import issue resolved',    kind:'success' }
    ]
  },
  {
    id:'C-204', company:'Helix Analytics', industry:'Data & AI', location:'Mumbai, India',
    email:'team@helix.io', phone:'+91 22 4001 2233', status:'Trial', since:'Jul 2026',
    owner:'Sarah Johnson', openDeals:1, lastActivity:'5 hours ago', revenue:0, growth:0, invoices:0,
    notes:'14-day trial started 28 Jul. Strong product usage — 9 active seats out of 10.',
    timeline:[
      { title:'Trial started', time:'Jul 28', body:'10 seats provisioned',            kind:'info' },
      { title:'Demo delivered', time:'Jul 26', body:'Walkthrough with the data team', kind:'info' }
    ]
  },
  {
    id:'C-205', company:'Bauer Manufacturing', industry:'Manufacturing', location:'Berlin, Germany',
    email:'kontakt@bauer.de', phone:'+49 30 8899 1122', status:'Active', since:'Nov 2023',
    owner:'David Chen', openDeals:2, lastActivity:'1 week ago', revenue:61200, growth:23, invoices:63,
    notes:'Largest account by revenue. Quarterly business review scheduled for September.',
    timeline:[
      { title:'QBR scheduled', time:'Aug 4', body:'Set for 12 Sep with the operations board', kind:'info'    },
      { title:'Invoice #2210 paid', time:'Aug 1', body:'$9,800 received',                     kind:'success' }
    ]
  },
  {
    id:'C-206', company:'Crescent Health', industry:'Healthcare', location:'Dubai, UAE',
    email:'info@crescent.ae', phone:'+971 4 355 6677', status:'At risk', since:'Feb 2025',
    owner:'Maya Patel', openDeals:1, lastActivity:'12 days ago', revenue:15300, growth:-6, invoices:11,
    notes:'Usage down 34% this quarter. Champion left the company in July — needs a new sponsor.',
    timeline:[
      { title:'Usage alert',   time:'Aug 2',  body:'Weekly active seats dropped to 4 of 15', kind:'warning' },
      { title:'Email bounced', time:'Jul 25', body:'Primary contact address no longer valid', kind:'warning' }
    ]
  },
  {
    id:'C-207', company:'Volt Mobility', industry:'Transport', location:'Amsterdam, Netherlands',
    email:'sales@voltmob.eu', phone:'+31 20 555 8899', status:'Active', since:'Jun 2025',
    owner:'Alex Rivera', openDeals:2, lastActivity:'4 hours ago', revenue:33800, growth:15, invoices:14,
    notes:'Evaluating the API add-on for their fleet dashboard.',
    timeline:[
      { title:'API docs shared', time:'Today', body:'Sent integration guide to their CTO', kind:'info' }
    ]
  },
  {
    id:'C-208', company:'Kingsway Property', industry:'Real Estate', location:'London, UK',
    email:'enquiries@kingsway.co.uk', phone:'+44 20 7946 0011', status:'Active', since:'Apr 2025',
    owner:'David Chen', openDeals:1, lastActivity:'2 days ago', revenue:22100, growth:5, invoices:16,
    notes:'Wants white-label reporting for their landlord portal.',
    timeline:[
      { title:'Proposal sent', time:'Aug 4', body:'White-label reporting scope, $13,400', kind:'info' }
    ]
  },
  {
    id:'C-209', company:'Sakura Logistics', industry:'Logistics', location:'Tokyo, Japan',
    email:'contact@sakuralog.jp', phone:'+81 3 5555 0122', status:'Trial', since:'Aug 2026',
    owner:'Alex Rivera', openDeals:1, lastActivity:'Today', revenue:0, growth:0, invoices:0,
    notes:'Trial converted from an inbound website enquiry. Japanese localisation requested.',
    timeline:[
      { title:'Trial started', time:'Aug 4', body:'6 seats provisioned', kind:'info' }
    ]
  },
  {
    id:'C-210', company:'Maple Tech Partners', industry:'Consulting', location:'Montréal, Canada',
    email:'hello@maple.ca', phone:'+1 514 555 0177', status:'Active', since:'Oct 2024',
    owner:'Maya Patel', openDeals:1, lastActivity:'6 days ago', revenue:19700, growth:11, invoices:21,
    notes:'Reseller agreement under review. Two of their clients already in trial.',
    timeline:[
      { title:'Partner call', time:'Jul 31', body:'Discussed reseller margins', kind:'info' }
    ]
  },
  {
    id:'C-211', company:'Siam Fresh Foods', industry:'FMCG', location:'Bangkok, Thailand',
    email:'sales@siamfresh.th', phone:'+66 2 345 6789', status:'Active', since:'May 2025',
    owner:'Sarah Johnson', openDeals:1, lastActivity:'Yesterday', revenue:12400, growth:9, invoices:13,
    notes:'Uses the mobile app in the field. Interested in route-planning integration.',
    timeline:[
      { title:'Feature request logged', time:'Aug 5', body:'Route planning for field reps', kind:'info' }
    ]
  },
  {
    id:'C-212', company:'Orbit Robotics', industry:'Industrial Tech', location:'Osaka, Japan',
    email:'sales@orbitrobotics.jp', phone:'+81 6 6444 3322', status:'Active', since:'Dec 2024',
    owner:'Alex Rivera', openDeals:2, lastActivity:'3 hours ago', revenue:38500, growth:27, invoices:19,
    notes:'Fastest-growing account this quarter. Expansion to their Singapore office in progress.',
    timeline:[
      { title:'Expansion deal opened', time:'Today', body:'$27,500 — Singapore office, 25 seats', kind:'info' }
    ]
  }
];

const DEALS = [
  { id:'D-501', company:'ABC Company',         contact:'John Smith',     value:12000, stage:'Proposal',    probability:60, owner:'Sarah Johnson', closeDate:'2026-08-22', priority:'high',   source:'Website',  activities:8,  notes:'Waiting on procurement sign-off. Decision maker is the VP Sales.' },
  { id:'D-502', company:'XYZ Ltd.',            contact:'Emily Brown',    value:8500,  stage:'Negotiation', probability:80, owner:'David Chen',    closeDate:'2026-08-14', priority:'high',   source:'Facebook', activities:12, notes:'Legal reviewing the MSA. Pricing agreed at 8% discount.' },
  { id:'D-503', company:'Northwind Retail',    contact:'Marcus Lee',     value:18000, stage:'Qualified',   probability:45, owner:'Maya Patel',    closeDate:'2026-09-05', priority:'medium', source:'LinkedIn', activities:5,  notes:'14 store rollout. Needs offline mode before signing.' },
  { id:'D-504', company:'Bauer Manufacturing', contact:'Hannah Weber',   value:24000, stage:'Negotiation', probability:75, owner:'David Chen',    closeDate:'2026-08-18', priority:'high',   source:'LinkedIn', activities:16, notes:'Board approval expected next week.' },
  { id:'D-505', company:'Helix Analytics',     contact:'Priya Nair',     value:9400,  stage:'Contacted',   probability:25, owner:'Sarah Johnson', closeDate:'2026-09-12', priority:'medium', source:'Referral', activities:3,  notes:'Trial ends 11 Aug — schedule a conversion call.' },
  { id:'D-506', company:'Sakura Logistics',    contact:'Tom Nakamura',   value:6200,  stage:'New',         probability:10, owner:'Alex Rivera',   closeDate:'2026-09-20', priority:'low',    source:'Website',  activities:1,  notes:'Inbound enquiry. Japanese localisation is a requirement.' },
  { id:'D-507', company:'Crescent Health',     contact:'Aisha Rahman',   value:21000, stage:'Proposal',    probability:40, owner:'Maya Patel',    closeDate:'2026-08-28', priority:'high',   source:'Facebook', activities:9,  notes:'Champion left the business — need a new sponsor before proposal review.' },
  { id:'D-508', company:'Volt Mobility',       contact:'Nadia Petrova',  value:19500, stage:'Qualified',   probability:50, owner:'Maya Patel',    closeDate:'2026-09-02', priority:'medium', source:'Events',   activities:6,  notes:'API add-on evaluation with their engineering team.' },
  { id:'D-509', company:'Kingsway Property',   contact:'Oliver Bennett', value:13400, stage:'Proposal',    probability:55, owner:'David Chen',    closeDate:'2026-08-25', priority:'medium', source:'LinkedIn', activities:7,  notes:'White-label reporting scope agreed. Awaiting budget confirmation.' },
  { id:'D-510', company:'Orbit Robotics',      contact:'Mei Tanaka',     value:27500, stage:'Negotiation', probability:70, owner:'Alex Rivera',   closeDate:'2026-08-20', priority:'high',   source:'LinkedIn', activities:11, notes:'Singapore expansion, 25 seats. Multi-year discount requested.' },
  { id:'D-511', company:'Maple Tech Partners', contact:'Isabelle Roy',   value:14600, stage:'Qualified',   probability:45, owner:'Maya Patel',    closeDate:'2026-09-08', priority:'medium', source:'Referral', activities:4,  notes:'Reseller agreement in legal review.' },
  { id:'D-512', company:'Indus Freight',       contact:'Arjun Mehta',    value:22300, stage:'Contacted',   probability:20, owner:'David Chen',    closeDate:'2026-09-25', priority:'low',    source:'LinkedIn', activities:2,  notes:'Early discovery. Comparing three vendors.' },
  { id:'D-513', company:'Redwood Ventures',    contact:'Ethan Walker',   value:31000, stage:'New',         probability:10, owner:'Sarah Johnson', closeDate:'2026-10-01', priority:'medium', source:'Referral', activities:1,  notes:'Portfolio-wide rollout opportunity. Warm intro from Maple Tech.' },
  { id:'D-514', company:'Siam Fresh Foods',    contact:'Chanida Wong',   value:5400,  stage:'Contacted',   probability:30, owner:'Sarah Johnson', closeDate:'2026-08-30', priority:'low',    source:'Referral', activities:3,  notes:'Route-planning integration is the deciding factor.' },
  { id:'D-515', company:'Lagos Fintech Group', contact:'Daniel Okafor',  value:15500, stage:'Qualified',   probability:50, owner:'Sarah Johnson', closeDate:'2026-09-15', priority:'medium', source:'Events',   activities:5,  notes:'Compliance review required before proposal.' },
  { id:'D-516', company:'Hanul Cosmetics',     contact:'Yuna Park',      value:12800, stage:'Proposal',    probability:50, owner:'Alex Rivera',   closeDate:'2026-09-01', priority:'medium', source:'Website',  activities:6,  notes:'Korean-language support confirmed on the roadmap.' },
  { id:'D-517', company:'Verde Energia',       contact:'Lucas Ferreira', value:16800, stage:'Won',         probability:100,owner:'Sarah Johnson', closeDate:'2026-08-03', priority:'high',   source:'Website',  activities:14, notes:'Closed — 12-month contract, quarterly billing.' },
  { id:'D-518', company:'Alpine Outdoors',     contact:'Lena Fischer',   value:6700,  stage:'Won',         probability:100,owner:'Alex Rivera',   closeDate:'2026-08-01', priority:'low',    source:'Website',  activities:8,  notes:'Closed — starter plan, 8 seats.' },
  { id:'D-519', company:'Adriatic Travel',     contact:'Sofia Marino',   value:11200, stage:'Won',         probability:100,owner:'Alex Rivera',   closeDate:'2026-07-29', priority:'medium', source:'Website',  activities:10, notes:'Closed — seasonal contract with an option to extend.' },
  { id:'D-520', company:'Harbour Legal',       contact:'Kevin Doyle',    value:7800,  stage:'Lost',        probability:0,  owner:'David Chen',    closeDate:'2026-07-28', priority:'low',    source:'LinkedIn', activities:6,  notes:'Lost to an incumbent vendor on price. Revisit in Q1.' }
];

const TASKS = [
  { id:'T-1', title:'Call John regarding proposal',      priority:'High',   due:'Today 2:00 PM',   related:'ABC Company',         owner:'Sarah Johnson', done:false },
  { id:'T-2', title:'Send updated quotation',            priority:'Medium', due:'Tomorrow',        related:'XYZ Ltd.',            owner:'David Chen',    done:false },
  { id:'T-3', title:'Schedule onboarding meeting',       priority:'Low',    due:'Aug 10',          related:'Northwind Retail',    owner:'Maya Patel',    done:false },
  { id:'T-4', title:'Prepare Bauer board deck',          priority:'High',   due:'Today 5:30 PM',   related:'Bauer Manufacturing', owner:'David Chen',    done:false },
  { id:'T-5', title:'Trial conversion call — Helix',     priority:'High',   due:'Aug 8',           related:'Helix Analytics',     owner:'Sarah Johnson', done:false },
  { id:'T-6', title:'Find new sponsor at Crescent',      priority:'High',   due:'Aug 9',           related:'Crescent Health',     owner:'Maya Patel',    done:false },
  { id:'T-7', title:'Share API integration guide',       priority:'Medium', due:'Aug 11',          related:'Volt Mobility',       owner:'Alex Rivera',   done:false },
  { id:'T-8', title:'Follow up on Kingsway budget',      priority:'Medium', due:'Aug 12',          related:'Kingsway Property',   owner:'David Chen',    done:false },
  { id:'T-9', title:'Draft multi-year discount options', priority:'Medium', due:'Aug 13',          related:'Orbit Robotics',      owner:'Alex Rivera',   done:false },
  { id:'T-10',title:'Log Verde Energia contract',        priority:'Low',    due:'Aug 6',           related:'Verde Energia',       owner:'Sarah Johnson', done:true  },
  { id:'T-11',title:'Update Q3 forecast sheet',          priority:'Medium', due:'Aug 5',           related:'Internal',            owner:'Sarah Johnson', done:true  },
  { id:'T-12',title:'Close out Harbour Legal as lost',   priority:'Low',    due:'Aug 4',           related:'Harbour Legal',       owner:'David Chen',    done:true  }
];

const EVENTS = [
  { id:'E-1',  title:'ABC Company — proposal review', type:'meeting',  date:'2026-08-06', time:'2:00 PM',  owner:'Sarah Johnson' },
  { id:'E-2',  title:'Call: Emily Brown',             type:'call',     date:'2026-08-06', time:'4:30 PM',  owner:'David Chen'    },
  { id:'E-3',  title:'Bauer board deck due',          type:'deadline', date:'2026-08-06', time:'5:30 PM',  owner:'David Chen'    },
  { id:'E-4',  title:'Helix trial check-in',          type:'followup', date:'2026-08-07', time:'11:00 AM', owner:'Sarah Johnson' },
  { id:'E-5',  title:'Northwind onboarding',          type:'meeting',  date:'2026-08-10', time:'10:00 AM', owner:'Maya Patel'    },
  { id:'E-6',  title:'Call: Aisha Rahman',            type:'call',     date:'2026-08-09', time:'3:00 PM',  owner:'Maya Patel'    },
  { id:'E-7',  title:'XYZ Ltd. contract deadline',    type:'deadline', date:'2026-08-14', time:'6:00 PM',  owner:'David Chen'    },
  { id:'E-8',  title:'Volt Mobility API workshop',    type:'meeting',  date:'2026-08-11', time:'1:00 PM',  owner:'Alex Rivera'   },
  { id:'E-9',  title:'Follow-up: Kingsway budget',    type:'followup', date:'2026-08-12', time:'9:30 AM',  owner:'David Chen'    },
  { id:'E-10', title:'Orbit Robotics negotiation',    type:'meeting',  date:'2026-08-13', time:'2:30 PM',  owner:'Alex Rivera'   },
  { id:'E-11', title:'Weekly pipeline review',        type:'meeting',  date:'2026-08-17', time:'9:00 AM',  owner:'Sarah Johnson' },
  { id:'E-12', title:'Call: Arjun Mehta',             type:'call',     date:'2026-08-18', time:'12:00 PM', owner:'David Chen'    },
  { id:'E-13', title:'Bauer close date',              type:'deadline', date:'2026-08-18', time:'5:00 PM',  owner:'David Chen'    },
  { id:'E-14', title:'Follow-up: Siam Fresh',         type:'followup', date:'2026-08-20', time:'10:30 AM', owner:'Sarah Johnson' },
  { id:'E-15', title:'ABC Company close date',        type:'deadline', date:'2026-08-22', time:'5:00 PM',  owner:'Sarah Johnson' },
  { id:'E-16', title:'Maple Tech partner sync',       type:'meeting',  date:'2026-08-21', time:'3:30 PM',  owner:'Maya Patel'    },
  { id:'E-17', title:'Call: Ethan Walker',            type:'call',     date:'2026-08-25', time:'11:00 AM', owner:'Sarah Johnson' },
  { id:'E-18', title:'Crescent Health QBR',           type:'meeting',  date:'2026-08-27', time:'2:00 PM',  owner:'Maya Patel'    },
  { id:'E-19', title:'Follow-up: Hanul Cosmetics',    type:'followup', date:'2026-08-28', time:'9:00 AM',  owner:'Alex Rivera'   },
  { id:'E-20', title:'Month-end forecast lock',       type:'deadline', date:'2026-08-31', time:'6:00 PM',  owner:'Sarah Johnson' },
  { id:'E-21', title:'Team pipeline review',          type:'meeting',  date:'2026-08-03', time:'9:00 AM',  owner:'Sarah Johnson' },
  { id:'E-22', title:'Call: Lucas Ferreira',          type:'call',     date:'2026-08-03', time:'4:00 PM',  owner:'Sarah Johnson' }
];

const NOTIFICATIONS = [
  { id:'N-1', title:'Meeting starts in 30 minutes', body:'ABC Company • 2:00 PM',            time:'1:30 PM',   type:'meeting', read:false },
  { id:'N-2', title:'Deal closed successfully',     body:'XYZ Ltd. • $8,500 won',            time:'11:12 AM',  type:'won',     read:false },
  { id:'N-3', title:'New lead assigned',            body:'John Smith assigned to you',       time:'9:04 AM',   type:'lead',    read:false },
  { id:'N-4', title:'Task overdue',                 body:'Prepare Bauer board deck',         time:'Yesterday', type:'alert',   read:true  },
  { id:'N-5', title:'Usage alert — Crescent Health',body:'Active seats dropped to 4 of 15',  time:'Aug 4',     type:'alert',   read:true  },
  { id:'N-6', title:'Invoice paid',                 body:'Bauer Manufacturing • $9,800',     time:'Aug 1',     type:'won',     read:true  }
];

const CHARTS = {
  revenue: [
    { month:'Jan', revenue:32000,  closed:9  }, { month:'Feb', revenue:41000,  closed:11 },
    { month:'Mar', revenue:38000,  closed:10 }, { month:'Apr', revenue:52000,  closed:14 },
    { month:'May', revenue:61000,  closed:16 }, { month:'Jun', revenue:58000,  closed:15 },
    { month:'Jul', revenue:72000,  closed:18 }, { month:'Aug', revenue:84000,  closed:21 },
    { month:'Sep', revenue:79000,  closed:20 }, { month:'Oct', revenue:91000,  closed:24 },
    { month:'Nov', revenue:98000,  closed:26 }, { month:'Dec', revenue:112000, closed:29 }
  ],
  sources: [
    { source:'Website',  leads:38, color:'#5B8CFF' },
    { source:'LinkedIn', leads:26, color:'#8B5CF6' },
    { source:'Facebook', leads:18, color:'#38BDF8' },
    { source:'Referral', leads:12, color:'#22C55E' },
    { source:'Events',   leads:6,  color:'#F59E0B' }
  ],
  pipeline: [
    { stage:'New',         value:12000 }, { stage:'Qualified',   value:28000 },
    { stage:'Proposal',    value:54000 }, { stage:'Negotiation', value:74000 },
    { stage:'Won',         value:97500 }
  ],
  team: [
    { name:'Sarah', revenue:42000, quota:50000 },
    { name:'David', revenue:31500, quota:40000 },
    { name:'Maya',  revenue:28400, quota:35000 },
    { name:'Alex',  revenue:22100, quota:30000 }
  ]
};
