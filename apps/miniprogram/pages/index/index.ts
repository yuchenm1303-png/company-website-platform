Page({
  data: { features: ["微信快速登录", "预约申请与审批", "通行凭证", "到访状态查询"] },
  startAppointment() { wx.showToast({ title: "预约表单待接入", icon: "none" }); }
});
