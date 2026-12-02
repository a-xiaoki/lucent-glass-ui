Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '提示' },
    desc: { type: String, value: '' },
    confirmText: { type: String, value: '确认' },
    cancelText: { type: String, value: '取消' },
    danger: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  methods: {
    onConfirm() { this.triggerEvent('confirm'); },
    onCancel() {
      this.triggerEvent('cancel');
      this.triggerEvent('close');
    },
    noop() {},
  },
});
