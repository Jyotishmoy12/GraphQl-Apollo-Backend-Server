import TodoRepository from "../repository/todoRepository";
import ITodo from "../types/todoTypes";

class TodoService {
  todoRepository: TodoRepository;
  constructor(todoRepository: TodoRepository) {
    this.todoRepository = todoRepository;
  }

  async getAll(): Promise<ITodo[]> {
    return await this.todoRepository.getAll();
  }

  async create(title: string, tags: string[]): Promise<ITodo> {
    return await this.todoRepository.create(title, tags);
  }
}

export default TodoService;
