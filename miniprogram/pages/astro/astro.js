const { buildAstroProfile } = require('../../utils/ai')

Page({
  data: {
    signs: ['白羊座', '金牛座', '双子座', '巨蟹座', '狮子座', '处女座', '天秤座', '天蝎座', '射手座', '摩羯座', '水瓶座', '双鱼座'],
    form: {
      sign: '',
      birthDate: '',
      birthTime: '',
      birthPlace: ''
    },
    profile: null
  },

  onLoad() {
    const saved = wx.getStorageSync('life_translator_astro')
    if (saved) {
      this.setData({ form: saved.form, profile: saved.profile })
    }
  },

  onSignChange(event) {
    this.setData({ 'form.sign': this.data.signs[event.detail.value] })
  },

  onDateChange(event) {
    this.setData({ 'form.birthDate': event.detail.value })
  },

  onTimeChange(event) {
    this.setData({ 'form.birthTime': event.detail.value })
  },

  onPlaceInput(event) {
    this.setData({ 'form.birthPlace': event.detail.value })
  },

  generateProfile() {
    if (!this.data.form.sign || !this.data.form.birthDate || !this.data.form.birthPlace) {
      wx.showToast({ title: '请完善星象信息', icon: 'none' })
      return
    }
    const profile = buildAstroProfile(this.data.form)
    wx.setStorageSync('life_translator_astro', { form: this.data.form, profile })
    this.setData({ profile })
  }
})
