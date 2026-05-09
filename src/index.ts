// 监听安装事件
chrome.runtime.onInstalled.addListener(function () {
  console.log('installed');
  // 创建右键菜单
  chrome.contextMenus.create(
    {
      id: 'kx-click',
      title: '设为壁纸',
      contexts: ['image'],
      visible: true,
      enabled: true
    },
    function () {
      console.log('contextMenus.create');
    }
  );
});

// 监听右键菜单点击事件
chrome.contextMenus.onClicked.addListener(function (info) {
  console.log('contextMenus.onClicked');
  if (info.menuItemId === 'kx-click') {
    if (info.srcUrl) {
      chrome.tabs.update({ url: `kxwallpaper://?p=${info.srcUrl}` });
    }
  }
});
