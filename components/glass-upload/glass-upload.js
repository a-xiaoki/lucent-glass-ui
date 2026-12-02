Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    files: { type: Array, value: [] },
    max: { type: Number, value: 9 },
    columns: { type: Number, value: 3 },
    customClass: { type: String, value: '' },
  },
  methods: {
    onAdd() { this.triggerEvent('add'); },
    onRemove(e) { this.triggerEvent('remove', { index: Number(e.currentTarget.dataset.index) }); },
    onPreview(e) { this.triggerEvent('preview', { index: Number(e.currentTarget.dataset.index) }); },
  },
});
