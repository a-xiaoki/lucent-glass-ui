Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    name: { type: String, value: 'icon-000' },
    size: { type: Number, value: 20 },
    opacity: { type: Number, value: 1 },
    customClass: { type: String, value: '' },
  },
  methods: {
    onTap() { this.triggerEvent('tap'); },
  },
});
