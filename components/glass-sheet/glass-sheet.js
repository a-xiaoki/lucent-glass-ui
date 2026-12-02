Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: '标题' },
    kicker: { type: String, value: '' },
    customClass: { type: String, value: '' },
  },
  methods: {
    onClose() { this.triggerEvent('close'); },
    noop() {},
  },
});
