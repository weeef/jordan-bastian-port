import React from 'react';
import ReactDOM from 'react-dom/client';
import { Analytics } from "@vercel/analytics/react";
import HabitCaseStudy from './HabitCaseStudy.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HabitCaseStudy />
    <Analytics />
  </React.StrictMode>,
);
