import { useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'

export default function App() {
  const [page, setPage] = useState('home')

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <Navbar bg="light" className="justify-content-center">
        <Nav variant="tabs" activeKey={page}>
          <Nav.Item>
            <Nav.Link eventKey="home" onClick={() => setPage('home')}>
              Inicio
            </Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link eventKey="about" onClick={() => setPage('about')}>
              Acerca de
            </Nav.Link>
          </Nav.Item>
        </Nav>
      </Navbar>

      <Container className="flex-grow-1 py-4">
        {page === 'home' && <Home />}
        {page === 'about' && <About />}
      </Container>

      <Footer />
    </div>
  )
}
