Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    title: { type: String, value: '标题' },
    showTheme: { type: Boolean, value: true },
    dark: { type: Boolean, value: false },
    customClass: { type: String, value: '' },
  },
  data: { statusBarHeight: 0 },
  lifetimes: {
    attached() {
      let h = 0;
      try {
        const info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
        if (info && info.statusBarHeight) h = info.statusBarHeight;
      } catch (err) {}
      this.setData({ statusBarHeight: h });
    },
  },
  methods: {
    onTheme() { this.triggerEvent('themetoggle', { dark: !this.data.dark }); },
  },
});
