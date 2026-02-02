import {Schema, Document, model} from 'mongoose';

export interface TodoInterface extends Document{
    title: string
    description: string 

}

const TodoSchema = new Schema<TodoInterface>({title:String,description:String})

export const TodoModel = model("task", TodoSchema)