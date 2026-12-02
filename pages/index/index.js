const PARTS = [
  {
    "key": "card",
    "tag": "glass-card",
    "name": "卡片",
    "desc": "承载内容的基础玻璃面",
    "cat": "基础",
    "code": "CD"
  },
  {
    "key": "button",
    "tag": "glass-button",
    "name": "按钮",
    "desc": "按压回弹与触点高光",
    "cat": "基础",
    "code": "BT"
  },
  {
    "key": "tag",
    "tag": "glass-tag",
    "name": "标签",
    "desc": "五种语义色与描边模式",
    "cat": "基础",
    "code": "TG"
  },
  {
    "key": "avatar",
    "tag": "glass-avatar",
    "name": "头像",
    "desc": "首字兜底与状态点",
    "cat": "基础",
    "code": "AV"
  },
  {
    "key": "cell",
    "tag": "glass-cell",
    "name": "单元格",
    "desc": "透明嵌入或自成玻璃",
    "cat": "基础",
    "code": "CL"
  },
  {
    "key": "input",
    "tag": "glass-input",
    "name": "输入框",
    "desc": "前后缀插槽与一键清除",
    "cat": "表单",
    "code": "IN"
  },
  {
    "key": "search",
    "tag": "glass-search",
    "name": "搜索",
    "desc": "聚焦态、取消与清除",
    "cat": "表单",
    "code": "SR"
  },
  {
    "key": "switch",
    "tag": "glass-switch",
    "name": "开关",
    "desc": "按住时滑块液体拉伸",
    "cat": "表单",
    "code": "SW"
  },
  {
    "key": "slider",
    "tag": "glass-slider",
    "name": "滑块",
    "desc": "步进吸附与拖动节流",
    "cat": "表单",
    "code": "SL"
  },
  {
    "key": "navbar",
    "tag": "glass-navbar",
    "name": "导航栏",
    "desc": "胶囊避让与自动占位",
    "cat": "导航",
    "code": "NV"
  },
  {
    "key": "tabbar",
    "tag": "glass-tabbar",
    "name": "标签栏",
    "desc": "悬浮 Dock 与安全区",
    "cat": "导航",
    "code": "TB"
  },
  {
    "key": "tabs",
    "tag": "glass-tabs",
    "name": "分段",
    "desc": "pill 与 line 双形态",
    "cat": "导航",
    "code": "TS"
  },
  {
    "key": "dialog",
    "tag": "glass-dialog",
    "name": "对话框",
    "desc": "遮罩与进出场动画",
    "cat": "反馈",
    "code": "DG"
  },
  {
    "key": "sheet",
    "tag": "glass-sheet",
    "name": "底部面板",
    "desc": "操作列表与危险项",
    "cat": "反馈",
    "code": "SH"
  },
  {
    "key": "toast",
    "tag": "glass-toast",
    "name": "轻提示",
    "desc": "命令式调用与自动关闭",
    "cat": "反馈",
    "code": "TO"
  },
  {
    "key": "progress",
    "tag": "glass-progress",
    "name": "进度",
    "desc": "数值钳制与顶部高光",
    "cat": "反馈",
    "code": "PG"
  },
  {
    "key": "drawer",
    "tag": "glass-drawer",
    "name": "抽屉",
    "desc": "左右滑出、遮罩与留白",
    "cat": "导航",
    "code": "DR"
  },
  {
    "key": "icon",
    "tag": "glass-icon",
    "name": "图标",
    "desc": "三色静态图标与自定义 src",
    "cat": "基础",
    "code": "IC"
  },
  {
    "key": "upload",
    "tag": "glass-upload",
    "name": "上传框",
    "desc": "九宫格、进度与移除",
    "cat": "资源",
    "code": "UP"
  },
  {
    "key": "music",
    "tag": "glass-music",
    "name": "音乐",
    "desc": "封面、波形、播放与进度",
    "cat": "资源",
    "code": "MU"
  },
  {
    "key": "palette",
    "tag": "glass-palette",
    "name": "配色",
    "desc": "预设色板与 HEX 复制",
    "cat": "资源",
    "code": "PL"
  },
  {
    "key": "image",
    "tag": "glass-image",
    "name": "图片",
    "desc": "比例、圆角与说明浮层",
    "cat": "资源",
    "code": "IM"
  },
  {
    "key": "file",
    "tag": "glass-file",
    "name": "文件",
    "desc": "类型、大小与进度条",
    "cat": "资源",
    "code": "FL"
  },
  {
    "key": "empty",
    "tag": "glass-empty",
    "name": "空状态",
    "desc": "插图、描述与行动入口",
    "cat": "反馈",
    "code": "EM"
  }
];

const PAGE_ORDER = ['home', 'catalog', 'media', 'profile', 'settings'];
const SEGS = ['设计', '开发', '交付'];
const PANELS = ['benefits', 'orders', 'points'];
const CATS = ['all', '基础', '表单', '导航', '反馈', '资源'];

const SEG_DESC = {
  '设计': '当前分段内容会跟着胶囊指示块一起滑动。',
  '开发': '属性、事件与插槽保持同一套约定，拿来即用。',
  '交付': '从设计稿到小程序，同一套玻璃语言贯穿始终。'
};

Page({
  data: {
    page: 'home',
    statusHeight: 20,
    titles: {
      home: '首页',
      catalog: '组件目录',
      media: '灵感库',
      profile: '个人中心',
      settings: '设置'
    },
    parts: PARTS,
    switches: {
      '消息通知': true,
      '作品更新': true,
      '评论提醒': true,
      '活动推荐': true,
      '高光增强': false,
      '动态噪点': false
    },
    squish: '',
    musicPlaying: false,
    segDesc: '当前分段内容会跟着胶囊指示块一起滑动。',
    preview: { open: false, cls: '', title: '' },
    liq: { catTabs: '' },
    liqPct: { homeSeg: '0%', drawerSeg: '100%', profileSeg: '0%', tabbar: '0%', catTabs: '0%', drawerDirs: '100%' },
    liqIdx: { homeSeg: 0, drawerSeg: 0, profileSeg: 0, tabbar: 0, catTabs: 0, drawerDirs: 0 },
    catLiq: false,
    glass: 68,
    dark: false,
    nickname: '林小满',
    toastOn: false,
    toastText: '',
    sheet: { open: false, type: 'detail', title: '', kicker: '', part: PARTS[0], code: '' },
    dialog: { open: false, title: '提示', desc: '', confirm: '确认', cancel: '取消', danger: false },
    drawer: { open: false, dir: 'right' },
    keyword: '',
    catTab: 'all',
    hideMap: {},
    visibleCount: PARTS.length,
    seg: '设计',
    segMap: { '设计': true, '开发': false, '交付': false },
    palette: 'dawn',
    musicOn: false,
    panel: 'benefits',
    panelMap: { benefits: true, orders: false, points: false }
  },

  onLoad: function () {
    var h = 20;
    try {
      var info = wx.getWindowInfo ? wx.getWindowInfo() : wx.getSystemInfoSync();
      if (info && info.statusBarHeight) h = info.statusBarHeight;
    } catch (e) {}
    this._liq = {};
    this.setData({ hideMap: {}, statusHeight: h });
  },

  onReady: function () {
    this.liqAt('tabbar', PAGE_ORDER.indexOf(this.data.page));
    this.liqAt('homeSeg', SEGS.indexOf(this.data.seg));
  },

  /* ---------- 液态指示块 ---------- */
  // 等宽控件（tabbar / 分段 / 抽屉方向）按百分比位移，无需测量
  liqAt: function (key, idx) {
    var d = {};
    d['liqIdx.' + key] = idx + 1;
    d['liqPct.' + key] = (idx * 100) + '%';
    this.setData(d);
  },

  // 分类筛选宽度不等且可横向滚动，按实测矩形定位
  ensureCatLiq: function (idx, force) {
    var that = this;
    this._liq = this._liq || {};
    if (!force && this._liq.catTabs && this._liq.catTabs[idx]) {
      this.paintCatLiq(idx);
      return;
    }
    var sel = '.cat-tabs';
    wx.createSelectorQuery().in(this)
      .select(sel).boundingClientRect()
      .selectAll(sel + ' button').boundingClientRect()
      .exec(function (res) {
        var host = res && res[0];
        var items = res && res[1];
        if (!host || !items || !items.length || !host.width) return;
        var rects = [];
        for (var i = 0; i < items.length; i++) {
          rects.push({
            x: items[i].left - host.left,
            y: items[i].top - host.top,
            w: items[i].width,
            h: items[i].height
          });
        }
        that._liq.catTabs = rects;
        that.paintCatLiq(idx);
      });
  },

  paintCatLiq: function (idx) {
    var rects = this._liq && this._liq.catTabs;
    if (!rects || !rects[idx]) return;
    var r = rects[idx];
    this.setData({
      'liq.catTabs': 'transform: translate3d(' + r.x + 'px,' + r.y + 'px,0); width: ' + r.w +
        'px; height: ' + r.h + 'px; opacity: 1;',
      'liqIdx.catTabs': idx + 1,
      catLiq: true
    });
  },

  switchView: function (e) {
    var p = e.currentTarget.dataset.view;
    if (!p || p === this.data.page) return;
    var that = this;
    this.setData({ page: p }, function () {
      wx.nextTick(function () {
        that.liqAt('tabbar', PAGE_ORDER.indexOf(p));
        if (p === 'catalog') {
          that.ensureCatLiq(CATS.indexOf(that.data.catTab), true);
        } else if (p === 'profile') {
          that.liqAt('profileSeg', PANELS.indexOf(that.data.panel));
        } else if (p === 'media') {
          that.liqAt('drawerSeg', that.data.drawer.dir === 'left' ? 0 : 1);
        }
      });
    });
  },

  openComponents: function () {
    wx.navigateTo({ url: '/pages/components/components' });
  },

  toggleTheme: function () {
    this.setData({ dark: !this.data.dark });
  },

  /* ---------- 轻提示 ---------- */
  showToast: function (e) {
    var text = (e && e.currentTarget && e.currentTarget.dataset.toast) || '已更新（演示）';
    this.toast(text);
  },

  toast: function (text) {
    var that = this;
    clearTimeout(this._toastTimer);
    this.setData({ toastOn: true, toastText: text });
    this._toastTimer = setTimeout(function () {
      that.setData({ toastOn: false });
    }, 1900);
  },

  /* ---------- 开关 ---------- */
  toggleSwitch: function (e) {
    var label = e.currentTarget.dataset.label;
    var cur = !!this.data.switches[label];
    var patch = {};
    patch['switches.' + label] = !cur;
    patch.squish = label;
    this.setData(patch);
    var that = this;
    clearTimeout(this._squishTimer);
    this._squishTimer = setTimeout(function () {
      that.setData({ squish: '' });
    }, 560);
  },

  /* ---------- 玻璃厚度滑杆 ---------- */
  onRangeStart: function (e) {
    var that = this;
    wx.createSelectorQuery().in(this).select('.range-track').boundingClientRect(function (rect) {
      that._rangeRect = rect;
      that.applyRange(e);
    }).exec();
  },

  onRangeMove: function (e) {
    if (this._rangeRect) this.applyRange(e);
  },

  applyRange: function (e) {
    var rect = this._rangeRect;
    var touch = (e.touches && e.touches[0]) || (e.changedTouches && e.changedTouches[0]);
    if (!rect || !touch) return;
    var pct = Math.round(((touch.clientX - rect.left) / rect.width) * 100);
    pct = Math.max(0, Math.min(100, pct));
    this.setData({ glass: pct });
  },

  /* ---------- 抽屉 ---------- */
  openDrawer: function () {
    this.setData({ 'drawer.open': true });
  },

  closeDrawer: function () {
    this.setData({ 'drawer.open': false });
  },

  setDrawerDir: function (e) {
    var dir = e.currentTarget.dataset.drawerDir;
    if (!dir) return;
    var idx = dir === 'left' ? 0 : 1;
    var that = this;
    this.setData({ 'drawer.dir': dir }, function () {
      that.liqAt('drawerDirs', idx);
      if (that.data.page === 'media') that.liqAt('drawerSeg', idx);
    });
  },

  /* ---------- 弹层：组件详情 ---------- */
  openDetail: function (e) {
    var key = e.currentTarget.dataset.part;
    var part = null;
    for (var i = 0; i < PARTS.length; i++) {
      if (PARTS[i].key === key) part = PARTS[i];
    }
    if (!part) return;
    this.setData({
      sheet: {
        open: true,
        type: 'detail',
        title: part.name,
        kicker: 'COMPONENT · ' + part.cat,
        part: part,
        code: '"' + part.tag + '": "/components/' + part.tag + '/' + part.tag + '"'
      }
    });
  },

  copyCode: function () {
    var code = this.data.sheet.code;
    var that = this;
    wx.setClipboardData({
      data: code,
      success: function () { that.toast('已复制引入代码'); },
      fail: function () { that.toast('复制失败，请手动选择'); }
    });
  },

  /* ---------- 弹层：钱包 / 兑换 / 关于 ---------- */
  openRecharge: function () {
    this.setData({
      sheet: { open: true, type: 'recharge', title: '充值灵感值', kicker: 'MEMBERSHIP · WALLET', part: PARTS[0], code: '' }
    });
  },

  buy: function (e) {
    var price = e.currentTarget.dataset.price;
    this.setData({ 'sheet.open': false });
    this.toast('已充值 ¥' + price + '（演示）');
  },

  openRedeem: function () {
    this.setData({
      sheet: { open: true, type: 'redeem', title: '兑换灵感值', kicker: 'MEMBERSHIP · CODE', part: PARTS[0], code: '' }
    });
  },

  onCode: function (e) {
    this.setData({ 'sheet.code': e.detail.value });
  },

  doRedeem: function () {
    var code = (this.data.sheet.code || '').trim();
    if (code.length !== 8) {
      this.toast('兑换码需要 8 位');
      return;
    }
    this.setData({ 'sheet.open': false });
    this.toast('兑换成功（演示）');
  },

  openAbout: function () {
    this.setData({
      sheet: { open: true, type: 'about', title: '关于流光玻璃', kicker: 'VERSION · 0.1.0', part: PARTS[0], code: '' }
    });
  },

  closeSheet: function () {
    this.setData({ 'sheet.open': false });
  },

  /* ---------- 弹层：对话框 ---------- */
  openSupport: function () {
    this._dialogAction = 'support';
    this.setData({
      dialog: {
        open: true,
        title: '联系专属客服',
        desc: '黑金会员 7×24 小时优先接入。演示环境不会真的跳转客服会话。',
        confirm: '知道了',
        cancel: '稍后',
        danger: false
      }
    });
  },

  onLogout: function () {
    this._dialogAction = 'logout';
    this.setData({
      dialog: {
        open: true,
        title: '退出登录？',
        desc: '演示环境不会真的退出，只会关闭弹层并给出提示。',
        confirm: '退出',
        cancel: '再想想',
        danger: true
      }
    });
  },

  closeDialog: function () {
    this._dialogAction = null;
    this.setData({ 'dialog.open': false });
  },

  confirmDialog: function () {
    var action = this._dialogAction;
    this._dialogAction = null;
    this.setData({ 'dialog.open': false });
    if (action === 'support') this.toast('已记录客服请求（演示）');
    if (action === 'logout') this.toast('已退出登录（演示）');
  },

  /* ---------- 目录筛选 ---------- */
  onSearch: function (e) {
    this.setData({ keyword: (e.detail.value || '').trim() });
    this.applyCatalog();
  },

  filterCatalog: function (e) {
    var cat = e.currentTarget.dataset.cat;
    if (!cat || cat === this.data.catTab) return;
    var that = this;
    this.setData({ catTab: cat }, function () {
      that.applyCatalog();
      that.ensureCatLiq(CATS.indexOf(cat), true);
    });
  },

  applyCatalog: function () {
    var kw = this.data.keyword;
    var cat = this.data.catTab;
    var map = {};
    var visible = 0;
    for (var i = 0; i < PARTS.length; i++) {
      var p = PARTS[i];
      var hit = true;
      if (cat !== 'all' && p.cat !== cat) hit = false;
      if (hit && kw) {
        var hay = (p.name + p.tag + p.desc + p.cat + p.code).toLowerCase();
        hit = hay.indexOf(kw.toLowerCase()) >= 0;
      }
      map[p.key] = !hit;
      if (hit) visible++;
    }
    this.setData({ hideMap: map, visibleCount: visible });
  },

  /* ---------- 分段 / 面板 ---------- */
  onSeg: function (e) {
    var label = e.currentTarget.dataset.label;
    if (!label) return;
    var map = {};
    for (var i = 0; i < SEGS.length; i++) map[SEGS[i]] = SEGS[i] === label;
    var that = this;
    this.setData({ seg: label, segMap: map, segDesc: SEG_DESC[label] || '' }, function () {
      that.liqAt('homeSeg', SEGS.indexOf(label));
    });
  },

  onPanel: function (e) {
    var panel = e.currentTarget.dataset.panel;
    if (!panel) return;
    var map = { benefits: false, orders: false, points: false };
    map[panel] = true;
    var that = this;
    this.setData({ panel: panel, panelMap: map }, function () {
      that.liqAt('profileSeg', PANELS.indexOf(panel));
    });
  },

  /* ---------- 输入 ---------- */
  onNickname: function (e) {
    this.setData({ nickname: e.detail.value });
  },

  clearNickname: function () {
    this.setData({ nickname: '' });
  },

  applyPalette: function (e) {
    var key = e.currentTarget.dataset.palette;
    if (!key) return;
    this.setData({ palette: key });
    var names = { dawn: '晨雾', tide: '潮汐', orbit: '轨道', citrus: '柑橘' };
    this.toast('已应用「' + (names[key] || key) + '」配色（演示）');
  },

  applyArt: function (e) {
    var name = e.currentTarget.dataset.art;
    this.toast('已把「' + name + '」设为封面（演示）');
  },

  toggleMusic: function () {
    this.setData({ musicPlaying: !this.data.musicPlaying });
  },

  /* ---------- 素材预览 ---------- */
  openPreview: function (e) {
    var d = e.currentTarget.dataset || {};
    this.setData({ preview: { open: true, cls: d.cls || '', title: d.title || '' } });
  },

  closePreview: function () {
    this.setData({ 'preview.open': false });
  },

  onTap: function () {
    this.toast('该操作在演示环境中不可用');
  }
});
