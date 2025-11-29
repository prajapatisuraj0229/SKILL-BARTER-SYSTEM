export const heroStats = [
  { label: 'Core Tables', value: '7', hint: 'Users · Skills · Requests · Offers · Matches · Transactions · Ratings' },
  { label: 'Sample Records', value: '3,400+', hint: 'Realistic barter-ready tuples generated for MySQL' },
  { label: 'Automation', value: '3', hint: 'Triggers & procedures that keep ratings in sync' },
  { label: 'Database Views', value: '4', hint: 'User skills, matches, transactions, rating summaries' },
];

export const sampleRequests = [
  { id: 'REQ-004', user: 'Shivam Chauhan', skill: 'DSA Help', urgency: 'high', status: 'open', postedOn: '2024-04-01' },
  { id: 'REQ-010', user: 'Aarav Singh', skill: 'ReactJS Help', urgency: 'high', status: 'open', postedOn: '2024-01-27' },
  { id: 'REQ-015', user: 'Priya Nair', skill: 'Node.js Code Review', urgency: 'high', status: 'open', postedOn: '2024-03-13' },
  { id: 'REQ-021', user: 'Ishita Sharma', skill: 'Soft Skills Coaching', urgency: 'medium', status: 'open', postedOn: '2024-03-05' },
  { id: 'REQ-023', user: 'Pooja Reddy', skill: 'AWS Setup', urgency: 'high', status: 'open', postedOn: '2024-02-09' },
  { id: 'REQ-028', user: 'Yash Thakur', skill: 'Website UI Design', urgency: 'medium', status: 'open', postedOn: '2024-03-03' },
  { id: 'REQ-033', user: 'Lavanya Menon', skill: 'PPT Design', urgency: 'high', status: 'open', postedOn: '2024-03-10' },
  { id: 'REQ-040', user: 'Devansh Tiwari', skill: 'Android API Integration', urgency: 'high', status: 'open', postedOn: '2024-03-15' },
  { id: 'REQ-045', user: 'Ria Dutta', skill: 'UI Animation', urgency: 'medium', status: 'open', postedOn: '2024-04-09' },
  { id: 'REQ-050', user: 'Ishan Malhotra', skill: 'Data Modeling', urgency: 'medium', status: 'open', postedOn: '2024-04-15' },
];

export const sampleMatches = [
  { id: 'MATCH-003', requester: 'Charvi Kapparwan', offerer: 'Charvi Kapparwan', skill: 'SQL Optimization', score: 92, status: 'accepted', matchedOn: '2024-04-10' },
  { id: 'MATCH-004', requester: 'Shivam Chauhan', offerer: 'Shivam Chauhan', skill: 'DSA Help', score: 88, status: 'rejected', matchedOn: '2024-04-11' },
  { id: 'MATCH-005', requester: 'Suraj Prajapati', offerer: 'Suraj Prajapati', skill: 'Video Editing', score: 74, status: 'accepted', matchedOn: '2024-04-12' },
  { id: 'MATCH-008', requester: 'Archi Snehi', offerer: 'Archi Snehi', skill: 'Presentation Design', score: 65, status: 'rejected', matchedOn: '2024-04-15' },
  { id: 'MATCH-012', requester: 'Kunal Sethi', offerer: 'Kunal Sethi', skill: 'Machine Learning Guidance', score: 91, status: 'accepted', matchedOn: '2024-04-16' },
  { id: 'MATCH-018', requester: 'Vikram Rao', offerer: 'Vikram Rao', skill: 'Java Debugging', score: 79, status: 'pending', matchedOn: '2024-04-18' },
  { id: 'MATCH-022', requester: 'Manav Khanna', offerer: 'Manav Khanna', skill: 'Resume Review', score: 91, status: 'accepted', matchedOn: '2024-04-19' },
  { id: 'MATCH-028', requester: 'Yash Thakur', offerer: 'Yash Thakur', skill: 'Website UI Design', score: 88, status: 'rejected', matchedOn: '2024-04-20' },
];

export const sampleTransactions = [
  { id: 'TXN-001', parties: 'Shivam Kansal ↔ Dikshita Sarma', detail: 'Design barter completed', status: 'completed', date: '2024-04-15', credits: 140 },
  { id: 'TXN-005', parties: 'Suraj Prajapati ↔ Shivanya Agrawal', detail: 'Video editing for branding kit', status: 'completed', date: '2024-04-25', credits: 120 },
  { id: 'TXN-010', parties: 'Kunal Sethi ↔ Priya Nair', detail: 'ML guidance for backend audit', status: 'completed', date: '2024-04-30', credits: 180 },
  { id: 'TXN-015', parties: 'Priya Nair ↔ Rahul Mehta', detail: 'API review for Linux deep dive', status: 'completed', date: '2024-05-07', credits: 160 },
  { id: 'TXN-030', parties: 'Deepak Pandey ↔ Aishwarya Jha', detail: 'Instagram content vs SQL tutoring', status: 'in-progress', date: '2024-05-22', credits: 110 },
  { id: 'TXN-050', parties: 'Ishan Malhotra ↔ Shivam Kansal', detail: 'Data modeling for UI refresh', status: 'completed', date: '2024-06-11', credits: 175 },
];

export const sampleRatings = [
  { id: 'RAT-002', user: 'Dikshita Sarma', feedback: 'Rated Charvi 4★ for design support', score: 4, date: '2024-04-18' },
  { id: 'RAT-010', user: 'Aarav Singh', feedback: 'Rated Ananya 4★ for ReactJS help', score: 4, date: '2024-05-02' },
  { id: 'RAT-015', user: 'Priya Nair', feedback: 'Rated Rahul 5★ for DevOps sprint', score: 5, date: '2024-05-09' },
  { id: 'RAT-020', user: 'Rohan Verma', feedback: 'Rated Ishita 5★ for great trade', score: 5, date: '2024-05-12' },
  { id: 'RAT-035', user: 'Tanvi Mishra', feedback: 'Rated Abhinav 5★ for excellent work', score: 5, date: '2024-05-27' },
];

export const adminActivity = [
  { type: 'Request', ref: '#REQ-004', user: 'Shivam Chauhan', detail: 'Requested DSA Help (High urgency)', date: '2024-04-01' },
  { type: 'Match', ref: '#MATCH-003', user: 'Charvi Kapparwan', detail: 'Matched with SQL Optimization offer', date: '2024-04-10' },
  { type: 'Transaction', ref: '#TXN-001', user: 'Shivam Kansal', detail: 'Completed barter with Dikshita Sarma', date: '2024-04-15' },
  { type: 'Rating', ref: '#RAT-002', user: 'Dikshita Sarma', detail: 'Rated Charvi 4★ for design support', date: '2024-04-18' },
  { type: 'Request', ref: '#REQ-015', user: 'Priya Nair', detail: 'Node.js Code Review (High urgency)', date: '2024-03-13' },
  { type: 'Match', ref: '#MATCH-025', user: 'Nikita Bansal', detail: 'Matched for Music Mixing Help', date: '2024-04-19' },
  { type: 'Transaction', ref: '#TXN-030', user: 'Deepak Pandey', detail: 'Ongoing barter with Aishwarya Jha', date: '2024-05-22' },
  { type: 'Rating', ref: '#RAT-035', user: 'Tanvi Mishra', detail: 'Rated Abhinav 5★ for excellent work', date: '2024-05-27' },
];

