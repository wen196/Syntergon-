Page({
  data: {
    nickname: '旅人',
    initial: '人',
    membershipText: '普通用户',
    emotionCount: 0,
    chatCount: 0,
    mapProgress: 1,
    plans: [
      { name: '普通用户', desc: '每日3次AI对话，基础情绪记录', price: '免费' },
      { name: '月会员', desc: '每日50次对话、月度报告、成长档案', price: '¥39/月' },
      { name: '年度会员', desc: '无限制对话、全部功能、长期成长复盘', price: '¥299/年' }
    ]
  },

  onShow() {
    const user = wx.getStorageSync('life_translator_user') || {}
    const emotions = wx.getStorageSync('life_translator_emotions') || []
    const chat = wx.getStorageSync('life_translator_chat') || []
    const nodes = wx.getStorageSync('life_translator_map_nodes') || []
    const nickname = user.nickname || '旅人'
    this.setData({
      nickname,
      initial: nickname.slice(0, 1),
      emotionCount: emotions.length,
      chatCount: chat.filter((message) => message.role === 'user').length,
      mapProgress: nodes.filter((node) => node.selected).length || 1
    })
  },

  editName() {
    wx.showModal({
      title: '设置昵称',
      editable: true,
      placeholderText: '请输入昵称',
      success: (res) => {
        if (res.confirm && res.content) {
          const user = { nickname: res.content }
          wx.setStorageSync('life_translator_user', user)
          this.setData({ nickname: res.content, initial: res.content.slice(0, 1) })
        }
      }
    })
  }
})
