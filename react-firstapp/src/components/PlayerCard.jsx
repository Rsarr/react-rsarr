
import React from 'react'
import Card from 'react-bootstrap/Card';
import PropTypes from 'prop-types';


const cardSTyle = {
  width: '18rem',
  margin: '1rem',
  boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: '10px',
}

const PlayerCard = ({name, team, nationality, jerseyNumber, age, imageUrl}) => {
  return (
    <Card style={cardSTyle}>
      <Card.Img variant='top' src={imageUrl} alt={name} style={{ height: '250px', objectFit: 'cover' }} />
      <Card.Body>
        <Card.Title>{name}</Card.Title>
        <Card.Text>
          <strong>Team:</strong> {team} <br />
          <strong>Nationality:</strong> {nationality} <br />
          <strong>Jersey Number:</strong> {jerseyNumber} <br />
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  )
}

PlayerCard.defaultProps = {
  name: 'Unknown Player',
  team: 'Unknown Team',
  nationality: 'Unknown',
  jerseyNumber: 0,
  age: 0,
  imageUrl: 'https://via.placeholder.com/150'
};

PlayerCard.propTypes = {
  name: PropTypes.string,
  team: PropTypes.string,
  nationality: PropTypes.string,
  jerseyNumber: PropTypes.number,
  age: PropTypes.number,
  imageUrl: PropTypes.string
};

export default PlayerCard
