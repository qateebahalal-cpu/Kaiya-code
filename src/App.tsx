import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ProductivityPage } from './pages/ProductivityPage';
import { SettingsPage } from './pages/SettingsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { LabsPage } from './pages/LabsPage';
import { DataModelerPage } from './pages/DataModelerPage';
import { CommunityPage } from './pages/CommunityPage';
import { CodeEditorPage } from './pages/CodeEditorPage';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="productivity" element={<ProductivityPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="editor" element={<CodeEditorPage />} />
          <Route path="community" element={<CommunityPage />} />
          <Route path="labs" element={<LabsPage />} />
          <Route path="modeler" element={<DataModelerPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

