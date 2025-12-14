import React, { useState } from 'react';
import { AudioOutlined } from '@ant-design/icons';
import { Input, Space, Button } from 'antd';
import AddQuestion from './AddQuestion';

const { Search } = Input;

const SearchQuestion = () => {
  const [open, setOpen] = useState(false);

  const onSearch = (value) => {
    console.log('搜索关键词：', value);
  };

  return (
    <>
      {/* 搜索栏同高度按钮 */}
      <Space size="middle">
        <span style={{ fontSize: '16px', lineHeight: '40px' }}>题目</span>
        <Input.Search
          placeholder="请输入关键词"
          allowClear
          enterButton="查询题目"
          size="large"
          onSearch={onSearch}
        />
        <Button type="primary" size="large" onClick={() => setOpen(true)}>
          添加题目
        </Button>
      </Space>

      {/* 弹窗 */}
      <AddQuestion
        open={open}
        onCancel={() => setOpen(false)}
        onSuccess={() => setOpen(false)}
      />
    </>
  );
};

export default SearchQuestion;