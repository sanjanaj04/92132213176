// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import ShortenerForm from './components/ShortenerForm';
import ShortenedUrl from './components/ShortenedUrl';

export default function App() {
  return (
    <>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<ShortenerForm />} />
          <Route path="/:code" element={<ShortenedUrl />} />
        </Routes>
      </Router>
    </>
  );
}
