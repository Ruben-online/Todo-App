import './App.scss'
import Menu from './components/menu/menu'
import Item from './components/item/item'
import FormTaskAndGoal from './components/form/form'
import AddingMobileButton from './components/addingmobilebutton/addingmobilebutton'

import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import Container from 'react-bootstrap/Container'

function App() {
  return (
    <>
      <Menu />

      <Container fluid>
        <Row>
          
          <Col md={4} className="d-none d-md-block">
            <FormTaskAndGoal />
          </Col>

          <Col md={8} className="scrolling">
            <Item />
            <Item />
            <Item />
          </Col>

        </Row>
      </Container>

      <div className="d-md-none overlapping-div">
        <AddingMobileButton />
      </div>
    </>
  )
}

export default App