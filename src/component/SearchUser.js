import { Input, Space, Button } from 'antd';
import React, { useState } from 'react';
import { Modal } from 'antd';
import AddUser from './AddUser';

const SearchUser = ({ onSearch, onAddSuccess }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Space size="middle">
        <span style={{ fontSize: '16px', lineHeight: '40px' }}>用户名</span>
        <Input.Search
          placeholder="请输入用户名"
          allowClear
          enterButton="查询用户"
          size="large"               // 大尺寸
          onSearch={onSearch}
        />
        <Button type="primary" size="large" onClick={() => setOpen(true)}>
          添加用户
        </Button>
        <Modal
          title="添加用户"
          open={open}
          footer={null}
          onCancel={() => setOpen(false)}
          destroyOnClose
        >
          <AddUser onSuccess={() => { setOpen(false); onAddSuccess(); }} />
        </Modal>
      </Space>
    </>
  );
};
export default SearchUser;