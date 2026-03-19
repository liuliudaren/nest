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

export function getAllUser(params?: any) {
  return request({
    url: "/user/getAllList",
    method: "get",
    params,
  });
}

export function testItem(data: User) {
  return request({
    url: "/item",
    method: "post",
    data,
  });
}

export function deleteUser(id: number) {
  return request({
    url: `/user/remove/${id}`,
    method: "delete",
  });
}

export function updateUser(id: number, data: User) {
  return request({
    url: `/user/${id}`,
    method: "patch",
    data,
  });
}
