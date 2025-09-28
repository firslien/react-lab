import React, { useState } from 'react';
import { Form, Input, Button, Checkbox, Card, Typography, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { login } from '../../api/auth';
import { useUser } from '../../contexts/UserContext';

const { Title } = Typography;

const Login = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login: setUser } = useUser();

  const onFinish = async (values) => {
    console.log('Received values of form: ', values);
    setLoading(true);
    
    try {
      // 调用登录接口
      const response = await login({
        username: values.username,
        password: values.password
      });
      
      setLoading(false);
      
      if (response.data.code === 200) {
        message.success(response.data.message || '登录成功！');
        // 存储用户信息
        setUser(response.data.data);
        // 登录成功后跳转到首页
        navigate('/');
      } else {
        message.error(response.data.message || '登录失败');
      }
    } catch (error) {
      setLoading(false);
      message.error('登录请求失败: ' + (error.response?.data?.message || error.message));
      console.error('Login error:', error);
    }
  };

  return (
    <Card style={{ maxWidth: 400, margin: 'auto', marginTop: '100px' }}>
      <Title level={2} style={{ textAlign: 'center' }}>用户登录</Title>
      <Form
        name="normal_login"
        className="login-form"
        initialValues={{ remember: true }}
        onFinish={onFinish}
      >
        <Form.Item
          name="username"
          rules={[{ required: true, message: '请输入用户名!' }]}
        >
          <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="用户名" />
        </Form.Item>
        
        <Form.Item
          name="password"
          rules={[{ required: true, message: '请输入密码!' }]}
        >
          <Input
            prefix={<LockOutlined className="site-form-item-icon" />}
            type="password"
            placeholder="密码"
          />
        </Form.Item>
        
        <Form.Item>
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox>记住我</Checkbox>
          </Form.Item>

          <a className="login-form-forgot" href="#" style={{ float: 'right' }}>
            忘记密码
          </a>
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" className="login-form-button" loading={loading} block>
            登录
          </Button>
          或 <a href="#">立即注册!</a>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default Login;