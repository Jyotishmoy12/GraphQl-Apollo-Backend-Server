import Todo from "../models/todoModel";
import ITodo from "../types/todoTypes";

class TodoRepository {
  async getAll(): Promise<ITodo[]> {
    return await Todo.find();
  }
  async create(title: string, tags: string[]): Promise<ITodo> {
    return await Todo.create({
      title,
      tags,
      completed: false,
    });
  }
}

export default TodoRepository;
