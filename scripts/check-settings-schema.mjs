#!/usr/bin/env node
// Catch the malformed top-level settings schema that Shopify rejected on sync.
// This checks structural invariants, not every Shopify validation rule.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

export function validateSettingsSchema(schema) {
  const errors = [];
  const ids = new Set();
  if (!Array.isArray(schema)) return ['The schema must be an array of settings groups'];
  schema.forEach((group, index) => {
    const where = `Section ${index + 1}`;
    if (!group || typeof group !== 'object' || Array.isArray(group)) {
      errors.push(`${where}: must be an object`);
      return;
    }
    if (group.name === 'theme_info') return;
    if (typeof group.name !== 'string' || !group.name.trim()) errors.push(`${where}: name is required`);
    if (!Array.isArray(group.settings)) errors.push(`${where}: settings is required and must be an array`);
    for (const key of Object.keys(group)) {
      if (!['name', 'settings'].includes(key)) errors.push(`${where}: '${key}' is not a valid group attribute`);
    }
    if (!Array.isArray(group.settings)) return;
    group.settings.forEach((setting, i) => {
      const pos = `${where}, setting ${i + 1}`;
      if (!setting || typeof setting !== 'object' || Array.isArray(setting) || typeof setting.type !== 'string') {
        errors.push(`${pos}: type is required`);
        return;
      }
      if (!['header', 'paragraph'].includes(setting.type)) {
        if (typeof setting.id !== 'string' || !setting.id.trim()) errors.push(`${pos}: id is required`);
        else if (ids.has(setting.id)) errors.push(`${pos}: duplicate id '${setting.id}'`);
        else ids.add(setting.id);
      }
      if (setting.type === 'number') {
        for (const key of ['min', 'max', 'step']) {
          if (key in setting) errors.push(`${pos}: '${key}' is not supported for number settings`);
        }
      }
    });
  });
  return errors;
}

const oldBroken = [{ type: 'header', id: 'store_setup_header', name: 'Store setup' }, { type: 'number', id: 'threshold', min: 0 }];
assert(validateSettingsSchema(oldBroken).some(error => error.includes('settings is required')));
assert(validateSettingsSchema([{ name: 'Store setup', settings: [{ type: 'number', id: 'fee', min: 0 }] }]).some(error => error.includes('not supported')));
assert(validateSettingsSchema([{ name: 'One', settings: [{ type: 'text', id: 'x' }, { type: 'text', id: 'x' }] }]).some(error => error.includes('duplicate id')));
const schema = JSON.parse(readFileSync(new URL('../config/settings_schema.json', import.meta.url), 'utf8'));
const errors = validateSettingsSchema(schema);
if (errors.length) {
  console.error('✕ Settings schema structure errors:\n' + errors.map(error => `  ${error}`).join('\n'));
  process.exit(1);
}
console.log('✓ settings schema groups, number settings, and unique IDs');
