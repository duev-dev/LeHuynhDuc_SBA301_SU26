import React from "react";
import { Card, Button } from "react-bootstrap";

const Orchis = ({ orchid }) => {
  return (
    <Card>
      <Card.Img variant="top" src={orchid.image} />
      <Card.Body>
        <Card.Title>{orchid.name}</Card.Title>
        <Card.Text>
          <strong>Color:</strong> {orchid.color} <br />
          <strong>Origin:</strong> {orchid.origin}
        </Card.Text>
        <Button variant="primary">Detail</Button>
      </Card.Body>
    </Card>
  );
};

export default Orchis;
