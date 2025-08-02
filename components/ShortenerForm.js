// src/components/ShortenerForm.js
import React, { useState } from 'react';
import axios from 'axios';
import ErrorDisplay from './ErrorDisplay';
import { Container, TextField, Button, Typography, Box, Paper } from '@mui/material';

function ShortenerForm() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');

    if (!longUrl) {
      setError('Please enter a valid URL');
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/urls/shorten', { longUrl });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      setError(err.response?.data?.message || 'Server error');
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h4" align="center" gutterBottom>
          URL Shortener
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            label="Enter Long URL"
            variant="outlined"
            fullWidth
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
          />
          <Button type="submit" variant="contained" color="primary" size="large">
            Shorten URL
          </Button>
        </Box>

        {shortUrl && (
          <Typography variant="body1" sx={{ mt: 3, wordWrap: 'break-word' }}>
            Short URL: <a href={shortUrl}>{shortUrl}</a>
          </Typography>
        )}
        <ErrorDisplay message={error} />
      </Paper>
    </Container>
  );
}

export default ShortenerForm;
