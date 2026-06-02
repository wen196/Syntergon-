const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const emotionMap = {
  开心: ['积极反馈', '沉淀好状态', '记录三个能量细节'],
  生气: ['边界被触碰', '表达底线', '先暂停再沟通'],
  焦虑: ['不确定感增加', '恢复可控感', '拆出一个最小行动'],
  难过: ['期待落空或失落', '允许被理解', '写下真实需要'],
  平静: ['身心稳定', '保持节奏', '推进一个长期目标']
}

function analyzeEmotion(content, emotion) {
  const matched = emotionMap[emotion] || emotionMap['平静']
  return {
    type: 'emotion',
    summary: content ? `你提到“${content}”，这件事触发了你的${emotion || '情绪'}。` : `你今天主要感受到${emotion || '复杂情绪'}。`,
    source: matched[0],
    need: matched[1],
    advice: matched[2]
  }
}

function advisor(message) {
  if (!message) return '我在这里。先说说最近最消耗你的事情是什么？'
  if (message.includes('焦虑')) return '焦虑说明你正在同时承担太多未来。请把问题拆成事实、想象、可行动三栏，今天只做最小的一步。'
  if (message.includes('感情') || message.includes('分手') || message.includes('复合')) return '亲密关系需要同时看见爱与边界。先确认：你要的是这个人，还是被坚定选择的感觉？'
  return '建议从三个问题开始复盘：我此刻的感受是什么？未被满足的需求是什么？今天可执行的最小行动是什么？'
}

exports.main = async (event) => {
  const { type, content, emotion, message } = event
  if (type === 'emotion') return analyzeEmotion(content, emotion)
  if (type === 'advisor') return { type: 'advisor', reply: advisor(message) }
  return { type: 'unknown', reply: '暂不支持的分析类型' }
}
