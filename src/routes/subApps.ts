import Garfish from 'garfish';

/**
 * 注册子应用并劫持路由
 */
Garfish.run({
  basename: '/',
  domGetter: '#subApp',
  apps: [
    {
      name: 'react',
      activeWhen: '/react',
      entry: 'http://localhost:3001',
    },
  ],
});
