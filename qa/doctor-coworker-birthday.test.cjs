const assert = require('node:assert/strict');
global.window = globalThis;
require('../hospital-careers');
const cards = require('../relationship-life-cards');
const opts = { save: () => true, free: 0 };
const stages = HospitalCareers.stageFor({ job: '住院医师 / Resident' }).stages;
assert.equal(stages.length, 4);
for (const { job } of stages) {
  const initial = { job, month: 1, energy: 60, happiness: 50, stress: 40, cash: 14,
    people: [{ id: 'p', name: 'Alex', status: '同事', relationshipRole: 'coworker', relation: 0 }],
    town: { movement: { id: 1, month: 1 } } };
  const record = cards.saveCard(initial, 'coworker-order', 'p', 1, opts);
  assert.ok(record.doctorBirthday);
  for (const choice of [0, 1]) {
    const s = JSON.parse(JSON.stringify(initial));
    if (!choice) {
      assert.equal(cards.confirm(s, record.id, 0, opts).reason, 'funds');
      s.cash = 15;
    }
    const before = JSON.stringify(s);
    assert.equal(cards.confirm(s, record.id, choice, { ...opts, save: () => false }).reason, 'save');
    assert.equal(JSON.stringify(s), before);
    assert.ok(cards.confirm(s, record.id, choice, opts).ok);
    assert.equal(cards.confirm(s, record.id, choice, opts).ok, false);
    assert.deepEqual([s.cash, s.people[0].relation, s.happiness, s.energy, s.stress],
      choice ? [14, 0, 50, 60, 40] : [0, 3, 53, 60, 40]);
    s.town.movement = { id: 2, month: 1 };
    assert.equal(cards.saveCard(s, 'coworker-order', 'p', 2, opts), null);
  }
}
console.log('PASS doctor birthday choices, funds, rollback, retry and per-contact limit');
