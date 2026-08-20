import { api, Paginated, QueryParams } from "@/lib/api";

export interface Todo {
  id: number;
  userId: number;
  title: string;
  completed: boolean;
}

export interface TodoFilters {
  completed?: boolean;
  userId?: number;
}

/**
 * Example service backed by JSONPlaceholder (https://jsonplaceholder.typicode.com).
 * Demonstrates the recommended service pattern: type the entities, keep the
 * endpoint constant, wrap `api` calls, and expose the query params you need.
 */
export const todoService = {
  list(filters: TodoFilters = {}): Promise<Todo[]> {
    const params: QueryParams = {};
    if (filters.completed !== undefined) params.completed = String(filters.completed);
    if (filters.userId !== undefined) params.userId = String(filters.userId);
    return api.get<Todo[]>("/todos", { params });
  },

  get(id: number): Promise<Todo> {
    return api.get<Todo>(`/todos/${id}`);
  },

  create(input: Pick<Todo, "title" | "completed" | "userId">): Promise<Todo> {
    return api.post<Todo>("/todos", input);
  },

  update(id: number, input: Partial<Todo>): Promise<Todo> {
    return api.put<Todo>(`/todos/${id}`, input);
  },

  remove(id: number): Promise<void> {
    return api.delete<void>(`/todos/${id}`);
  },

  /**
   * JSONPlaceholder returns a plain array, so it is wrapped in a client-side
   * {@link Paginated} slice for the pagination hook.
   */
  listPaginated(page: number, pageSize: number): Promise<Paginated<Todo>> {
    return api
      .get<Todo[]>("/todos")
      .then((todos) => {
        const start = (page - 1) * pageSize;
        return {
          data: todos.slice(start, start + pageSize),
          page,
          pageSize,
          total: todos.length,
          hasNext: start + pageSize < todos.length,
          nextPage: start + pageSize < todos.length ? page + 1 : null,
        };
      });
  },
};
