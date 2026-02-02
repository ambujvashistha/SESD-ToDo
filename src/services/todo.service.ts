import { TodoModel, TodoInterface } from "../schema/todo.schema";
export class TodoService{
    async createTask(){
         try{
            return await TodoModel.find()
        }
        catch(err){
            return err
        }
    }
    async getTask(){
        try{
            return await TodoModel.find()
        }
        catch(err){
            return err
        }
    }
    async updateTask(){
         try{
            return await TodoModel.find()
        }
        catch(err){
            return err
        }
    }
    async deleteTask(){
         try{
            return await TodoModel.deleteOne()
        }
        catch(err){
            return err
        }
    }
}