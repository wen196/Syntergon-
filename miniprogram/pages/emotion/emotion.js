const { analyzeEmotion } = require('../../utils/ai')

Page({
  data: {
    content: '',
    emotion: '平静',
    emotions: ['开心', '生气', '焦虑', '难过', '平静'],
    loading: false,
    result: null
  },

  onContentInput(event) {
    this.setData({ content: event.detail.value })
  },

  selectEmotion(event) {
    this.setData({ emotion: event.currentTarget.dataset.emotion })
  },

  submitRecord() {
    if (!this.data.content.trim()) {
      wx.showToast({ title: '请先写下事件', icon: 'none' })
      return
    }

    this.setData({ loading: true })
    const result = analyzeEmotion(this.data.content, this.data.emotion)
    const records = wx.getStorageSync('life_translator_emotions') || []
    records.unshift({
      id: Date.now(),
      content: this.data.content,
      emotion: this.data.emotion,
      result,
      createTime: new Date().toISOString()
    })
    wx.setStorageSync('life_translator_emotions', records.slice(0, 50))

    this.setData({ result, loading: false })
    wx.showToast({ title: '已生成分析', icon: 'success' })
  }
})
