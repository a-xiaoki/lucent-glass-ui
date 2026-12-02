Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    value: { type: Number, value: 50 },
    min: { type: Number, value: 0 },
    max: { type: Number, value: 100 },
    step: { type: Number, value: 1 },
    showValue: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  data: { pct: 50, current: 50 },
  lifetimes: {
    attached() { this.sync(null, this.data.value); },
  },
  observers: {
    'value, min, max': function (value, min, max) { this.sync(null, value, min, max); },
  },
  methods: {
    clamp(v, min, max) {
      const step = this.data.step || 1;
      let n = Math.round((v - min) / step) * step + min;
      n = Math.max(min, Math.min(max, n));
      return Math.round(n * 1000) / 1000;
    },
    sync(_, value, min, max) {
      const lo = typeof min === 'number' ? min : this.data.min;
      const hi = typeof max === 'number' ? max : this.data.max;
      const v = typeof value === 'number' ? value : this.data.value;
      const pct = hi === lo ? 0 : ((v - lo) / (hi - lo)) * 100;
      this.setData({ pct: Math.max(0, Math.min(100, pct)), current: v });
    },
    fromTouch(e) {
      const rect = this._rect;
      const touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
      if (!rect || !touch || !rect.width) return null;
      const ratio = Math.max(0, Math.min(1, (touch.clientX - rect.left) / rect.width));
      const v = this.data.min + ratio * (this.data.max - this.data.min);
      return this.clamp(v, this.data.min, this.data.max);
    },
    onStart(e) {
      if (this.data.disabled) return;
      wx.createSelectorQuery().in(this).select('.lg-slider-track').boundingClientRect((rect) => {
        this._rect = rect;
        this.emit(e, 'changing');
      }).exec();
    },
    onMove(e) {
      if (this.data.disabled) return;
      this.emit(e, 'changing');
    },
    onEnd(e) {
      if (this.data.disabled) return;
      this.emit(e, 'change');
    },
    emit(e, name) {
      const v = this.fromTouch(e);
      if (v === null) return;
      const pct = this.data.max === this.data.min ? 0 : ((v - this.data.min) / (this.data.max - this.data.min)) * 100;
      this.setData({ pct, current: v });
      this.triggerEvent(name, { value: v });
    },
  },
});
