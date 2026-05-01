/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Shell } from './components/Layout';
import { Dashboard } from './views/Dashboard';
import { PatientProfile } from './views/PatientProfile';
import { PatientsList } from './views/PatientsList';
import { DiagnosticEngine } from './views/DiagnosticEngine';
import { ProtocolBuilder } from './views/ProtocolBuilder';

// Placeholder view
function Research() { return <div className="p-8"><h1 className="font-h1">Clinical Research</h1><p className="font-body-lg text-on-surface-variant">Coming soon...</p></div>; }

export default function App() {
  return (
    <Router>
      <Shell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<PatientsList />} />
          <Route path="/patients/:id" element={<PatientProfile />} />
          <Route path="/diagnostic" element={<DiagnosticEngine />} />
          <Route path="/protocol" element={<ProtocolBuilder />} />
          <Route path="/research" element={<Research />} />
        </Routes>
      </Shell>
    </Router>
  );
}


