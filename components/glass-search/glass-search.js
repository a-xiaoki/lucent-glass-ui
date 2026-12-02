Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    value: { type: String, value: '' },
    placeholder: { type: String, value: '搜索' },
    showCancel: { type: Boolean, value: false },
    cancelText: { type: String, value: '取消' },
  },
  methods: {
    onInput(e) { this.triggerEvent('input', { value: e.detail.value }); },
    onSearch(e) { this.triggerEvent('search', { value: e.detail.value }); },
    onClear() { this.triggerEvent('clear'); },
    onCancel() { this.triggerEvent('cancel'); },
  },
});
