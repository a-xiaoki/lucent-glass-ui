Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    items: { type: Array, value: [] },
    active: { type: String, value: '' },
    glass: { type: Boolean, value: true },
    customClass: { type: String, value: '' },
  },
  data: { thumbStyle: '', liqOn: false, sq: 0 },
  observers: {
    'active, items': function () {
      const items = this.properties.items || [];
      if (!this._rects || this._rects.length !== items.length) {
        this.measure();
      } else {
        this.paint();
      }
    },
  },
  lifetimes: {
    attached() {
      const that = this;
      setTimeout(function () { that.measure(); }, 50);
    },
  },
  methods: {
    // 与 glass-tabs 同一套实现：实测子项矩形，再驱动指示块
    measure() {
      const that = this;
      wx.createSelectorQuery().in(this)
        .select('.lg-tabbar').boundingClientRect()
        .selectAll('.lg-tabbar-item').boundingClientRect()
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
      const rects = this._rects;
      if (!rects || !rects.length) return;
      const items = this.properties.items || [];
      let idx = 0;
      for (let i = 0; i < items.length; i++) {
        if (items[i] && items[i].key === this.properties.active) { idx = i; break; }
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
      this.triggerEvent('change', { key: e.currentTarget.dataset.key });
    },
  },
});
