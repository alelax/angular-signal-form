// server/api.mjs
import express from 'express';
import cors from 'cors';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ---- Business rules configuration ---------------------------------
const forbiddenCities = ['Lausanne', 'Lugano', 'Geneva'];
const forbiddenEventNames = ['Secret Event', 'Forbidden Conference', 'Test Event'];

// In-memory "DB" nur für Demo
let events = [
  {
    id: 1,
    name: 'Angular Summit 2026',
    date: {
      start: '2026-03-12T09:00:00.000Z',
      end: '2026-03-14T17:00:00.000Z',
    },
    online: false,
    location: 'Zurich',
    url: 'https://angular-summit.example.com',
    description: 'A three-day event focused on Angular, Signals, and modern web development best practices.',
    schedule: [
      { startTime: '09:00', endTime: '10:00', title: 'Keynote', description: 'Opening keynote about the future of Angular.' },
      { startTime: '10:30', endTime: '12:00', title: 'Signals Deep Dive', description: 'In-depth session on Angular signals.' }
    ]
  },
  {
    id: 2,
    name: 'Web Performance Day',
    date: {
      start: '2026-05-05T08:30:00.000Z',
      end: '2026-05-05T18:00:00.000Z',
    },
    online: true,
    location: 'Online',
    url: 'https://perfday.example.com',
    description: 'One-day virtual event packed with web performance talks and case studies.',
    schedule: [
      { startTime: '09:00', endTime: '10:15', title: 'Fast by Default', description: 'Techniques to build fast experiences.' },
      { startTime: '10:30', endTime: '11:30', title: 'Accessibility and Performance', description: 'How a11y and perf go hand in hand.' }
    ]
  }
];
let nextId = events.length + 1;

// Business-Validation
function validateEventBusinessRules(req, res, next) {
  const { name, location } = req.body || {};
  const errors = [];

  if (!name || typeof name !== 'string' || !name.trim()) {
    errors.push({
      field: 'eventName',
      code: 'EVENT_NAME_REQUIRED',
      message: 'Event name is required.',
    });
  }

  if (name && forbiddenEventNames.includes(name.trim())) {
    errors.push({
      field: 'eventName',
      code: 'EVENT_NAME_NOT_ALLOWED',
      message: `The event name "${name}" is not allowed.`,
    });
  }

  if (location && forbiddenCities.includes(location.trim())) {
    errors.push({
      field: 'location',
      code: 'LOCATION_NOT_ALLOWED',
      message: `Events in "${location}" are not allowed.`,
    });
  }

  if (errors.length > 0) {
    return res.status(422).json({
      errorType: 'BusinessValidationError',

      message: 'Event could not be saved due to business rule violations.',
      errors,
    });
  }

  next();
}

app.get('/events/validate-name', (req, res) => {
  const name = req.query.name?.trim();

  if (!name) {
    return res.status(200).json({
      valid: false,
      code: 'EVENT_NAME_REQUIRED',
      message: 'Event name is required.'
    });
  }

  if (forbiddenEventNames.includes(name)) {
    return res.status(200).json({
      valid: false,
      code: 'EVENT_NAME_ALREADY_EXISTS',
      message: `The event name "${name}" already exists. Please choose another name.`,
    });
  }

  const sampleNotSupportedNames = ['Annual Party', 'VIP Gala'];
  if (sampleNotSupportedNames.includes(name)) {
    return res.status(200).json({
      valid: false,
      code: 'EVENT_NAME_SAMPLE_DISALLOWED',
      message: `The event name "${name}" is currently not supported.`,
    });
  }

  return res.status(200).json({
    valid: true,
    message: `The event name "${name}" is allowed.`,
  });
});

// GET /events – alle Events holen (optional für deine Liste)
app.get('/events', (req, res) => {
  res.json(events);
});

// GET /events/:id – einzelnes Event holen
app.get('/events/:id', (req, res) => {
  const id = Number(req.params.id);
  const event = events.find(e => e.id === id);
  if (!event) {
    return res.status(404).json({ message: 'Event not found' });
  }
  return res.json(event);
});

// POST /events – Event erstellen mit Business-Validation
app.post('/events', validateEventBusinessRules, (req, res) => {
  const event = { id: nextId++, ...req.body };
  events.push(event);
  return res.status(201).json(event);
});

// PUT /events/:id – Update (inkl. Validation)
app.put('/events/:id', validateEventBusinessRules, (req, res) => {
  const id = Number(req.params.id);
  const index = events.findIndex(e => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Event not found' });
  }

  const updated = { ...events[index], ...req.body };
  events[index] = updated;
  return res.json(updated);
});

// DELETE /events/:id – löschen
app.delete('/events/:id', (req, res) => {
  const id = Number(req.params.id);
  events = events.filter(e => e.id !== id);
  return res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mock backend running on http://localhost:${PORT}`);
});
