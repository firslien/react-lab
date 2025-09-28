export default [
  {
    url: "/api/login",
    method: "post",
    response: ({ body }) => {
      const { username, password } = body;
      console.log("Mock login request:", body);
      
      if (username && password) {
        return {
          code: 200,
          data: {
            name: username,
            token: "mock-token-" + Date.now(),
          },
          message: "登录成功",
        };
      } else {
        return {
          code: 400,
          message: "用户名或密码不能为空",
        };
      }
    },
  },
];