import { Layout } from 'antd';
import { Outlet } from 'react-router';

const { Header, Content } = Layout;

const LayoutMain = () => {
  return (
    <Layout style={{ height: '100vh' }}>
      <Header />
      <Content style={{ height: '100%' }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default LayoutMain;
