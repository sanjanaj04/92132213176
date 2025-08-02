// src/components/ShortenedUrl.js
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Container, CircularProgress } from '@mui/material';

function ShortenedUrl() {
  const { code } = useParams();

  useEffect(() => {
    const redirect = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/urls/${code}`);
        window.location.href = res.data.longUrl;
      } catch (err) {
        alert('Short URL not found or expired');
      }
    };
    redirect();
  }, [code]);

  return (
    <Container sx={{ mt: 8, textAlign: 'center' }}>
      <Typography variant="h5" gutterBottom>Redirecting...</Typography>
      <CircularProgress />
    </Container>
  );
}

export default ShortenedUrl;
