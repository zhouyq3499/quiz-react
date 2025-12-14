import { Form, Input, Button, message, Radio } from 'antd';
import React from 'react';

const AddUser = ({ onSuccess }) => {
  const [form] = Form.useForm();

  const onFinish = ({ username, password, confirm, userRole = 0 }) => {
    if (password !== confirm) return message.error('两次密码不一致');

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.some(u => u.userName === username)) return message.error('用户名已存在');

    const newUser = {
      id: Date.now(),
      userName: username,
      password,
      userRole,
      updateTime: new Date().toISOString(),
    };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    message.success('添加成功');
    form.resetFields();
    onSuccess && onSuccess();
  };

  return (
    <Form layout="vertical" form={form} onFinish={onFinish}>
      <Form.Item label="用户名" name="username" rules={[{ required: true }]}>
        <Input />
      </Form.Item>
      <Form.Item label="密码" name="password" rules={[{ required: true }]}>
        <Input.Password />
      </Form.Item>
      <Form.Item label="确认密码" name="confirm" rules={[{ required: true }]}>
        <Input.Password />
      </Form.Item>
      <Form.Item label="角色" name="userRole" initialValue={0}>
        <Radio.Group>
          <Radio value={0}>普通用户</Radio>
          <Radio value={1}>管理员</Radio>
        </Radio.Group>
      </Form.Item>
      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          提交
        </Button>
      </Form.Item>
    </Form>
  );
};
export default AddUser;