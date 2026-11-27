import React, { lazy } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';

// Route-level code splitting
const HomePage        = lazy(() => import('./pages/HomePage'));
const AboutPage       = lazy(() => import('./pages/AboutPage'));
const SkillsPage      = lazy(() => import('./pages/SkillsPage'));
const ProjectsPage    = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const EducationPage   = lazy(() => import('./pages/EducationPage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const ContactPage     = lazy(() => import('./pages/ContactPage'));
const NotFoundPage    = lazy(() => import('./pages/NotFoundPage'));

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true,                element: <HomePage /> },
      { path: 'about',              element: <AboutPage /> },
      { path: 'skills',             element: <SkillsPage /> },
      { path: 'projects',           element: <ProjectsPage /> },
      { path: 'projects/:slug',     element: <ProjectDetailPage /> },
      { path: 'education',          element: <EducationPage /> },
      { path: 'certifications',     element: <CertificationsPage /> },
      { path: 'contact',            element: <ContactPage /> },
      { path: '*',                  element: <NotFoundPage /> },
    ],
  },
]);

const App: React.FC = () => <RouterProvider router={router} />;

export default App;
