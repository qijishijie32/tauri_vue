/**
 * 示例 API 模块
 * 演示如何使用 request 封装定义业务接口函数
 *
 * 使用方式：
 *   import { getList, postData } from '@/api/example'
 *   const result = await getList({ page: 1, pageSize: 10 })
 */

import request from '@/utils/request'

/**
 * 获取列表数据
 * @param {Object} params 查询参数，如 { page, pageSize, keyword }
 * @returns {Promise}
 */
export function getList(params) {
  return request({
    url: '/api/list',
    method: 'get',
    params, // GET 请求参数会自动拼接到 URL
  })
}

/**
 * 提交数据
 * @param {Object} data 请求体数据
 * @returns {Promise}
 */
export function postData(data) {
  return request({
    url: '/api/data',
    method: 'post',
    data, // POST 请求体
  })
}

/**
 * 根据 ID 获取详情
 * @param {number|string} id
 * @returns {Promise}
 */
export function getDetail(id) {
  return request({
    url: `/api/detail/${id}`,
    method: 'get',
  })
}

/**
 * 更新数据
 * @param {number|string} id
 * @param {Object} data
 * @returns {Promise}
 */
export function updateData(id, data) {
  return request({
    url: `/api/data/${id}`,
    method: 'put',
    data,
  })
}

/**
 * 删除数据
 * @param {number|string} id
 * @returns {Promise}
 */
export function deleteData(id) {
  return request({
    url: `/api/data/${id}`,
    method: 'delete',
  })
}
