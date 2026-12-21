// Puts the texts of content/*.json into assets/i18n.js for dist/, after checking them against content-rules.mjs.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { ANSWER_MAX, GROUPS, LANGS, QUESTION_MAX, TOKENS, fieldName } from './content-rules.mjs';

export function readStrings(source) {
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox);
  return JSON.parse(JSON.stringify(sandbox.window.TRJ_STRINGS));
}
export const get = (object, path) => path.split('.').reduce((o, key) => o?.[key], object);
function set(object, path, value) {
  const keys = path.split('.');
  const last = keys.pop();
  get(object, keys.join('.'))[last] = value;
}

// original: the i18n.js strings of one language. Returns the list of problems, in French for the editor.
export function check(content, original) {
  const errors = [];
  const text = (value, max, where) => {
    if (typeof value !== 'string' || !value.trim()) return errors.push(`${where} : texte vide`);
    if (value.length > max) errors.push(`${where} : ${value.length} caractères, ${max} au maximum`);
    if (/[<>]/.test(value)) errors.push(`${where} : les signes < et > ne sont pas autorisés`);
    for (const token of value.match(/\{[^}]*\}?/g) || []) {
      if (!TOKENS.includes(token)) errors.push(`${where} : « ${token} » inconnu (possibles : ${TOKENS.join(', ')})`);
    }
  };
  const onlyKeys = (object, allowed, where) => {
    for (const key of Object.keys(object || {})) if (!allowed.includes(key)) errors.push(`${where} : champ inconnu « ${key} »`);
  };
  onlyKeys(content, GROUPS.map(group => group.name), 'fichier');
  for (const group of GROUPS) {
    onlyKeys(content[group.name], group.fields.map(fieldName), group.label);
    for (const field of group.fields) {
      const where = `${group.label} > ${field.label}`;
      const value = content[group.name]?.[fieldName(field)];
      if (field.faq) {
        if (!Array.isArray(value) || !value.length) { errors.push(`${where} : aucune question`); continue; }
        value.forEach((item, i) => {
          onlyKeys(item, ['q', 'a'], `${where} ${i + 1}`);
          text(item?.q, QUESTION_MAX, `${where} ${i + 1}, question`);
          if (/[{}]/.test(item?.q)) errors.push(`${where} ${i + 1}, question : pas de lien dans une question`);
          if (!Array.isArray(item?.a) || !item.a.length) errors.push(`${where} ${i + 1} : réponse vide`);
          else item.a.forEach(paragraph => text(paragraph, ANSWER_MAX, `${where} ${i + 1}, réponse`));
        });
        // A link may move to another answer, but it must not disappear from the page.
        for (const token of TOKENS) {
          if (JSON.stringify(get(original, field.path)).includes(token) && !JSON.stringify(value).includes(token)) errors.push(`${where} : il manque ${token}`);
        }
        continue;
      }
      if (field.count && (!Array.isArray(value) || value.length !== field.count)) { errors.push(`${where} : il faut ${field.count} textes`); continue; }
      for (const entry of field.count ? value : [value]) {
        text(entry, field.max, where);
        if (/[{}]/.test(entry)) errors.push(`${where} : les accolades ne sont pas autorisées ici`);
        if (/\n/.test(entry)) errors.push(`${where} : pas de retour à la ligne`);
        const word = field.longestWord && String(entry).split(/[\s-]+/).find(w => w.length > field.longestWord);
        if (word) errors.push(`${where} : « ${word} » est trop long pour un téléphone (${field.longestWord} lettres au maximum)`);
      }
    }
  }
  return errors;
}

export function apply(content, strings) {
  for (const group of GROUPS) for (const field of group.fields) set(strings, field.path, content[group.name][fieldName(field)]);
  return strings;
}

export function mergedI18n() {
  const source = readFileSync('assets/i18n.js', 'utf8');
  const strings = readStrings(source);
  const before = JSON.stringify(strings);
  const errors = [];
  for (const lang of Object.keys(LANGS)) {
    const content = JSON.parse(readFileSync(`content/${lang}.json`, 'utf8'));
    const problems = check(content, strings[lang]);
    errors.push(...problems.map(problem => `content/${lang}.json, ${problem}`));
    if (!problems.length) apply(content, strings[lang]);
  }
  if (errors.length) throw new Error(`Textes refusés :\n- ${errors.join('\n- ')}`);
  // Nothing edited: publish the source file as it is, byte for byte.
  return JSON.stringify(strings) === before ? source : `window.TRJ_STRINGS = ${JSON.stringify(strings, null, 2)};\n`;
}
