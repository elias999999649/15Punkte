export type StateRuleSource = { state: string; label: string; url: string };

/** Official starting points for state-specific upper-secondary and Abitur rules. */
export const STATE_RULE_SOURCES: StateRuleSource[] = [
  { state: "Baden-Württemberg", label: "Kultusministerium Baden-Württemberg · Abitur und Oberstufe", url: "https://km.baden-wuerttemberg.de/de/schule/gymnasium/abitur-und-oberstufe" },
  { state: "Bayern", label: "Bayerisches Staatsministerium für Unterricht und Kultus", url: "https://www.km.bayern.de/termine/pruefungen-und-zeugnisse" },
  { state: "Berlin", label: "Senatsverwaltung Berlin · Abitur", url: "https://www.berlin.de/sen/bildung/schule/pruefungen-und-abschluesse/abitur/" },
  { state: "Brandenburg", label: "Brandenburgisches Vorschriftensystem · GOSTV", url: "https://bravors.brandenburg.de/verordnungen/gostv" },
  { state: "Bremen", label: "Die Senatorin für Kinder und Bildung · Abitur", url: "https://www.bildung.bremen.de/abitur-4458" },
  { state: "Hamburg", label: "Behörde für Schule und Berufsbildung · Das Abitur", url: "https://www.hamburg.de/politik-und-verwaltung/behoerden/bsfb/schulen/das-abitur-590276" },
  { state: "Hessen", label: "Hessisches Kultusministerium · Gymnasiale Oberstufe", url: "https://kultus.hessen.de/schulsystem/schulformen-und-bildungsgaenge/gymnasium/gymnasiale-oberstufe" },
  { state: "Mecklenburg-Vorpommern", label: "Bildungsserver Mecklenburg-Vorpommern · Prüfungen", url: "https://www.bildung-mv.de/schule/abschlusspruefungen" },
  { state: "Niedersachsen", label: "Niedersächsisches Kultusministerium · Abiturprüfung", url: "https://www.mk.niedersachsen.de/startseite/schule/unsere_schulen/allgemein_bildende_schulen/gymnasium/abiturpruefung/abiturpruefung-6441.html" },
  { state: "Nordrhein-Westfalen", label: "Ministerium für Schule und Bildung NRW · Berechnung der Gesamtqualifikation", url: "https://www.schulministerium.nrw/system/files/media/document/file/merkblatt-zur-berechnung-der-gesamtqualifikation.pdf" },
  { state: "Rheinland-Pfalz", label: "Bildungsserver Rheinland-Pfalz · MSS-Informationen", url: "https://bildung.rlp.de/fileadmin/user_upload/gymnasium.bildung.rlp.de/Downloads/MSS_Webseite__Stand_4_Februar_2025_.pdf" },
  { state: "Saarland", label: "Landesrecht Saarland · GOS-VO", url: "https://recht.saarland.de/bssl/document/jlr-NNLSL0000A114NN00000000036" },
  { state: "Sachsen", label: "Schule Sachsen · Gymnasiale Oberstufe", url: "https://www.schule.sachsen.de/gymnasiale-oberstufe-6950.html" },
  { state: "Sachsen-Anhalt", label: "Oberstufenverordnung Sachsen-Anhalt", url: "https://bildung.sachsen-anhalt.de/fileadmin/Bibliothek/Landesjournal/Bildung_und_Wissenschaft/Verordnungen/Oberstufenverordnung.pdf" },
  { state: "Schleswig-Holstein", label: "Schleswig-Holstein · Oberstufe", url: "https://www.schleswig-holstein.de/DE/fachinhalte/S/schulsystem/Oberstufe_2025" },
  { state: "Thüringen", label: "Thüringer Ministerium für Bildung · Oberstufenregelungen", url: "https://bildung.thueringen.de/fileadmin/ministerium/publikationen/gymnasiale_oberstufe.pdf" },
];

export function getStateRuleSource(state: string) {
  return STATE_RULE_SOURCES.find((source) => source.state === state) ?? STATE_RULE_SOURCES[0];
}
