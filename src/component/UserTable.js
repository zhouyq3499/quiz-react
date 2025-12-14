// src/UserTable.js  完全写死 5 条，不再读 localStorage
import React from 'react';
import { Table, Space, message } from 'antd';
import SearchUser from './SearchUser';

const columns = [
  { title: '日期', dataIndex: 'date', key: 'date' },
  { title: '用户名', dataIndex: 'name', key: 'name' },
  { title: '密码', dataIndex: 'password', key: 'password' },
  {
    title: '操作',
    key: 'action',
    render: (_, record) => (
      <Space size="middle">
        <a onClick={() => message.info(`编辑 ${record.name}`)}>编辑</a>
        <a onClick={() => message.info(`删除 ${record.name}`)}>删除</a>
      </Space>
    ),
  },
];

/* 5 条写死数据 */
const mock5 = [
  { id: 1, userName: 'Alice', password: '111', updateTime: '2025-12-11' },
  { id: 2, userName: 'Bob',   password: '222', updateTime: '2025-12-11' },
  { id: 3, userName: 'Cathy', password: '333', updateTime: '2025-12-11' },
  { id: 4, userName: 'Dave',  password: '444', updateTime: '2025-12-11' },
  { id: 5, userName: 'Eve',   password: '555', updateTime: '2025-12-11' },
];

/* 直接映射成表格需要的数据结构 */
const data = mock5.map(u => ({
  key: u.id,
  date: u.updateTime,
  name: u.userName,
  password: u.password,
}));

const UserTablePage = () => (
  <>
    <SearchUser onSearch={() => {}} onAddSuccess={() => {}} />
    <Table
      columns={columns}
      dataSource={data}
      pagination={{
        current: 1,
        pageSize: 5,
        total: 100,
        showSizeChanger: false,
        position: ['bottomLeft'],
        onChange: () => {},
      }}
      style={{ marginTop: 16 }}
      rowKey="key"
    />
  </>
);

export default UserTablePage;