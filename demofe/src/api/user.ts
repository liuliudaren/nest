import request from "../utils/request";

export interface User {
  name: string;
  age: number;
  sex?: number;
  [key: string]: any;
}

export function addUser(data: User) {
  return request({
    url: "/user/add",
    method: "post",
    data,
  });
}

export function getAllUser() {
  return request({
    url: "/user/getAllList",
    method: "get",
  });
}

export function testItem(data: User) {
  return request({
    url: "/item",
    method: "post",
    data,
  });
}
