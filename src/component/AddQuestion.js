import React from 'react';
import { Form, Input, Button, Radio, message, Modal } from 'antd';

const { TextArea } = Input;

const AddQuestion = ({ open, onCancel, onSuccess }) => {
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    // 仅做前端提示，不写任何真实数据
    message.success('添加成功（摆设）');
    form.resetFields();
    onSuccess?.();        // 关闭弹窗等外部回调
  };

  return (
    <Modal
      title="添加题目"
      open={open}
      footer={null}
      onCancel={onCancel}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        preserve={false}
      >
        <Form.Item
          label="题目"
          name="question"
          rules={[{ required: true, message: '请输入题目' }]}
        >
          <TextArea rows={3} placeholder="请输入题目内容" />
        </Form.Item>

        <Form.Item
          label="选项 A"
          name="optionA"
          rules={[{ required: true }]}
        >
          <Input placeholder="选项 A" />
        </Form.Item>

        <Form.Item
          label="选项 B"
          name="optionB"
          rules={[{ required: true }]}
        >
          <Input placeholder="选项 B" />
        </Form.Item>

        <Form.Item
          label="选项 C"
          name="optionC"
          rules={[{ required: true }]}
        >
          <Input placeholder="选项 C" />
        </Form.Item>

        <Form.Item
          label="选项 D"
          name="optionD"
          rules={[{ required: true }]}
        >
          <Input placeholder="选项 D" />
        </Form.Item>

        <Form.Item
          label="正确答案"
          name="answer"
          initialValue="A"
          rules={[{ required: true }]}
        >
          <Radio.Group>
            <Radio value="A">A</Radio>
            <Radio value="B">B</Radio>
            <Radio value="C">C</Radio>
            <Radio value="D">D</Radio>
          </Radio.Group>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            确定
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddQuestion;