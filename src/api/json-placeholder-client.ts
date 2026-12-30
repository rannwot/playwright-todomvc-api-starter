import { type APIRequestContext, type APIResponse } from '@playwright/test';
import { env } from '../config/env';

export type NewPost = {
  title: string;
  body: string;
  userId: number;
};

export class JsonPlaceholderClient {
  constructor(
    private readonly request: APIRequestContext,
    private readonly baseURL = env.apiBaseURL,
  ) {}

  getPost(id: number | string): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}/posts/${id}`);
  }

  listPosts(params?: Record<string, string | number>): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}/posts`, { params });
  }

  createPost(payload: NewPost): Promise<APIResponse> {
    return this.request.post(`${this.baseURL}/posts`, { data: payload });
  }

  updatePost(id: number, payload: NewPost & { id: number }): Promise<APIResponse> {
    return this.request.put(`${this.baseURL}/posts/${id}`, { data: payload });
  }

  deletePost(id: number): Promise<APIResponse> {
    return this.request.delete(`${this.baseURL}/posts/${id}`);
  }

  getUser(id: number): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}/users/${id}`);
  }
}
