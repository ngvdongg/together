import { AppstoreOutlined, MailOutlined, SettingOutlined } from '@ant-design/icons';
import { Menu } from 'antd';
import { useNavigate } from 'react-router-dom';

const items = [
  {
    key: 'sub1',
    label: 'System Manager',
    icon: <MailOutlined />,
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '/system-config', label: 'Tham số hệ thống' },
          { key: '/approval-request', label: 'Duyệt yêu cầu' },
          { key: '/user-manager', label: 'Quản lý users' },
           { key: '/restaurent-manager', label: 'Quản lý nhà hàng' },
        ],
      },
      // {
      //   key: 'g2',
      //   label: 'Item 2',
      //   type: 'group',
      //   children: [
      //     { key: '3', label: 'Option 3' },
      //     { key: '4', label: 'Option 4' },
      //   ],
      // },
    ],
  },
  {
    key: 'sub2',
    label: 'Eat together',
    icon: <AppstoreOutlined />,
    children: [
      { key: '/eat-together', label: 'Eat together' },
      { key: '/room', label: 'Quản lý nhóm' },
       { key: '/member-info-room', label: 'User trong nhóm' }
    ],
  },
  {
    type: 'divider',
  },
  {
    key: 'sub4',
    label: 'Thanh toán',
    icon: <SettingOutlined />,
    children: [
      { key: '/friend-info', label: 'Thanh toán ngày' },
      { key: '10', label: 'Quản lý trả nợ' }
    ],
  },
  {
    key: 'grp',
    label: 'Group',
    type: 'group',
    children: [
      { key: '13', label: 'Option 13' },
      { key: '14', label: 'Option 14' },
    ],
  },
];

 

const MenuLeft = () => {
  const navigate = useNavigate();

  const onClick = e => {
     navigate(e.key);
  };
    return (
      <Menu
        onClick={onClick}
        style={{ width: 200 }}
        defaultSelectedKeys={['1']}
        defaultOpenKeys={['sub1']}
        mode="inline"
        items={items}
        />
    )
}

export default MenuLeft;