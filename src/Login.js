import React, { useState } from 'react';
import { Form, Input, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const nav = useNavigate();

  const onFinish = ({ username, password }) => {
    setLoading(true);
    
    // --- 修改后的登录逻辑 ---
    // 要求：用户名必须是 'admin'，密码必须是 '123456'
    if (username === 'admin' && password === '123456') {
      message.success('登录成功');
      onLogin(); // 执行外部传入的登录成功回调
      nav('/admin', { replace: true }); // 导航到 /admin 页面
    } else {
      // 登录失败：用户名或密码错误
      message.error('用户名或密码错误');
    }
    
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 300, margin: '100px auto' }}>
      <h1 style={{ color: '#000' }}>Quiz管理系统登录</h1>
      <Form onFinish={onFinish}>
        <Form.Item name="username" rules={[{ required: true, message: '请输入用户名' }]}>
          <Input placeholder="用户名" />
        </Form.Item>
        <Form.Item name="password" rules={[{ required: true, message: '请输入密码' }]}>
          <Input.Password placeholder="密码" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            登录
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default Login;