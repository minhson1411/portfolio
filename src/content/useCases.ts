// Services on offer, shown as example scenarios. These are NOT past projects:
// the people and details are made up, and the section says so. Only `trust`
// makes factual claims, and each one must match a bullet in experience.ts.

/** `person`, `agent` and `human` speak in the conversation; `work` is a step an agent takes. */
export type Beat =
  | { kind: 'person' | 'agent' | 'human'; name: string; text: string }
  | { kind: 'work'; name: string; text: string }

export type UseCase = {
  id: string
  /** 24-hour clock, used to place the case on the day strip. */
  time: string
  name: string
  title: string
  body: string
  /** Heading of the conversation panel. */
  view: string
  beats: Beat[]
  connects: string[]
  handover: string
}

export const useCases: UseCase[] = [
  {
    id: 'support',
    time: '02:14',
    name: '24/7 support',
    title: 'Answer customers while your team sleeps',
    body: 'Agents solve everyday questions at any hour, in the customer’s own language, using your policies and live order data.',
    view: 'What the customer sees',
    beats: [
      { kind: 'person', name: 'Customer', text: 'My order still hasn’t arrived and I need it by Friday. Is anyone there?' },
      { kind: 'work', name: 'Master agent', text: 'Spots a delivery problem with a deadline' },
      { kind: 'work', name: 'Order agent', text: 'Finds the order and sees the parcel held at a depot' },
      { kind: 'work', name: 'Policy agent', text: 'Confirms a free express replacement is allowed' },
      { kind: 'agent', name: 'AI assistant', text: 'I’m the store’s AI assistant, and I’m here all night. Your parcel is stuck at a depot. I can send a free replacement that arrives Thursday. Shall I?' },
      { kind: 'person', name: 'Customer', text: 'Yes please!' },
      { kind: 'work', name: 'Action agent', text: 'Books the replacement and updates the order' },
      { kind: 'agent', name: 'AI assistant', text: 'All booked. Your new tracking link is in your inbox.' },
    ],
    connects: ['Website chat', 'WhatsApp', 'Email', 'Order system'],
    handover: 'Refunds above your limit, or whenever someone asks for a person.',
  },
  {
    id: 'appointments',
    time: '08:30',
    name: 'Appointments',
    title: 'Keep the calendar full without phone calls',
    body: 'Agents confirm bookings, move them when plans change, and offer the freed slot to the next person waiting.',
    view: 'What the customer sees',
    beats: [
      { kind: 'work', name: 'Master agent', text: 'Starts the reminders for tomorrow’s bookings' },
      { kind: 'agent', name: 'AI assistant', text: 'Good morning Mai, this is the clinic’s AI assistant. You’re booked for tomorrow at 10:00. Does that still work?' },
      { kind: 'person', name: 'Mai', text: 'Sorry, can we do Thursday afternoon?' },
      { kind: 'work', name: 'Calendar agent', text: 'Finds two free slots on Thursday' },
      { kind: 'agent', name: 'AI assistant', text: 'Of course. I have 14:00 or 15:30 on Thursday.' },
      { kind: 'person', name: 'Mai', text: '15:30 is perfect.' },
      { kind: 'work', name: 'Calendar agent', text: 'Moves the booking and sends an invite' },
      { kind: 'work', name: 'Waitlist agent', text: 'Offers the free 10:00 slot to the next person' },
    ],
    connects: ['SMS', 'Phone', 'Google Calendar', 'Booking system'],
    handover: 'Urgent or sensitive requests, and anything outside your booking rules.',
  },
  {
    id: 'leads',
    time: '10:05',
    name: 'Lead follow-up',
    title: 'Reach new leads while they still care',
    body: 'Every enquiry gets a personal reply within moments. Agents ask the right questions and book the call for your sales team.',
    view: 'What the lead sees',
    beats: [
      { kind: 'person', name: 'Daniel', text: 'Hi, do you offer this for teams? We’re about 40 people.' },
      { kind: 'work', name: 'Master agent', text: 'Recognises a sales enquiry from the website form' },
      { kind: 'work', name: 'Research agent', text: 'Checks the CRM and finds no earlier contact' },
      { kind: 'agent', name: 'AI assistant', text: 'Hi Daniel, I’m the sales team’s AI assistant. Yes, we have a team plan that suits 40 people. When would you like to start?' },
      { kind: 'person', name: 'Daniel', text: 'Next month, if the setup is simple.' },
      { kind: 'work', name: 'Scoring agent', text: 'Marks the lead as ready to talk' },
      { kind: 'agent', name: 'AI assistant', text: 'It is. Anna from our team can walk you through it tomorrow at 11:00. Shall I book that?' },
      { kind: 'work', name: 'CRM agent', text: 'Saves the notes and briefs Anna before the call' },
    ],
    connects: ['Web forms', 'Email', 'LinkedIn', 'CRM'],
    handover: 'Pricing talks and contracts. Agents only write to people who got in touch or agreed to hear from you.',
  },
  {
    id: 'back-office',
    time: '13:20',
    name: 'Back office',
    title: 'Take the typing out of paperwork',
    body: 'Agents read invoices, orders and forms, check them against your records, and leave only the exceptions for your team.',
    view: 'What your team sees',
    beats: [
      { kind: 'person', name: 'Supplier', text: 'Please find our invoice for March attached.' },
      { kind: 'work', name: 'Document agent', text: 'Reads the PDF: supplier, dates, lines and total' },
      { kind: 'work', name: 'Matching agent', text: 'Compares it with the purchase order' },
      { kind: 'work', name: 'Check agent', text: 'Finds 12 units billed but only 10 delivered' },
      { kind: 'agent', name: 'AI assistant', text: 'This invoice bills 12 units, but the delivery note shows 10. I’ve drafted a reply asking for a corrected copy. Send it?' },
      { kind: 'human', name: 'Finance team', text: 'Good catch. Send it.' },
      { kind: 'work', name: 'Action agent', text: 'Sends the reply and puts the payment on hold' },
    ],
    connects: ['Email', 'PDF and scans', 'Excel', 'Accounting system'],
    handover: 'Every payment. Agents prepare the work, and a person approves the money.',
  },
  {
    id: 'care',
    time: '16:45',
    name: 'Customer care',
    title: 'Notice unhappy customers before they leave',
    body: 'Agents watch for warning signs, check in at the right moment, and bring in your team with the full story.',
    view: 'What the customer sees',
    beats: [
      { kind: 'work', name: 'Signal agent', text: 'Notices a regular customer has stopped logging in' },
      { kind: 'work', name: 'Master agent', text: 'Chooses a friendly check-in over a sales email' },
      { kind: 'agent', name: 'AI assistant', text: 'Hi Lena, I’m the AI assistant on your support team. We haven’t seen you for a while. Is anything getting in the way?' },
      { kind: 'person', name: 'Lena', text: 'Honestly, the last update broke our reports. We’re thinking of leaving.' },
      { kind: 'work', name: 'Care agent', text: 'Detects frustration and a risk of losing the account' },
      { kind: 'work', name: 'Handover agent', text: 'Sends Sam the history and a summary' },
      { kind: 'human', name: 'Sam, account manager', text: 'Hi Lena, Sam here. I’ve read everything, so no need to repeat it. Can I call you in ten minutes to fix those reports?' },
    ],
    connects: ['CRM', 'Product usage', 'Email', 'Slack'],
    handover: 'Complaints and cancellations go straight to someone on your team.',
  },
  {
    id: 'helpdesk',
    time: '21:30',
    name: 'Staff helpdesk',
    title: 'Give every employee an instant answer',
    body: 'Staff ask about IT, HR or company policy and get an answer from your own documents, with the source attached.',
    view: 'What your employee sees',
    beats: [
      { kind: 'person', name: 'Employee', text: 'I’m travelling tomorrow and my VPN stopped working. Also, what’s the hotel limit?' },
      { kind: 'work', name: 'Master agent', text: 'Splits the message into an IT task and a policy question' },
      { kind: 'work', name: 'IT agent', text: 'Finds an expired certificate and renews it' },
      { kind: 'work', name: 'Knowledge agent', text: 'Looks up the travel policy' },
      { kind: 'agent', name: 'AI assistant', text: 'Your VPN certificate had expired. I’ve renewed it, so please reconnect. The hotel limit is $150 a night (Travel policy, page 4).' },
      { kind: 'person', name: 'Employee', text: 'Both sorted. Thank you!' },
      { kind: 'work', name: 'Ticket agent', text: 'Logs the fix and closes the ticket' },
    ],
    connects: ['Microsoft Teams', 'Slack', 'SharePoint', 'Ticket system'],
    handover: 'Access to sensitive systems, and personal HR matters.',
  },
]

export const trust = [
  {
    claim: 'It answers from content you approve',
    proof: 'The assistant built at Epic Medical answers only from verified, clinician-approved content.',
  },
  {
    claim: 'It is tested before customers meet it',
    proof: 'Its evaluation framework held accuracy at 99% across multi-turn production scenarios.',
  },
  {
    claim: 'It stays affordable as you grow',
    proof: 'Fast paths cut AI decision cost by about 95% by calling the LLM only when it is needed.',
  },
  {
    claim: 'It is built for real traffic',
    proof: 'The enterprise RAG platform built at Techvify served 2,000+ users in production.',
  },
]

export const process = [
  { title: 'Show me the task', body: 'Tell me what eats your team’s time. We pick one workflow worth automating first.' },
  { title: 'Try it on real examples', body: 'I build a working version and test it on questions your customers really ask.' },
  { title: 'Launch with a safety net', body: 'It goes live with your team in control, clear handover rules, and results you can check.' },
]
