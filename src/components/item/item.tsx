import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './item.scss';
import type { Task } from '../../store/taskStore';
import type { Goal } from '../../store/goalStore';
import { useTaskStore } from '../../store/taskStore';
import { useGoalStore } from '../../store/goalStore';
import { useMenuStore } from '../../store/menuStore';
import type React from 'react';

function Item(props:Task|Goal){
  const removeTask=useTaskStore((state)=>state.removeTask);
  const removeGoal=useGoalStore((state)=>state.removeGoal);
  const active=useMenuStore((state)=>state.menu.active);

  const handleRemove=(e:React.MouseEvent<HTMLButtonElement>)=>{
    e.stopPropagation();
    if(active==="tasks") removeTask(props.id);
    else removeGoal(props.id);
  };

  return(
    <Card>
      <Card.Body>
        <Card.Title><strong>{props.name}</strong></Card.Title>

        <Card.Text><strong>Descripción</strong></Card.Text>
        <Card.Text>{props.description}</Card.Text>

        <Card.Text><strong>Fecha de vencimiento</strong></Card.Text>
        <Card.Text>{props.dueDate}</Card.Text>

        <Button variant="info" onClick={handleRemove}>Eliminar</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;