const { getTodayEnergy } = require('../../utils/ai')

Page({
  data: {
    nickname: '旅人',
    initial: '人',
    checkinDays: 1,
    energy: getTodayEnergy()
  },

  onLoad() {
    const user = wx.getStorageSync('life_translator_user') || {}
    const checkinDays = wx.getStorageSync('life_translator_checkin_days') || 1
    this.setData({
      nickname: user.nickname || '旅人',
      initial: (user.nickname || '人').slice(0, 1),
      checkinDays
    })
  },

  goEmotion() {
    wx.switchTab({ url: '/pages/emotion/emotion' })
  },

  goMap() {
    wx.switchTab({ url: '/pages/map/map' })
  },

  goProfile() {
    wx.switchTab({ url: '/pages/profile/profile' })
  }
})
