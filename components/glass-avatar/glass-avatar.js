Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    text: { type: String, value: '' },
    src: { type: String, value: '' },
    status: { type: String, value: 'none' },
    color: { type: String, value: '#6d7cf5' },
    size: { type: Number, value: 40 },
  },
  methods: {
    onTap() { this.triggerEvent('tap'); },
  },
});
