import { Link } from '@tanstack/react-router';
import { Button, Layout, Menu, Avatar, Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, HomeOutlined, UserSwitchOutlined } from '@ant-design/icons';
import { useSession, useLogout } from '../../hooks';
import logoUrl from '../../assets/logo.png';
import './style.css';

export function Navbar() {
  const { user, isAuthenticated } = useSession();
  const logout = useLogout();

  const menuItems = [
    {
      key: 'home',
      icon: <HomeOutlined />,
      label: <Link to="/">Início</Link>,
    },
    {
      key: 'profile',
      icon: <UserSwitchOutlined />,
      label: <Link to="/profile/$userId" params={{ userId: user?.id || '' }}>Meu Perfil</Link>,
    },
  ];

  const userMenuItems = [
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Sair da conta',
      danger: true,
      onClick: logout,
    },
  ];

  return (
    <Layout.Header className="navbar-header">
      <div className="navbar-logo-container">
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={logoUrl} alt="Logo" className="navbar-logo-image" />
        </Link>
        <Menu 
          mode="horizontal" 
          items={menuItems} 
          className="navbar-menu"
        />
      </div>

      <div className="navbar-user-actions">
        {isAuthenticated ? (
          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" arrow>
            <div className="navbar-user-profile">
              <span style={{ fontWeight: 500 }}>{user?.name}</span>
              <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#32A041' }} />
            </div>
          </Dropdown>
        ) : (
          <div style={{ display: 'flex', gap: '8px' }}>
            <Link to="/login">
              <Button type="text">Entrar</Button>
            </Link>
            <Link to="/register">
              <Button type="primary">Cadastrar</Button>
            </Link>
          </div>
        )}
      </div>
    </Layout.Header>
  );
}
