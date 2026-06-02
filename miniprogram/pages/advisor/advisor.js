const { buildAdvisorReply } = require('../../utils/ai')

Page({
  data: {
    input: '',
    messages: [
      { id: 1, role: 'assistant', content: '你好，我是你的人生翻译官。今天最想被理解的问题是什么？' }
    ]
  },

  onLoad() {
    const saved = wx.getStorageSync('life_translator_chat')
    if (saved && saved.length) {
      this.setData({ messages: saved })
    }
  },

  onInput(event) {
    this.setData({ input: event.detail.value })
  },

  sendMessage() {
    const text = this.data.input.trim()
    if (!text) return

    const userMessage = { id: Date.now(), role: 'user', content: text }
    const reply = { id: Date.now() + 1, role: 'assistant', content: buildAdvisorReply(text) }
    const messages = this.data.messages.concat(userMessage, reply)
    wx.setStorageSync('life_translator_chat', messages.slice(-40))
    this.setData({ messages, input: '' })
  }
})
