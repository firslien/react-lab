import api from './index';

// 登录 API
export const login = (loginData) => {
  return api.post('/login', loginData);
};

// 可以导出其他 API 函数
export default {
  login
};