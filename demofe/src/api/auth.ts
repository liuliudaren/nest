import request from "../utils/request";

export interface LoginDto {
  username: string;
  password: string;
}

export function login(data: LoginDto) {
  return request({
    url: "/auth/login",
    method: "post",
    data,
  });
}
