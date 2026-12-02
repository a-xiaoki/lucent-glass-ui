Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    items: { type: Array, value: [] },
    active: { type: String, value: '' },
    glass: { type: Boolean, value: true },
    customClass: { type: String, value: '' },
  },
  data: { thumbPct: '0%', sq: 0 },
  observers: {
    'active, items': function () {
      this.syncThumb();
    },
  },
  lifetimes: {
    attached() {
      this.syncThumb();
    },
  },
  methods: {
    syncThumb() {
      const items = this.properties.items || [];
      const active = this.properties.active;
      let idx = 0;
      for (let i = 0; i < items.length; i++) {
        if (items[i] && items[i].key === active) { idx = i; break; }
      }
      this.setData({ thumbPct: (idx * 100) + '%', sq: (this.data.sq % 6) + 1 });
    },
    onTap(e) {
      this.triggerEvent('change', { key: e.currentTarget.dataset.key });
    },
  },
});
