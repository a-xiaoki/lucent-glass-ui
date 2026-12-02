Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    visible: { type: Boolean, value: false },
    direction: { type: String, value: 'right' },
    title: { type: String, value: '抽屉' },
    customClass: { type: String, value: '' },
  },
  methods: {
    onClose() { this.triggerEvent('close'); },
    noop() {},
  },
});
