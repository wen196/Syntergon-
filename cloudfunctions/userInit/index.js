const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  const now = new Date()
  const users = db.collection('users')
  const existed = await users.where({ openid }).limit(1).get()

  if (existed.data.length) {
    return { user: existed.data[0], isNew: false }
  }

  const user = {
    openid,
    nickname: event.nickname || '旅人',
    avatar: event.avatar || '',
    membership: 'free',
    vipExpire: null,
    checkinDays: 1,
    createTime: now,
    updateTime: now
  }
  const result = await users.add({ data: user })
  return { user: { _id: result._id, ...user }, isNew: true }
}
