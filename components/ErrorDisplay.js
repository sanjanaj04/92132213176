// src/components/ErrorDisplay.js
import React from 'react';
import { Alert } from '@mui/material';

function ErrorDisplay({ message }) {
  if (!message) return null;
  return <Alert severity="error" sx={{ mt: 2 }}>{message}</Alert>;
}

export default ErrorDisplay;
