Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    type: { type: String, value: 'default' },
    outline: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
});
