import Card from 'react-bootstrap/Card'
import Button from 'react-bootstrap/Button'

export default function CardItem({ title, text, image }) {
  return (
    <Card style={{ width: '18rem' }} className="shadow-sm">
      {image && <Card.Img variant="top" src={image} alt={title} />}
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{text}</Card.Text>
        <Button variant="primary">Ver más</Button>
      </Card.Body>
    </Card>
  )
}
