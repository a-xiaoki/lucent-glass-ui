Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    value: { type: Number, value: 0 },
    label: { type: String, value: '' },
    showValue: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  data: { pct: 0 },
  observers: {
    value(v) {
      const n = Number(v) || 0;
      this.setData({ pct: Math.max(0, Math.min(100, n)) });
    },
  },
});
