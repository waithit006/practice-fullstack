import React, { useState, useRef } from 'react';
import {
  Container, TextField, Button, List, ListItem, ListItemText,
  Checkbox, IconButton, Typography, Box, Stack
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { v4 as uuidv4 } from 'uuid';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const editInputRef = useRef(null);

  const addTodo = () => {

  };

  const toggleDone = (id) => {

  };

  const deleteTodo = (id) => {

  };

  const startEdit = (id, currentText) => {

  };

  const cancelEdit = () => {

  };

  const saveEdit = () => {
 
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        ToDo List
      </Typography>

      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Add a task"
          name="add-task"
          fullWidth
          value={text}
          // onChange={}
          onKeyDown={(e) => { if (e.key === 'Enter') addTodo(); }}
        />
        <Button variant="contained" onClick={addTodo}>
          Add
        </Button>
      </Box>

      <List>
        {todos.map(todo => {
          const isEditing = editingId === todo.id;
          return (
            <ListItem
              key={todo.id}
              secondaryAction={
                <Stack direction="row" spacing={0.5}>
                  {isEditing ? (
                    <>
                      <IconButton
                        title="Save edit"
                        aria-label="Save edit"
                        edge="end"
                        onClick={saveEdit}
                      >
                        <CheckIcon />
                      </IconButton>
                      <IconButton
                        title="Cancel edit"
                        aria-label="Cancel edit"
                        edge="end"
                        onClick={cancelEdit}
                      >
                        <CloseIcon />
                      </IconButton>
                    </>
                  ) : (
                    <>
                      <IconButton
                        title="Edit task"
                        aria-label="Edit task"
                        edge="end"
                        onClick={() => startEdit(todo.id, todo.text)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        title="Delete task"
                        aria-label="Delete task"
                        edge="end"
                        onClick={() => deleteTodo(todo.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </>
                  )}
                </Stack>
              }
            >
              <Checkbox
                checked={todo.done}
                onChange={() => toggleDone(todo.id)}
                inputProps={{ 'aria-label': `toggle ${todo.text}` }}
              />

              {isEditing ? (
                <TextField
                  inputRef={editInputRef}
                  fullWidth
                  placeholder='Edit task'
                  slotProps={{ input: { 'aria-label': 'Edit task input' } }}
                  size="small"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEdit();
                    if (e.key === 'Escape') cancelEdit();
                  }}
                  onBlur={saveEdit} 
                />
              ) : (
                <ListItemText
                  primary={todo.text}
                  onDoubleClick={() => startEdit(todo.id, todo.text)}
                  sx={{
                    textDecoration: todo.done ? 'line-through' : 'none',
                    userSelect: 'none',
                    cursor: 'text',
                  }}
                />
              )}
            </ListItem>
          );
        })}
      </List>

      <Typography variant="subtitle1" align="center" mt={2}>
        Remaining: {todos.filter(t => !t.done).length}
      </Typography>
    </Container>
  );
}
