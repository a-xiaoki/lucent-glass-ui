Component({
  options: { styleIsolation: 'apply-shared' },
  properties: {
    title: { type: String, value: '曲目' },
    artist: { type: String, value: '' },
    cover: { type: String, value: '' },
    playing: { type: Boolean, value: false },
    progress: { type: Number, value: 0 },
    customClass: { type: String, value: '' },
  },
  methods: {
    onToggle() { this.triggerEvent('toggle', { playing: !this.data.playing }); },
  },
});
