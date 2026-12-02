Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    items: { type: Array, value: [] },
    active: { type: String, value: '' },
    mode: { type: String, value: 'pill' },
    customClass: { type: String, value: '' },
  },
  data: { thumbStyle: '', liqOn: false, sq: 0 },
  observers: {
    'active, items': function () {
      this.paint();
    },
  },
  lifetimes: {
    attached() {
      const that = this;
      if (this.properties.mode !== 'pill') return;
      setTimeout(function () { that.measure(); }, 50);
    },
  },
  methods: {
    // 药丸模式子项宽度不等，需要实测矩形
    measure() {
      const that = this;
      if (this.properties.mode !== 'pill') return;
      wx.createSelectorQuery().in(this)
        .select('.lg-tabs').boundingClientRect()
        .selectAll('.lg-tabs-item').boundingClientRect()
        .exec(function (res) {
          const host = res && res[0];
          const items = res && res[1];
          if (!host || !items || !items.length || !host.width) return;
          const rects = [];
          for (let i = 0; i < items.length; i++) {
            rects.push({
              x: items[i].left - host.left,
              y: items[i].top - host.top,
              w: items[i].width,
              h: items[i].height,
            });
          }
          that._rects = rects;
          that.paint();
        });
    },

    paint() {
      if (this.properties.mode !== 'pill') return;
      const rects = this._rects;
      if (!rects || !rects.length) return;
      const items = this.properties.items || [];
      let idx = 0;
      for (let i = 0; i < items.length; i++) {
        if (items[i] === this.properties.active) { idx = i; break; }
      }
      const r = rects[idx] || rects[0];
      this.setData({
        thumbStyle: 'transform: translate3d(' + r.x + 'px,' + r.y + 'px,0); width: ' + r.w +
          'px; height: ' + r.h + 'px;',
        liqOn: true,
        sq: (this.data.sq % 6) + 1,
      });
    },

    onTap(e) {
      this.triggerEvent('change', { value: e.currentTarget.dataset.value });
    },
  },
});
