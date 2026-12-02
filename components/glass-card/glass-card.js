Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    glass: { type: Boolean, value: true },
    pressable: { type: Boolean, value: false },
    radius: { type: Number, value: 20 },
    customClass: { type: String, value: '' },
  },
  methods: {
    onTap() { this.triggerEvent('tap'); },
  },
});
