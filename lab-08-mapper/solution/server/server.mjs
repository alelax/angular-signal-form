// server/api.mjs
import express from 'express';
import cors from 'cors';

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ---- Business rules configuration ---------------------------------
const forbiddenCities = ['Lausanne', 'Lugano', 'Geneva'];
// Removed forbiddenConferenceNames – using existing conferences for name checks

// In-memory "DB" nur für Demo
// NOTE: This simulates a legacy backend where:
// - The date structure uses flat startDate/endDate instead of nested date: { start, end }
// - endDate can be null (legacy data where end date was not required)
let conferences = [
  {
    id: 1,
    name: 'Angular Summit 2026',
    startDate: '2026-03-12T09:00:00.000Z',
    endDate: '2026-03-14T17:00:00.000Z',
    online: false,
    location: 'Zurich',
    url: 'https://angular-summit.example.com',
    description: 'A three-day conference focused on Angular, Signals, and modern web development best practices.',
    schedule: [
      { startTime: '09:00', endTime: '10:00', title: 'Keynote', description: 'Opening keynote about the future of Angular.' },
      { startTime: '10:30', endTime: '12:00', title: 'Signals Deep Dive', description: 'In-depth session on Angular signals.' }
    ]
  },
  {
    id: 2,
    name: 'Web Performance Day',
    startDate: '2026-05-05T08:30:00.000Z',
    endDate: null,  // Legacy data: endDate was not required
    online: true,
    location: 'Online',
    url: 'https://perfday.example.com',
    description: 'One-day virtual conference packed with web performance talks and case studies.',
    schedule: [
      { startTime: '09:00', endTime: '10:15', title: 'Fast by Default', description: 'Techniques to build fast experiences.' },
      { startTime: '10:30', endTime: '11:30', title: 'Accessibility and Performance', description: 'How a11y and perf go hand in hand.' }
    ]
  }
];
let nextId = conferences.length + 1;

// Business-Validation
function validateConferenceBusinessRules(req, res, next) {
  const { name, location } = req.body || {};
  const errors = [];

  const isUpdate = req.method === 'PUT' && !!req.params?.id;
  // Name required logic:
  // - For POST (create): name is always required
  // - For PUT (update): name is required only if it is provided in the payload; allows partial updates without changing the name
  const nameProvided = typeof name !== 'undefined';
  const nameInvalid = !name || typeof name !== 'string' || !name.trim();
  if ((!isUpdate && nameInvalid) || (isUpdate && nameProvided && nameInvalid)) {
    errors.push({
      field: 'conferenceName',
      code: 'CONFERENCE_NAME_REQUIRED',
      message: 'Conference name is required.',
    });
  }

  if (name) {
    const currentId = req.params?.id ? Number(req.params.id) : null;
    const nameTaken = conferences.some(c => {
      const sameName = c.name?.trim().toLowerCase() === name.trim().toLowerCase();
      const isSameEntity = currentId != null && c.id === currentId;
      return sameName && !isSameEntity;
    });
    if (nameTaken) {
      errors.push({
        field: 'conferenceName',
        code: 'CONFERENCE_NAME_ALREADY_EXISTS',
        message: `The conference name "${name}" already exists. Please choose another name.`,
      });
    }
  }

  if (location && forbiddenCities.includes(location.trim())) {
    errors.push({
      field: 'location',
      code: 'LOCATION_NOT_ALLOWED',
      message: `Conferences in "${location}" are not allowed.`,
    });
  }

  if (errors.length > 0) {
    return res.status(422).json({
      errorType: 'BusinessValidationError',

      message: 'Conference could not be saved due to business rule violations.',
      errors,
    });
  }

  next();
}

app.get('/conferences/name-availability', (req, res) => {
  const name = req.query.name?.trim();
  const rawId = req.query.id;
  const excludeId = rawId && rawId !== 'undefined' ? Number(rawId) : null;

  if (!name) {
    return res.status(200).json({
      valid: false,
      code: 'CONFERENCE_NAME_REQUIRED',
      message: 'Conference name is required.'
    });
  }

  const nameTaken = conferences.some(c => {
    const sameName = c.name?.trim().toLowerCase() === name.toLowerCase();
    const isSameEntity = excludeId != null && c.id === excludeId;
    return sameName && !isSameEntity;
  });

  if (nameTaken) {
    return res.status(200).json({
      valid: false,
      code: 'CONFERENCE_NAME_ALREADY_EXISTS',
      message: `The conference name "${name}" already exists. Please choose another name.`,
    });
  }

  const sampleNotSupportedNames = ['Annual Party', 'VIP Gala'];
  if (sampleNotSupportedNames.includes(name)) {
    return res.status(200).json({
      valid: false,
      code: 'CONFERENCE_NAME_SAMPLE_DISALLOWED',
      message: `The conference name "${name}" is currently not supported.`,
    });
  }

  return res.status(200).json({
    valid: true,
    message: `The conference name "${name}" is allowed.`,
  });
});

// GET /conferences – alle Conferences holen (optional für deine Liste)
app.get('/conferences', (req, res) => {
  res.json(conferences);
});

// GET /conferences/:id – einzelnes Conference holen
app.get('/conferences/:id', (req, res) => {
  const id = Number(req.params.id);
  const conference = conferences.find(e => e.id === id);
  if (!conference) {
    return res.status(404).json({ message: 'Conference not found' });
  }
  return res.json(conference);
});

// POST /conferences – Conference erstellen mit Business-Validation
app.post('/conferences', validateConferenceBusinessRules, (req, res) => {
  const conference = { id: nextId++, ...req.body };
  conferences.push(conference);
  return res.status(201).json(conference);
});

// PUT /conferences/:id – Update (inkl. Validation)
app.put('/conferences/:id', validateConferenceBusinessRules, (req, res) => {
  const id = Number(req.params.id);
  const index = conferences.findIndex(e => e.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Conference not found' });
  }

  const updated = { ...conferences[index], ...req.body };
  conferences[index] = updated;
  return res.json(updated);
});

// DELETE /conferences/:id – löschen
app.delete('/conferences/:id', (req, res) => {
  const id = Number(req.params.id);
  conferences = conferences.filter(e => e.id !== id);
  return res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mock backend running on http://localhost:${PORT}`);
});
