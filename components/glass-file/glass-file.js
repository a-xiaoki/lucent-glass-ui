Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    name: { type: String, value: '文件' },
    size: { type: String, value: '' },
    type: { type: String, value: 'FILE' },
    progress: { type: Number, value: 0 },
    customClass: { type: String, value: '' },
  },
  methods: {
    onRemove() { this.triggerEvent('remove'); },
  },
});
