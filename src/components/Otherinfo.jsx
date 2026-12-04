import React from 'react';

import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router';

function FrequentlyAsked() {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/home');
  };

  return (
    <div>
      <h2>Frequently Asked Questions</h2>
      <Button onClick={handleClick}>Back to Home</Button>
    </div>
  );
}

export default FrequentlyAsked;
