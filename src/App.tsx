import './App.scss';
import Menu from './components/menu/menu';
import Item from './components/item/item';
import FormTaskAndGoal from './components/form/form';
import AddingMobileButton from './components/addingmobilebutton/addingmobilebutton';

import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';

import { useTaskStore } from './store/taskStore';
import { useGoalStore } from './store/goalStore';
import { useMenuStore } from './store/menuStore';

import { useEffect } from 'react';

function App() {
  const tasks = useTaskStore((state) => state.tasks);
  const goals = useGoalStore((state) => state.goals);
  const activeMenu = useMenuStore((state) => state.menu.active);

  useEffect(() => {
    useTaskStore.getState().loadTasks();
    useGoalStore.getState().loadGoals();
    useMenuStore.getState().setActive("tasks");
  }, []);

  return (
    <>
      <Menu />

      <Container fluid>
        <Row>
          <Col md={4} className="d-none d-md-block">
            <FormTaskAndGoal />
          </Col>

          <Col md={8} className="scrolling">
            {activeMenu === "tasks" &&
              tasks.map((task) => (
                <Item key={task._id} {...task} />
              ))}

            {activeMenu === "goals" &&
              goals.map((goal) => (
                <Item key={goal._id} {...goal} />
              ))}
          </Col>
        </Row>
      </Container>

      <div className="d-md-none overlapping-div">
        <AddingMobileButton />
      </div>
    </>
  );
}

export default App;