import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Button from 'react-bootstrap/Button';
import Carousel from 'react-bootstrap/Carousel';
import { Col, Row } from 'react-bootstrap';
import Card from 'react-bootstrap/Card';

function Home() {
  return (
    <div>
      {/* Navigation */}
      <Navbar expand="lg" className="bg-body-tertiary">
        <Container>
          <Navbar.Brand className="fw-bold fs-4" href="#home">SKY Bakes</Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto mx-auto gap-3 fw-bold">
              <Nav.Link href="#home">Home</Nav.Link>
              <Nav.Link href="#link">menu</Nav.Link>
              <Nav.Link href="#link">About us</Nav.Link>
              <Nav.Link href="#link">contact us</Nav.Link>
            </Nav>
            <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className="text-white rounded-5">Ordernow</Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {/* Hero Section */}
      <Carousel controls={false} indicators={false}>
        <Carousel.Item className="position-relative">
          <img src="https://images.unsplash.com/photo-1557925923-cd4648e211a0?auto=format&fit=crop&w=1600&q=80"
            alt="Simple cakes and pastries on clean brown wooden background"
            className="w-100"
            style={{ height: "650px", objectFit: "cover" }} />
          <Carousel.Caption
            className="d-flex justify-content-center align-items-center"
            style={{
              top: 0,
              bottom: 0
            }}
          >
            <div
              className="shadow p-4 rounded text-center"
              style={{
                backgroundColor: "#EBE4DC",
                width: "350px"
              }}
            >
              <h3 className="fw-bold" style={{ color: "#6E432E" }}>
                Freshly Baked Goods,<br />Just for you
              </h3>

              <p style={{ color: "#6E432E" }}>
                The best quality ingredients, made with love and care.
              </p>

              <Button
                style={{
                  backgroundColor: "#6E432E",
                  width: "150px",
                  border: "none"
                }}
                className="text-white rounded-5"
              >
                Order Now
              </Button>
            </div>
          </Carousel.Caption>

        </Carousel.Item>
      </Carousel>
      {/* card section */}
      <div>
        <Container className='text-center mt-5'>
          <h2 className='fw-bold' style={{ color: '#6E432E' }}>Why choose us?.</h2>
          <p style={{ color: '#A89F93', width: '70%', margin: '0 auto' }}>We use only the finest ingredients, sourced locally and sustainably. Our bakers are passionate about creating delicious, high-quality baked goods that bring joy to every bite.</p>
          <Row className='mt-5 mx-auto'>
            <Col>
              <Card style={{ width: '18rem', }}>
                <img src="https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&w=600&q=80"
                  alt="Red velvet cake slice with visible cream cheese layers"
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>Triple layer cake</Card.Title>
                  <Card.Text>
                    Our triple layer cake is made with the finest ingredients and is perfect for any celebration.
                  </Card.Text>
                  <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className='rounded-5' >visit shop</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card style={{ width: '18rem', }}>
                <img src="https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80"
                  alt="Chocolate lava cake with molten chocolate center"
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>Choco lava Cake</Card.Title>
                  <Card.Text>
                    Our choco lava cake is made with the finest ingredients and is perfect for any celebration.
                  </Card.Text>
                  <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className='rounded-5' >visit shop</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card style={{ width: '18rem', }}>
                <img src="https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=600&q=80"
                  alt="Classic Black Forest cake with chocolate layers, whipped cream and cherries"
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>blackforest cake</Card.Title>
                  <Card.Text>
                    Our blackforest cake is made with the finest ingredients and is perfect for any celebration.
                  </Card.Text>
                  <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className='rounded-5' >visit shop</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card style={{ width: '18rem', }}>
                <img src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&w=600&q=80"
                  alt="Rich red velvet cake with deep red sponge and cream cheese frosting"
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }} />
                <Card.Body>
                  <Card.Title>Red velvet cake</Card.Title>
                  <Card.Text>
                    Our red velvet cake is made with the finest ingredients and is perfect for any celebration.
                  </Card.Text>
                  <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className='rounded-5' >visit shop</Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </div>
      {/* visit us today */}
      <div style={{ backgroundColor: '#EDE7DA' }} className='mt-5 p-5'>
        <Container >
          <Row>
            <Col md={6} className=' align-self-center'>
              <h2 className='fw-bold' style={{ color: '#6E432E' }}>Visit us today</h2>
              <p className='mb-4' style={{ color: '#6E432E' }}>Come and experience the joy of our freshly baked goods in person!</p>
              <p className='mt-4 mb-4' style={{ color: '#6E432E' }}>We’re open seven days a week, from 8 AM to 8 PM, welcoming you to enjoy the warmth and aroma of our freshly baked goods. Come visit us and experience the joy of treats made with love and the finest ingredients</p>
              <Button style={{ backgroundColor: '#6E432E', width: '150px', border: 'none' }} className='rounded-5' >visit shop</Button>
            </Col>
            <Col md={6}>
              <img className="me-4 img-fluid rounded shadow"
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
                alt="Chocolate cake on dark background"
                style={{ width: "400px", height: "300px", objectFit: "cover" }} />
              <img src="https://placehold.co/200x300" alt='hero' />
            </Col>
          </Row>
        </Container>
      </div>
      {/* Gallery */}
      <div className="mt-5">
        <Container>

          {/* Top Image Row */}
          <Row className="mt-5 g-4 mb-4">
            <Col md={3}>
              <img
                src="https://placehold.co/300x350"
                alt="gallery"
                className="img-fluid rounded shadow-sm"
              />
            </Col>

            <Col md={3}>
              <img
                src="https://placehold.co/300x350"
                alt="gallery"
                className="img-fluid rounded shadow-sm"
              />
            </Col>

            <Col md={6}>
              <img
                src="https://placehold.co/600x350"
                alt="gallery"
                className="img-fluid rounded shadow-sm"
              />
            </Col>
          </Row>

          {/* Bottom Content Row */}
          <Row className="g-4 align-items-stretch mb-5">

            {/* Left Image */}
            <Col md={3}>
              <img
                src="https://placehold.co/300x200"
                alt="gallery"
                className="img-fluid rounded shadow-sm h-100"
                style={{ objectFit: "cover" }}
              />
            </Col>

            {/* Center Card */}
            <Col md={6}>
              <div
                className="shadow p-4 rounded h-100"
                style={{ backgroundColor: "#FFF8F2" }}
              >
                <h5 className="fw-bold mb-3" style={{ color: "#6E432E" }}>
                  Our Gallery
                </h5>
                <p style={{ color: "#8B7E74", lineHeight: "1.7" }}>
                  Take your time exploring our lovingly baked cakes and pastries,
                  made fresh daily using traditional recipes and premium ingredients.
                  Whether you're celebrating a milestone or simply treating yourself,
                  our creations are crafted to make every bite comforting and memorable.
                </p>
              </div>
            </Col>

            {/* Right Card */}
            <Col md={3}>
              <div
                className="shadow p-4 rounded h-100"
                style={{ backgroundColor: "#FFF8F2" }}
              >
                <h5 className="fw-bold mb-3" style={{ color: "#6E432E" }}>
                  Our Specials
                </h5>
                <p style={{ color: "#8B7E74", lineHeight: "1.7" }}>
                  Our special cakes are crafted with premium ingredients,
                  perfect for birthdays and celebrations.
                </p>
              </div>
            </Col>

          </Row>

        </Container>
      </div>

    </div>
  )
}

export default Home
