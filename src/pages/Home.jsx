import Container from 'react-bootstrap/Container'
import Row from 'react-bootstrap/Row'
import Col from 'react-bootstrap/Col'
import CardItem from '../components/CardItem'

export default function Home() {
  const elementos = [
    { id: 1, title: 'Elemento 1', text: 'Descripción del elemento 1' },
    { id: 2, title: 'Elemento 2', text: 'Descripción del elemento 2' },
    { id: 3, title: 'Elemento 3', text: 'Descripción del elemento 3' },
  ]

  return (
    <Container className="py-5">
      <h2 className="text-center mb-4">Lista de elementos</h2>
      <Row className="g-4 justify-content-center">
        {elementos.map(el => (
          <Col key={el.id} xs={12} sm={6} md={4}>
            <CardItem title={el.title} text={el.text} />
          </Col>
        ))}
      </Row>
    </Container>
  )
}
