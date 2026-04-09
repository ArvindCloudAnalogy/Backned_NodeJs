const {Todo} = require('../model/todo.model');


const addTodo = async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ message: 'Title is required' });

    const todo = await Todo.create({
      user: req.user._id,
      title,
      description,
    });

    res.status(201).json({ message: 'Todo created', todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const getTodos = async (req, res) => {
  try {
    const { filter } = req.query;
    const query = { user: req.user._id };

    if (filter === 'completed') query.completed = true;
    else if (filter === 'pending') query.completed = false;

    const todos = await Todo.find(query).sort({ createdAt: -1 });
    res.status(200).json({ todos });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const editTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;

    const todo = await Todo.findOneAndUpdate(
      { _id: id, user: req.user._id },
      { title, description },
      { new: true, runValidators: true }
    );

    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.status(200).json({ message: 'Todo updated', todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findOneAndDelete({ _id: id, user: req.user._id });
    if (!todo) return res.status(404).json({ message: 'Todo not found' });

    res.status(200).json({ message: 'Todo deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const markCompleted = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { completed: true },
      { new: true }
    );

    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.status(200).json({ message: 'Marked as completed', todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const markPending = async (req, res) => {
  try {
    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { completed: false },
      { new: true }
    );

    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.status(200).json({ message: 'Marked as pending', todo });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addTodo, getTodos, editTodo, deleteTodo, markCompleted, markPending };