import axios from 'axios';
import type { AxiosResponse } from 'axios';
import type { Blog } from '../types/blog';

const API = axios.create({
  baseURL: 'http://localhost:5000/api/blogs', 
});
export const getAllBlog = (): Promise<AxiosResponse<Blog[]>> => API.get<Blog[]>('');
export const getBlogById = (id: string): Promise<AxiosResponse<Blog>> => API.get<Blog>(`/${id}`);
export const createBlog = (payload: { title: string; author: string; description: string; }) => API.post<Blog>('', payload);
export const updateBlog = (id: string, updatedBlog: Partial<Blog>) => API.put<Blog>(`/${id}`, updatedBlog);
export const deleteBlog = (id: string) => API.delete<void>(`/${id}`);

export default API;
