import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import './form.scss';
import { useTaskStore } from '../../store/taskStore';
import { useGoalStore } from '../../store/goalStore';
import { useMenuStore } from '../../store/menuStore';
import { useRef } from 'react';

function FormTaskAndGoal() {

  const createTask = useTaskStore((state) => state.createTask);
  const createGoal = useGoalStore((state) => state.createGoal);
  const active = useMenuStore((state) => state.menu.active);

  const inputRefName = useRef<HTMLInputElement>(null);
  const inputRefDescription = useRef<HTMLInputElement>(null);
  const inputRefDate = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const name = inputRefName.current?.value || "";
    const description = inputRefDescription.current?.value || "";
    const dueDate = inputRefDate.current?.value || "";

    if (!name || !description || !dueDate) return;

    const newItem = {
      name,
      description,
      dueDate
    };

    if (active === "tasks") {
      await createTask(newItem);
    } else {
      await createGoal(newItem);
    }

    if (inputRefName.current) inputRefName.current.value = "";
    if (inputRefDescription.current) inputRefDescription.current.value = "";
    if (inputRefDate.current) inputRefDate.current.value = "";
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control type="text" ref={inputRefName} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Descripción</Form.Label>
        <Form.Control type="text" ref={inputRefDescription} />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Fecha</Form.Label>
        <Form.Control type="date" ref={inputRefDate} />
      </Form.Group>

      <Button type="submit">
        Agregar
      </Button>
    </Form>
  );
}

export default FormTaskAndGoal;