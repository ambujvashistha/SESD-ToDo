import { TodoService } from "../services/todo.service";
import express  from "express";
import { Request, Response } from "express";

class TodoController {
    todoService =new TodoService()
    app=express()

    getAllTasks = async (req: Request ,res: Response)=>{
        const tasks = await this.todoService.getTask()
        res.json(tasks)
    }
}