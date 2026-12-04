import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { SEMESTERS, newId, parseGradeEntry, semesterLabel, type GradeArea, type GradeKind, type Performance, type SchoolSubject, type Semester } from "../lib/gradebook";

const localToday = () => { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`; };
type Props = { subjects: SchoolSubject[]; initial?: Performance; initialSubjectId?: string; initialSemester?: Semester; kinds: string[]; onAddKind: (kind: string) => string | null; onClose: () => void; onSave: (performance: Performance, next?: boolean) => void; onDelete: (id: string) => void };

export function GradeEntryModal({ subjects, initial, initialSubjectId, initialSemester, kinds, onAddKind, onClose, onSave, onDelete }: Props) {
  const [subjectId, setSubjectId] = useState(initial?.subjectId ?? initialSubjectId ?? subjects[0]?.id ?? "");
  const [semester, setSemester] = useState<Semester>(initial?.semester ?? initialSemester ?? 1);
  const [points, setPoints] = useState(initial?.displayGrade ?? String(initial?.points ?? ""));
  const [kind, setKind] = useState<GradeKind>(initial?.kind ?? "Klausur");
  const [area, setArea] = useState<GradeArea>(initial?.area ?? (initial?.kind === "Klausur" || initial?.kind === "Test / Klassenarbeit" || !initial ? "written" : "oral"));
  const [date, setDate] = useState(initial?.date ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [weight, setWeight] = useState(initial?.weight ?? 1);
  const [newKind, setNewKind] = useState("");
  const [kindError, setKindError] = useState("");
  const selected = subjects.find((item) => item.id === subjectId);
  const parsedGrade = parseGradeEntry(points);
  const save = (next: boolean) => {
    if (!selected || !parsedGrade) return;
    onSave({ id: initial?.id ?? newId(), subjectId, semester, ...parsedGrade, kind, area, date, title: title.trim(), weight }, next);
    if (next && !initial) { setPoints(""); setTitle(""); setDate(""); setWeight(1); }
  };
  const changeKind = (value: string) => {
    setKind(value);
    if (value === "Klausur" || value === "Test / Klassenarbeit") setArea("written");
    else if (value === "Mündliche Note") setArea("oral");
  };

  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><div role="dialog" aria-modal="true" aria-labelledby="performance-modal-title"><form className="add-modal extended-modal" onSubmit={(event) => { event.preventDefault(); save(false); }}>
    <div className="modal-heading"><div><h2 id="performance-modal-title">{initial ? "Leistung bearbeiten" : "Neue Leistung"}</h2></div><button type="button" className="icon-button" onClick={onClose} aria-label="Schließen"><X size={17} /></button></div>
    <div className="form-grid">
      <label className="form-label">Fach<select value={subjectId} onChange={(event) => setSubjectId(event.target.value)} required>{subjects.map((item) => <option key={item.id} value={item.id}>{item.name} · {item.courseType === "Leistungsfach" ? "LK" : "GK"}</option>)}</select></label>
      <label className="form-label">Halbjahr<select value={semester} onChange={(event) => setSemester(Number(event.target.value) as Semester)}>{SEMESTERS.map((item) => <option key={item} value={item}>{semesterLabel(item)}</option>)}</select></label>
      <label className="form-label">Punkte oder Note<input type="text" inputMode="decimal" value={points} onChange={(event) => setPoints(event.target.value)} aria-describedby="grade-points-help" required />{parsedGrade?.displayGrade && <small className="form-help">Wird für den Schnitt als {parsedGrade.points.toLocaleString("de-DE", { maximumFractionDigits: 2 })} Punkte gewertet.</small>}<small id="grade-points-help" className="form-help">0–15 Punkte, z. B. 12,5; oder Schulnote, z. B. 2− oder 4–5.</small></label>
      <label className="form-label">Leistungsart<select value={kind} onChange={(event) => changeKind(event.target.value)}>{kinds.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="form-label">Bereich<select value={area} onChange={(event) => setArea(event.target.value as GradeArea)}><option value="written">Schriftlich</option><option value="oral">Mündlich</option><option value="practical">Praktisch</option></select></label>
      <label className="form-label">Datum<input type="date" value={date} onFocus={() => { if (!date) setDate(localToday()); }} onChange={(event) => setDate(event.target.value)} />{!date && <small className="form-help">Antippen, um heute einzutragen.</small>}</label>
      <label className="form-label">Gewichtungsfaktor<input type="number" min="0" max="20" step="0.25" value={weight} onChange={(event) => setWeight(Number(event.target.value))} /></label>
      <label className="form-label full-field">Bezeichnung<input value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} /></label>
      <div className="form-label full-field"><span>Eigene Notenart</span><div className="inline-add"><input value={newKind} maxLength={40} aria-label="Neue Notenart" onChange={(event) => { setNewKind(event.target.value); setKindError(""); }} placeholder="z. B. Präsentation" /><button type="button" className="button button-quiet" onClick={() => { const value = newKind.trim(); const error = onAddKind(value); if (error) { setKindError(error); return; } changeKind(value); setNewKind(""); setKindError(""); }}><Plus size={14} /> Hinzufügen</button></div>{kindError && <small role="alert">{kindError}</small>}</div>
    </div>
    <div className="modal-actions">{initial && <button type="button" className="button delete-button" onClick={() => onDelete(initial.id)}>Löschen</button>}<button type="button" className="button button-quiet" onClick={onClose}>Abbrechen</button>{!initial && <button type="button" className="button button-quiet" disabled={!selected || !parsedGrade} onClick={() => save(true)}>Speichern + nächste Note</button>}<button className="button button-primary" disabled={!selected || !parsedGrade}><Check size={15} /> Speichern</button></div>
  </form></div></div>;
}
