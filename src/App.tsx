import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import 'dayjs/locale/zh-cn';
import { Outlet } from 'react-router';

const App = () => {
  return (
    <ConfigProvider
      locale={zhCN}
      theme={{ token: { colorPrimary: '#13c2c2' } }}
    >
      <Outlet />
    </ConfigProvider>
  );
};

export default App;
