import request from "../utils/request";

export interface SiteListParams {
  // 定义请求参数类型，如果有的话
}

export interface Site {
  // 定义返回数据结构
  id: number;
  name: string;
  url: string;
  [key: string]: any;
}

export function getSiteList(params?: SiteListParams) {
  return request({
    url: "/site/list",
    method: "get",
    params,
  });
}
export function findSite(id?: string) {
  return request({
    url: "/site/" + id,
    method: "get",
  });
}

export function findAll1(params: any) {
  return request({
    url: "/site/findAll1",
    method: "get",
    params,
  });
}

export function findAll2(params: any) {
  return request({
    url: "/site/findAll2",
    method: "get",
    params,
  });
}

export function create(data: any) {
  return request({
    url: "/site/create",
    method: "post",
    data,
  });
}
