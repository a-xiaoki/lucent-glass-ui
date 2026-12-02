const PALETTE = [
  { key: 'dawn', name: '晨雾', value: '#6d7cf5' },
  { key: 'tide', name: '潮汐', value: '#2bb98a' },
  { key: 'orbit', name: '轨道', value: '#8d7bff' },
  { key: 'citrus', name: '柑橘', value: '#f5a623' }
];

Page({
  data: {
    themeFade: false,
    paletteColors: PALETTE,
    paletteActive: 'dawn',

    tabItems: ['首页', '组件', '资源'],
    tabActive: '组件',
    tabbarItems: [
      { key: 'home', label: '首页' },
      { key: 'catalog', label: '组件' },
      { key: 'media', label: '资源' },
      { key: 'profile', label: '我的' }
    ],
    tabbarActive: 'catalog',

    switchA: true,
    switchB: false,
    sliderVal: 68,
    nickname: '林小满',
    keyword: '',
    dark: false,

    dialogVisible: false,
    sheetVisible: false,
    drawerVisible: false,
    toastVisible: false,
    toastText: '',
    musicPlaying: false,
    progress: 68,
    uploadFiles: [
      { url: '/static/icons/icon-008.png' },
      { url: '/static/icons/icon-017.png' }
    ]
  },

  onThemeToggle(e) {
    const next = !!e.detail.dark;
    if (next === this.data.dark || this._themeTimer) return;
    // 先盖住再换肤，最后揭开：与首页 .35s 的切换节奏一致
    this.setData({ themeFade: true });
    this._themeTimer = setTimeout(() => {
      this.setData({ dark: next });
      this._themeTimer = setTimeout(() => {
        this.setData({ themeFade: false });
        this._themeTimer = null;
      }, 160);
    }, 160);
  },
  goBack() {
    wx.navigateBack({ delta: 1 });
  },
  onTabChange(e) {
    this.setData({ tabActive: e.detail.value });
  },
  onTabbarChange(e) {
    this.setData({ tabbarActive: e.detail.key });
  },
  onSwitchA(e) {
    this.setData({ switchA: e.detail.value });
  },
  onSwitchB(e) {
    this.setData({ switchB: e.detail.value });
  },
  onSliderChange(e) {
    this.setData({ sliderVal: e.detail.value });
  },
  onNickname(e) {
    this.setData({ nickname: e.detail.value });
  },
  clearNickname() {
    this.setData({ nickname: '' });
  },
  onSearch(e) {
    this.setData({ keyword: e.detail.value });
  },
  clearSearch() {
    this.setData({ keyword: '' });
  },
  openDialog() {
    this.setData({ dialogVisible: true });
  },
  closeDialog() {
    this.setData({ dialogVisible: false });
  },
  confirmDialog() {
    this.setData({ dialogVisible: false });
    this.toast('已确认');
  },
  openSheet() {
    this.setData({ sheetVisible: true });
  },
  closeSheet() {
    this.setData({ sheetVisible: false });
  },
  openDrawer() {
    this.setData({ drawerVisible: true });
  },
  closeDrawer() {
    this.setData({ drawerVisible: false });
  },
  showToast() {
    clearTimeout(this._toastTimer);
    this.setData({ toastVisible: true, toastText: '轻提示已弹出' });
    this._toastTimer = setTimeout(() => this.setData({ toastVisible: false }), 1900);
  },
  toast(text) {
    clearTimeout(this._toastTimer);
    this.setData({ toastVisible: true, toastText: text });
    this._toastTimer = setTimeout(() => this.setData({ toastVisible: false }), 1900);
  },
  toggleMusic(e) {
    this.setData({ musicPlaying: !!e.detail.playing });
  },
  onPaletteChange(e) {
    this.setData({ paletteActive: e.detail.key });
  },
  addUpload() {
    const files = this.data.uploadFiles.slice();
    if (files.length >= 9) return;
    files.push({ url: '/static/icons/icon-0' + (26 + files.length) + '.png' });
    this.setData({ uploadFiles: files });
  },
  removeUpload(e) {
    const files = this.data.uploadFiles.slice();
    files.splice(e.detail.index, 1);
    this.setData({ uploadFiles: files });
  },
  previewUpload(e) {
    const file = this.data.uploadFiles[e.detail.index];
    if (file) wx.previewImage({ urls: [file.url], current: file.url });
  },
  toastPrimary() {
    this.toast('按钮被点击');
  },
  onCellTap() {
    this.toast('单元格被点击');
  },
  onEmptyAction() {
    this.toast('空状态行动入口');
  },
  onFileRemove() {
    this.toast('已移除文件');
  },
  onImageTap() {
    this.toast('图片被点击');
  }
});
