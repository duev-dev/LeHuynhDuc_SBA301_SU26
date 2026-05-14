import React from "react";
import { Card } from "react-bootstrap";

export const MyProfile = ({ user }) => {
  return (
    <Card>
      <Card.Img variant="top" src={user.avatar} />
      <Card.Body>
        <Card.Title>{user.name}</Card.Title>
        <Card.Text>
          <strong>Job:</strong> {user.job}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};
