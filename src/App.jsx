import { useState } from "react";
import {
  AppWrapper,
  TaskApp,
  Title,
  Input,
  Button,
  Form,
  TaskList,
  TaskCard,
  TaskTitle
} from "./App.styles";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    id: "",
    title: "",
    description: "",
    dueDate: "",
    completed: false,
  });

  function HandleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function HandleSubmit(e) {
    e.preventDefault();
    const cleanTitle = form.title.trim();
    if (cleanTitle === "") return;

    const newTask = {
      id: crypto.randomUUID(),
      title: cleanTitle,
      description: form.description,
      dueDate: form.dueDate,
      completed: false,
    };

    setTasks(prev => [...prev, newTask]);
    setForm({
      id: "",
      title: "",
      description: "",
      dueDate: "",
      completed: false,
    });
  }

  function HandleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  function HandleToggle(id) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  const q = search.trim().toLowerCase();
  const visibleTasks = q
    ? tasks.filter(t => t.title.toLowerCase().includes(q))
    : tasks;

  return (
    <AppWrapper>

       <Title>Search for a Task</Title>
       <Form>
         <Input
           placeholder="Search title..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
         />
       </Form>
     
        <Title>Create Task</Title>
        <Form onSubmit={HandleSubmit}>
          <Input
            type="text"
            placeholder="Title of the Task"
            name="title"
            value={form.title}
            onChange={HandleChange}
          />
          <Input
            type="text"
            placeholder="Description of the Task"
            name="description"
            value={form.description}
            onChange={HandleChange}
          />
          <Input
            placeholder="Select a Due Date"
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={HandleChange}
          />
          <Button type="submit">Submit</Button>
        </Form>

      
        <Title>Tasks</Title>
       
        <TaskList>
          {visibleTasks.map(task => (
            <TaskCard key={task.id}>
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => HandleToggle(task.id)}
              />
              <TaskTitle completed={task.completed}>
                {task.title}
                {task.description && <div>{task.description}</div>}
               </TaskTitle>
              {task.dueDate && <div>{task.dueDate}</div>}
              <Button type="button" variant="ghost" onClick={() => HandleDelete(task.id)}>
                Delete
              </Button>
            </TaskCard>
          ))}
        </TaskList>

  </AppWrapper>
      
  );
}
