import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/projects';
import {
  buildMailtoHref,
  filterProjects,
  getProjectFilterCounts,
  validateContactInput,
} from './portfolio-logic';

test('filterProjects returns all projects when filter is All', () => {
  const all = filterProjects(PROJECTS, 'All');
  assert.equal(all.length, 5);
});

test('filterProjects filters by AI & ML, Frontend, and Full Stack accurately', () => {
  const ai = filterProjects(PROJECTS, 'AI & ML');
  const frontend = filterProjects(PROJECTS, 'Frontend');
  const fullStack = filterProjects(PROJECTS, 'Full Stack');

  assert.equal(ai.length, 2);
  assert.ok(ai.every((p) => p.category === 'AI & ML'));
  assert.equal(frontend.length, 1);
  assert.equal(frontend[0]?.title, 'TaskFlow Pro – Smart Task Manager');
  assert.equal(fullStack.length, 2);
});

test('getProjectFilterCounts matches total project distribution', () => {
  const counts = getProjectFilterCounts(PROJECTS);
  assert.deepEqual(counts, {
    All: 5,
    'AI & ML': 2,
    Frontend: 1,
    'Full Stack': 2,
  });
});

test('validateContactInput rejects empty or malformed fields', () => {
  const result = validateContactInput({
    name: ' ',
    email: 'invalid-email',
    subject: 'Hi',
    message: 'short',
  });

  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.subject);
  assert.ok(result.errors.message);
});

test('validateContactInput trims valid input and passes', () => {
  const result = validateContactInput({
    name: '  Ananya Rao  ',
    email: ' ananya@example.com ',
    subject: ' Internship Opportunity ',
    message: 'Hello Sanchit, would love to connect regarding a frontend role.',
  });

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Ananya Rao');
  assert.equal(result.sanitized.email, 'ananya@example.com');
  assert.equal(result.sanitized.subject, 'Internship Opportunity');
});

test('buildMailtoHref formats encoded mailto link', () => {
  const href = buildMailtoHref('sanchitkalyane4@gmail.com', {
    name: 'Alex',
    email: 'alex@example.com',
    subject: 'Hello & Inquiry',
    message: 'Testing message body.',
  });

  assert.ok(href.startsWith('mailto:sanchitkalyane4@gmail.com?subject=Hello%20%26%20Inquiry&body='));
  assert.ok(href.includes('Alex'));
});
