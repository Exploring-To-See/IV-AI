import type { RegistrationForm } from '@/contract';

import { detailErrors, shownFields } from './fields';

const form = {
  fields: [
    { key: 'name', state: 'required', isLocked: true },
    { key: 'mobile', state: 'required', isLocked: true },
    { key: 'email', state: 'required', isLocked: false },
    { key: 'dob', state: 'optional', isLocked: false },
    { key: 'tshirt', state: 'off', isLocked: false },
    { key: 'partner', state: 'required', isLocked: true },
  ],
  questions: [{ id: 'q1', label: 'Preferred playing time', answerType: 'short', options: [], isRequired: false }],
  controls: {},
} as unknown as RegistrationForm;

describe('entry step 2 fields', () => {
  it('draws the fields that are not off, then the own questions', () => {
    expect(shownFields(form).map((f) => [f.key, f.required])).toEqual([
      ['email', true],
      ['dob', false],
      ['q1', false],
    ]);
  });
  it('asks for name, a ten-digit mobile and the required answers', () => {
    const fields = shownFields(form);
    expect(detailErrors({ name: '', mobile: '', answers: {} }, fields)).toEqual({ name: 'This is required.', mobile: 'This is required.', email: 'This is required.' });
    expect(detailErrors({ name: 'A', mobile: '983001234', answers: { email: 'a@b.in' } }, fields)).toEqual({ mobile: 'Enter a 10-digit mobile number.' });
    expect(detailErrors({ name: 'A', mobile: '9830012345', answers: { email: 'nope', dob: '1994-05-12' } }, fields)).toEqual({ email: 'Enter an email address with an @.', dob: 'Write the date as DD-MM-YYYY.' });
    expect(detailErrors({ name: 'A', mobile: '9830012345', answers: { email: 'a@b.in', dob: '12-05-1994' } }, fields)).toEqual({});
  });
});
