Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    src: { type: String, value: '' },
    height: { type: Number, value: 180 },
    radius: { type: Number, value: 16 },
    caption: { type: String, value: '' },
    customClass: { type: String, value: '' },
  },
  methods: {
    onTap() { this.triggerEvent('tap'); },
  },
});
