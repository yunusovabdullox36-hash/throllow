import * as React from 'react';
import * as ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store.js';
import './index.css';
import App from './App.jsx';
import AboutPage from './pages/AboutPage.jsx';
import BlogPage from './pages/BlogPage.jsx';
import BlogSinglePage from './pages/BlogSinglePage.jsx';
import ChangelogPage from './pages/ChangelogPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import HomePage from './pages/HomePage.jsx';
import LicensesPage from './pages/LicensesPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import PricingPage from './pages/PricingPage.jsx';
import ProjectPage from './pages/ProjectPage.jsx';
import ProjectSinglePage from './pages/ProjectSinglePage.jsx';
import ProtectedPage from './pages/ProtectedPage.jsx';
import ServicesPage from './pages/ServicesPage.jsx';
import ServiceSinglePage from './pages/ServiceSinglePage.jsx';
import StyleGuidePage from './pages/StyleGuidePage.jsx';
import TeamPage from './pages/TeamPage.jsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'style-guide', element: <StyleGuidePage /> },
      { path: 'services', element: <ServicesPage /> },
      { path: 'service/:id', element: <ServiceSinglePage /> },
      { path: 'project', element: <ProjectPage /> },
      { path: 'project/:id', element: <ProjectSinglePage /> },
      { path: 'blog', element: <BlogPage /> },
      { path: 'blog-single', element: <BlogSinglePage /> },
      { path: 'team', element: <TeamPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: 'pricing', element: <PricingPage /> },
      { path: '404', element: <NotFoundPage /> },
      { path: 'changelog', element: <ChangelogPage /> },
      { path: 'licenses', element: <LicensesPage /> },
      { path: 'protected', element: <ProtectedPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>,
);
