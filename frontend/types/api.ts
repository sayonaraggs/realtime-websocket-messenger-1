export interface Todo {
  id: number;
  title: string;
  completed: 0 | 1;
  created_at: string;
}

export interface CreateTodoRequest {
  title: string;
}

export interface UpdateTodoRequest {
  title?: string;
  completed?: 0 | 1;
}

export type GetTodosResponse = Todo[];

export type GetTodoResponse = Todo;

export type CreateTodoResponse = Todo;

export type UpdateTodoResponse = Todo;

export interface DeleteTodoResponse {
  success: boolean;
}

export interface ApiErrorResponse {
  error: string;
  message?: string;
}

export type ApiResponse<T> = T | ApiErrorResponse;