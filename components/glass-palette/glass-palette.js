Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    colors: { type: Array, value: [] },
    active: { type: String, value: '' },
    customClass: { type: String, value: '' },
  },
  data: { activeName: '' },
  observers: {
    'active, colors': function (active, colors) {
      const list = colors || [];
      const hit = list.filter((c) => c.key === active)[0];
      this.setData({ activeName: hit ? (hit.name + ' · ' + hit.value) : '' });
    },
  },
  methods: {
    onTap(e) {
      const key = e.currentTarget.dataset.key;
      const colors = this.data.colors || [];
      const hit = colors.filter((c) => c.key === key)[0];
      this.triggerEvent('change', { key, value: hit ? hit.value : '' });
    },
  },
});
