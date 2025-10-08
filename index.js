import express from 'express'
import mongoose from 'mongoose'
const app = express();
app.use(express.json());
const reminderchema = new mongoose.Schema({
    title: { type: String, required: true },
    completed: { type: Boolean, default: false },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
})
const Todo = mongoose.model('Todo', reminderchema)
app.post('/reminder', (req, res) => {
    const reqBody = req.body;
    const saveData = new Todo(reqBody)
    saveData.save();
    res.json(reqBody, {"message": "Add Successfully"});
})
app.get('/reminder', async (req,res)=>{
    const data = await Todo.find()
    res.json(data)
})
app.delete('/reminder/:id', async(req,res)=>{
    const id = req.params.id;
    await Todo.deleteOne({_id: id})
    res.json({"message": "Deleted Successfully"});
})
app.put('/reminder/:id', async(req,res)=>{
    const id = req.params.id;
    await Todo.findByIdAndUpdate({_id: id}, req.body)
    res.json(req.body);
})
app.listen(3000, () => {
    mongoose.connect('mongodb://localhost:27017/todolist')
        .then(() => console.log("DB connected"))
        .catch(err => console.log(err));
    console.log('server is running on http://localhost:3000/')
})