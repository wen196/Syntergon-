const baseNodes = [
  { id: 'birth', title: '出生', desc: '你带着天赋与课题来到世界。', selected: true },
  { id: 'self', title: '自我', desc: '学会识别真正属于自己的声音。', selected: false },
  { id: 'love', title: '爱情', desc: '在亲密关系中练习表达与边界。', selected: false },
  { id: 'wealth', title: '财富', desc: '把能力转化为稳定资源。', selected: false },
  { id: 'freedom', title: '自由', desc: '在责任与梦想之间创造平衡。', selected: false }
]

const current = {
  title: '财富、爱情、自由同时出现',
  question: '如果只能优先选择一个方向，你现在最想把能量投入哪里？',
  options: [
    { value: 'wealth', label: '财富', result: '你会进入能力复利路线：建立专业资产，减少无效消耗。' },
    { value: 'love', label: '爱情', result: '你会进入关系修复路线：学习表达需要，也尊重真实回应。' },
    { value: 'freedom', label: '自由', result: '你会进入人生重构路线：重新定义时间、选择与责任。' }
  ]
}

Page({
  data: {
    nodes: baseNodes,
    current
  },

  onLoad() {
    const saved = wx.getStorageSync('life_translator_map_nodes')
    if (saved) {
      this.setData({ nodes: saved })
    }
  },

  chooseOption(event) {
    const option = event.currentTarget.dataset.option
    const nodes = this.data.nodes.map((node) => ({
      ...node,
      selected: node.selected || node.id === option.value
    }))
    wx.setStorageSync('life_translator_map_nodes', nodes)
    wx.setStorageSync('life_translator_last_choice', option)
    this.setData({ nodes })
    wx.showModal({
      title: `你选择了${option.label}`,
      content: option.result,
      showCancel: false
    })
  }
})
