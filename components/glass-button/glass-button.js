Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    text: { type: String, value: '' },
    type: { type: String, value: 'primary' },
    size: { type: String, value: 'normal' },
    disabled: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  methods: {
    onTap() {
      if (this.data.disabled) return;
      this.triggerEvent('tap');
    },
  },
});
