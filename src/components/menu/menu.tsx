import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

import { useMenuStore } from '../../store/menuStore';

function Menu() {
  const active = useMenuStore((state) => state.menu.active);
  const setActive = useMenuStore((state) => state.setActive);

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg">
      <Container>
        <Navbar.Brand href="#">React-Bootstrap</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav
            className="me-auto"
            activeKey={active}
            onSelect={(selectedKey) => {
              if (selectedKey) setActive(selectedKey);
            }}
          >
            <Nav.Link eventKey="tasks">Tareas</Nav.Link>
            <Nav.Link eventKey="goals">Metas</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Menu;