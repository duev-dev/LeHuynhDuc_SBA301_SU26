import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { MyProfile } from "./components/MyProfile";
import Orchis from "./components/Orchis";
import Header from "./components/Header";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import "./App.css";
import { user } from "./data/DataStudent";
import { orchids } from "./data/DataOrchis";
import { banners } from "./data/BannerData";
function App() {
  return (
    <>
      <Header />
      <Container className="mt-4">
        <Carousel className="mb-5">
          {banners.map((img, idx) => (
            <Carousel.Item key={idx}>
              <img
                className="d-block w-100"
                src={img}
                alt={`Slide ${idx + 1}`}
                style={{ height: "400px", objectFit: "cover" }}
              />
              <Carousel.Caption>
                <h3>Slide {idx + 1}</h3>
                <p>Discover our beautiful collection of orchids.</p>
              </Carousel.Caption>
            </Carousel.Item>
          ))}
        </Carousel>

        <h1 className="text-center mb-4" style={{ color: "black" }}>
          List of Orchids
        </h1>
        <Row className="mb-5">
          {orchids.map((orchid) => (
            <Col md={3} key={orchid.id} className="mb-4">
              <Orchis orchid={orchid} />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
}

export default App;
