import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './item.scss';

import { useTaskStore } from '../../store/taskStore';
import { useGoalStore } from '../../store/goalStore';
import { useMenuStore } from '../../store/menuStore';

function Item(props: any) {
  const removeTask = useTaskStore((state) => state.removeTask);
  const removeGoal = useGoalStore((state) => state.removeGoal);
  const active = useMenuStore((state) => state.menu.active);

  const id = props._id;

  const handleRemove = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();

    if (active === "tasks") {
      await removeTask(id);
    } else {
      await removeGoal(id);
    }
  };

  return (
    <Card>
      <Card.Body>
        <Card.Title>
          <strong>{props.name}</strong>
        </Card.Title>

        <Card.Text>
          <strong>Descripción</strong>
        </Card.Text>
        <Card.Text>{props.description}</Card.Text>

        <Card.Text>
          <strong>Fecha de vencimiento</strong>
        </Card.Text>

        <Card.Text>
          {props.duedate
            ? new Date(props.duedate).toLocaleDateString("es-ES", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
              })
            : ""}
        </Card.Text>

        <Button variant="info" onClick={handleRemove}>
          Eliminar
        </Button>
      </Card.Body>
    </Card>
  );
}

export default Item;