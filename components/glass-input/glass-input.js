Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    label: { type: String, value: '' },
    value: { type: String, value: '' },
    placeholder: { type: String, value: '请输入' },
    clearable: { type: Boolean, value: true },
    password: { type: Boolean, value: false },
  },
  methods: {
    onInput(e) { this.triggerEvent('input', { value: e.detail.value }); },
    onConfirm(e) { this.triggerEvent('confirm', { value: e.detail.value }); },
    onClear() { this.triggerEvent('clear'); },
  },
});
