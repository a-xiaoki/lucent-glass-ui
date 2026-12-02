Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    checked: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  data: { squishing: false },
  methods: {
    onTap() {
      if (this.data.disabled) return;
      this.setData({ squishing: true });
      clearTimeout(this._t);
      this._t = setTimeout(() => this.setData({ squishing: false }), 320);
      this.triggerEvent('change', { value: !this.data.checked });
    },
  },
});
