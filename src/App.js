import "bootstrap/dist/css/bootstrap.min.css";
import photo1 from "./assests/photo1.jpeg";
import photo2 from "./assests/photo2.jpeg";
import photo3 from "./assests/photo3.jpeg";
import "./style.css";
// Import React
import React from "react";

// Import Bootstrap components that we will use
import { Container, Navbar, Nav, Card, Button, Form } from "react-bootstrap";

// Our main component
function App() {
  return (
    // React Fragment <> </> — lets us group elements without adding extra divs
    <>
      {/* Navbar Section */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand href="#home">Welcome!</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      {/* Main Content */}
      <div className="App" style={{ padding: "20px" }}>
        {/* Heading */}
        <h1 className="text-center mt-4 mb-4">Welcome</h1>

        {/* Cards Section */}
        <Container className="d-flex justify-content-around flex-wrap">
          {/* Card 1 */}
          <Card style={{ width: "18rem", margin: "10px" }}>
            <Card.Img variant="top" src={photo1} />
            <Card.Body>
              <Card.Title>Rainbow Ripples</Card.Title>
              <Card.Text>
                Raindrops ripple across a puddle, transforming reflections of
                vibrant colors into a swirling, dreamlike abstract art.
              </Card.Text>
              <Button className="button-center" variant="primary">
                Learn More
              </Button>
            </Card.Body>
          </Card>

          {/* Card 2 */}
          <Card style={{ width: "18rem", margin: "10px" }}>
            <Card.Img variant="top" src={photo2} />
            <Card.Body>
              <Card.Title>Vein of Life</Card.Title>
              <Card.Text>
                Dewdrops glisten on a vibrant green leaf, tracing its delicate
                veins — nature’s quiet artistry in perfect harmony.
              </Card.Text>
              <Button className="button-center" variant="success">
                Click Me
              </Button>
            </Card.Body>
          </Card>

          {/* Card 3 */}
          <Card style={{ width: "18rem", margin: "10px" }}>
            <Card.Img variant="top" src={photo3} />
            <Card.Body>
              <Card.Title>Silhouette on Fire</Card.Title>
              <Card.Text>
                A lone paddleboarder glides across water ablaze with sunset hues
                — a quiet moment painted in fire, gold, and rainbow reflections.
              </Card.Text>
              <Button className="button-center" variant="warning">
                Discover
              </Button>
            </Card.Body>
          </Card>
        </Container>

        {/* Form Section */}
        <Container className="mt-5">
          <h2 className="text-center mb-3">Contact</h2>
          <Form>
            {/* Name input */}
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Name</Form.Label>
              <Form.Control type="text" placeholder="Enter your name" />
            </Form.Group>

            {/* Email input */}
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter your email" />
            </Form.Group>

            {/* Message input */}
            <Form.Group className="mb-3" controlId="formMessage">
              <Form.Label>Message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Write your message here..."
              />
            </Form.Group>

            {/* Submit button */}
            <Button variant="primary" type="submit">
              Submit
            </Button>
          </Form>
        </Container>
      </div>
    </>
  );
}

// Export App so index.js can render it
export default App;
