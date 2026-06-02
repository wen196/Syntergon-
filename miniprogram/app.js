App({
  globalData: {
    envId: 'cloud-prod',
    user: null,
    membership: 'free'
  },

  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: this.globalData.envId,
        traceUser: true
      })
    }

    const savedUser = wx.getStorageSync('life_translator_user')
    if (savedUser) {
      this.globalData.user = savedUser
    }
  }
})
