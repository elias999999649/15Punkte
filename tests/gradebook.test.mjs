import assert from "node:assert/strict";
import test from "node:test";
import { createDocument, defaultPreferences, EMPTY_SEMESTER_SETTINGS, emptyGradebook, parseGradeEntry, STATES, validateGradebookDocument } from "../src/lib/gradebook.ts";
import { STATE_RULE_SOURCES } from "../src/lib/states/index.ts";

test("Punkte, Dezimalwerte und Schulnoten werden gelesen", () => {
  assert.deepEqual(parseGradeEntry("12,5"), { points: 12.5 });
  assert.deepEqual(parseGradeEntry("2-"), { points: 10, displayGrade: "2−" });
  assert.deepEqual(parseGradeEntry("4–5"), { points: 3.5, displayGrade: "4−5" });
});

test("ungültige Noteneingaben werden abgewiesen", () => {
  for (const value of ["", "-1", "16", "2--", "4-4", "0-"]) {
    assert.equal(parseGradeEntry(value), null, value);
  }
});

test("alte Backups ohne eigene Notenarten bleiben gültig", () => {
  const data = emptyGradebook();
  data.subjects.push({ id: "mathe", name: "Mathematik", code: "", state: "Baden-Württemberg", courseType: "Basisfach", weight: 1, settings: EMPTY_SEMESTER_SETTINGS(), color: "violet" });
  data.performances.push({ id: "klausur", subjectId: "mathe", semester: 1, points: 12, kind: "Klausur", area: "written", date: "", title: "", weight: 1 });
  const document = createDocument(data, [], defaultPreferences());
  delete document.preferences.customGradeKinds;
  const validation = validateGradebookDocument(document);
  assert.equal(validation.ok, true);
  if (validation.ok) assert.deepEqual(validation.document.preferences.customGradeKinds, []);
});

test("Abiturjahr und Bundesland sind wählbar; alte Backups bleiben kompatibel", () => {
  const document = createDocument(emptyGradebook(), [], defaultPreferences());
  document.preferences.state = "Nordrhein-Westfalen";
  document.preferences.abiturYear = 2029;
  assert.equal(validateGradebookDocument(document).ok, true);

  delete document.preferences.abiturYear;
  const legacy = validateGradebookDocument(document);
  assert.equal(legacy.ok, true);
  if (legacy.ok) assert.equal(legacy.document.preferences.abiturYear, 2028);

  document.preferences.abiturYear = 2040;
  assert.equal(validateGradebookDocument(document).ok, false);
  document.preferences.abiturYear = 2028;
  document.preferences.state = "Unbekannt";
  assert.equal(validateGradebookDocument(document).ok, false);
});

test("Fächersortierung bleibt in Account-/Backup-Einstellungen gespeichert", () => {
  const document = createDocument(emptyGradebook(), [], defaultPreferences());
  document.preferences.subjectSort = "average-asc";
  const saved = validateGradebookDocument(document);
  assert.equal(saved.ok, true);
  if (saved.ok) assert.equal(saved.document.preferences.subjectSort, "average-asc");

  delete document.preferences.subjectSort;
  const legacy = validateGradebookDocument(document);
  assert.equal(legacy.ok, true);
  if (legacy.ok) assert.equal(legacy.document.preferences.subjectSort, "course");
});

test("für alle 16 Bundesländer ist eine offizielle Quellseite hinterlegt", () => {
  assert.equal(STATE_RULE_SOURCES.length, 16);
  assert.deepEqual(STATE_RULE_SOURCES.map((source) => source.state).sort(), [...STATES].sort());
  assert.equal(new Set(STATE_RULE_SOURCES.map((source) => source.state)).size, 16);
  assert.ok(STATE_RULE_SOURCES.every((source) => source.url.startsWith("https://")));
});

test("gespeicherte Schulnoten bleiben im Backup nachvollziehbar", () => {
  const data = emptyGradebook();
  data.subjects.push({ id: "mathe", name: "Mathematik", code: "", state: "Baden-Württemberg", courseType: "Basisfach", weight: 1, settings: EMPTY_SEMESTER_SETTINGS(), color: "violet" });
  const grade = parseGradeEntry("2-");
  data.performances.push({ id: "muedlich", subjectId: "mathe", semester: 1, kind: "Mündliche Note", area: "oral", date: "", title: "", weight: 1, ...grade });
  const validation = validateGradebookDocument(createDocument(data, [], defaultPreferences()));
  assert.equal(validation.ok, true);
  if (validation.ok) assert.equal(validation.document.data.performances[0].displayGrade, "2−");
});
