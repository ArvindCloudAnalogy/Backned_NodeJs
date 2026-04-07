const express = require('express');
const router = express.Router();
const {
  addTodo,
  getTodos,
  editTodo,
  deleteTodo,
  markCompleted,
  markPending,
} = require('../controller/todo.controller');
const { protect } = require('../middleware/auth.middleware');

router.use(protect); 

router.get('/', getTodos);           
router.post('/', addTodo);          
router.put('/:id', editTodo);        
router.delete('/:id', deleteTodo);   
router.patch('/:id/complete', markCompleted);  
router.patch('/:id/pending', markPending);    

module.exports = router;