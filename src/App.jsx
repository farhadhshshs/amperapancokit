import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { Navbar, Nav, Container, Row, Col, Card, Button, Offcanvas } from "react-bootstrap";

// ================= DATA =================
const members = Array.from({ length: 22 }, (_, i) => ({
  id: i + 1,
  name: `Anggota ${i + 1}`,
  role: "Atlet Panco",
  photo: `https://via.placeholder.com/300x300?text=Anggota+${i + 1}`
}));

const achievements = [
  "Juara 1 Turnamen Panco Jakarta",
  "Juara 2 Panco Antar Komunitas Nasional",
  "Best Team Spirit Award",
  "Komunitas Panco Teraktif 2024"
];

// ================= COMPONENT =================
export default function AmperaPancoKit() {
  const [page, setPage] = useState(1);
  const [show, setShow] = useState(false);

  return (
    <>
      {/* NAVBAR */}
      <Navbar bg="dark" variant="dark" expand={false} className="px-3">
        <Navbar.Brand href="#">AmperaPancoKit</Navbar.Brand>
        <Navbar.Toggle onClick={() => setShow(true)} />
      </Navbar>

      {/* SIDEBAR / BURGER */}
      <Offcanvas show={show} onHide={() => setShow(false)} backdrop>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Menu</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Nav className="flex-column">
            <Nav.Link onClick={() => { setPage(1); setShow(false); }}>Komunitas</Nav.Link>
            <Nav.Link onClick={() => { setPage(2); setShow(false); }}>Anggota</Nav.Link>
            <Nav.Link onClick={() => { setPage(3); setShow(false); }}>Prestasi</Nav.Link>
          </Nav>
        </Offcanvas.Body>
      </Offcanvas>

      {/* CONTENT */}
      <Container className="my-4">
        {page === 1 && <Komunitas />}
        {page === 2 && <Anggota />}
        {page === 3 && <Prestasi />}
      </Container>
    </>
  );
}

// ================= PAGES =================
function Komunitas() {
  return (
    <Row>
      <Col>
        <h1 className="fw-bold">Komunitas Ampera Panco Kit</h1>
        <p className="mt-3">
          AmperaPancoKit adalah komunitas olahraga panco yang berfokus pada
          kekuatan, solidaritas, dan prestasi. Kami rutin mengadakan latihan,
          sparring, dan mengikuti turnamen tingkat daerah hingga nasional.
        </p>
        <p>
          Komunitas ini terbuka untuk semua kalangan yang ingin berkembang
          bersama dan menjunjung tinggi sportivitas.
        </p>
      </Col>
    </Row>
  );
}

function Anggota() {
  return (
    <>
      <h1 className="fw-bold mb-4">Daftar Anggota</h1>
      <Row>
        {members.map(member => (
          <Col md={3} sm={6} xs={12} key={member.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img variant="top" src={member.photo} />
              <Card.Body className="text-center">
                <Card.Title>{member.name}</Card.Title>
                <Card.Text>{member.role}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
}

function Prestasi() {
  return (
    <Row>
      <Col md={8}>
        <h1 className="fw-bold mb-3">Prestasi Komunitas</h1>
        <ul className="list-group">
          {achievements.map((item, index) => (
            <li key={index} className="list-group-item">{item}</li>
          ))}
        </ul>
      </Col>
    </Row>
  );
}
