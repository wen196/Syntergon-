const emotionAdviceMap = {
  开心: {
    source: '你正在接收到积极反馈，内在安全感被点亮。',
    need: '你需要把这份好状态沉淀成可复用的生活经验。',
    advice: '记录今天最让你有能量的三个细节，并感谢自己的投入。'
  },
  生气: {
    source: '愤怒通常来自边界被越过，或重要需求没有被看见。',
    need: '你需要确认自己的底线，并用清晰而不攻击的方式表达。',
    advice: '先暂停十分钟，再写下“我真正介意的是……”并准备一次温和沟通。'
  },
  焦虑: {
    source: '焦虑多来自不确定感，或你把未来风险一次性搬到了现在。',
    need: '你需要可控感、节奏感，以及一个足够小的下一步。',
    advice: '把问题拆成今天能完成的一件小事，完成后立刻停止反复推演。'
  },
  难过: {
    source: '难过说明你正在经历失落、期待落空，或渴望被理解。',
    need: '你需要允许情绪存在，而不是立刻要求自己恢复正常。',
    advice: '给自己二十分钟安静陪伴，写下“我希望被怎样对待”。'
  },
  平静: {
    source: '你的身心处在较稳定的状态，适合整理和复盘。',
    need: '你需要保持节奏，并把清晰感转化为长期行动。',
    advice: '选择一个重要目标，设定本周可以推进的最小动作。'
  }
}

const dailyCards = [
  { keyword: '沉淀', reminder: '有些答案不在外界，而在内心。' },
  { keyword: '边界', reminder: '温柔不是没有原则，而是不失去自己。' },
  { keyword: '重启', reminder: '今天不用完美，只要比昨天更靠近真实。' },
  { keyword: '选择', reminder: '你不必回应所有期待，只需听见内在方向。' },
  { keyword: '看见', reminder: '当你愿意看见情绪，它就不再只能控制你。' }
]

function getTodayEnergy() {
  const dayIndex = new Date().getDate() % dailyCards.length
  const card = dailyCards[dayIndex]
  return {
    ...card,
    sentence: `今天适合练习“${card.keyword}”。`,
    question: '如果只听从内心最诚实的声音，我真正想要的是什么？',
    action: '睡前用三句话复盘：我看见了什么、我需要什么、我愿意行动什么。'
  }
}

function analyzeEmotion(content, emotion) {
  const base = emotionAdviceMap[emotion] || emotionAdviceMap['平静']
  return {
    summary: content ? `你提到“${content}”，这件事触发了你的${emotion || '情绪'}。` : `你今天主要感受到${emotion || '复杂情绪'}。`,
    ...base
  }
}

function buildAdvisorReply(message) {
  const lower = (message || '').toLowerCase()
  if (!message) {
    return '我在这里。你可以先用一句话描述：最近最消耗你的事情是什么？'
  }

  if (message.includes('焦虑') || lower.includes('anxious')) {
    return '我听见你最近很焦虑。先不要急着解决整个人生，把焦虑拆成“事实、想象、可行动”三栏。今天只处理可行动栏里最小的一件事。'
  }

  if (message.includes('分手') || message.includes('复合') || message.includes('暧昧')) {
    return '关系里的痛苦常常来自期待没有被回应。你可以先问自己：我想要的是这个人，还是那种被坚定选择的感觉？答案会帮助你保护自己的边界。'
  }

  if (message.includes('工作') || message.includes('事业') || message.includes('钱')) {
    return '事业与财富问题需要从能力、资源、节奏三个维度看。请先列出你现在最稳定的能力，再选择一个能在30天内验证的小项目。'
  }

  return '你已经开始把问题说出来，这本身就是一次觉察。建议你写下：这件事让我有什么感受？它背后未被满足的需求是什么？我今天能做的最小行动是什么？'
}

function buildAstroProfile(form) {
  const sign = form.sign || '你的星座'
  return {
    title: `${sign}成长画像`,
    personality: '你对自我意义与安全感都有较高敏感度，适合在稳定节奏中释放创造力。',
    strengths: '直觉敏锐、共情力强、能从复杂关系中捕捉真实需求。',
    weakness: '容易过度解读他人反馈，或在不确定时陷入内耗。',
    lesson: '把注意力从“别人如何看我”收回到“我如何选择自己”。',
    love: '感情中需要清晰承诺，也需要学习表达需求而不是等待对方猜测。',
    wealth: '财富增长适合围绕专业影响力、内容资产与长期复利展开。'
  }
}

module.exports = {
  analyzeEmotion,
  buildAdvisorReply,
  buildAstroProfile,
  getTodayEnergy
}
