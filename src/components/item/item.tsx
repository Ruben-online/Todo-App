import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import './item.scss';

function Item() {
  return (
    <Card>
      <Card.Body>
        <Card.Title><strong>Meta 1</strong></Card.Title>

        <Card.Text>
          <strong>Descripción</strong>
        </Card.Text>
        <Card.Text>
          Descripción 1
        </Card.Text>

        <Card.Text>
          <strong>Fecha de vencimiento</strong>
        </Card.Text>
        <Card.Text>
          15/05/2026
        </Card.Text>

        <Button variant="info">Eliminar</Button>
      </Card.Body>
    </Card>
  );
}

export default Item;