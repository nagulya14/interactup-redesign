import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { EcosystemPage } from './pages/EcosystemPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { StudentsPage } from './pages/StudentsPage';
import { CorporatePage } from './pages/CorporatePage';
import { EntrepreneurshipPage } from './pages/EntrepreneurshipPage';
import { GlobalPage } from './pages/GlobalPage';
import { InitiativesPage } from './pages/InitiativesPage';
import { CompetitionsPage } from './pages/CompetitionsPage';
import { ImmersionPage } from './pages/ImmersionPage';
import { CommunityPage } from './pages/CommunityPage';
import { ArenaPage } from './pages/ArenaPage';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ecosystem" element={<EcosystemPage />} />
            <Route path="/opportunities" element={<OpportunitiesPage />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/colleges" element={<ImmersionPage />} />
            <Route path="/corporate" element={<CorporatePage />} />
            <Route path="/entrepreneurship" element={<EntrepreneurshipPage />} />
            <Route path="/global" element={<GlobalPage />} />
            <Route path="/about" element={<CommunityPage />} />
            <Route path="/arena" element={<ArenaPage />} />
            {/* Preserved aliases for earlier navigation links */}
            <Route path="/initiatives" element={<InitiativesPage />} />
            <Route path="/competitions" element={<CompetitionsPage />} />
            <Route path="/immersion" element={<ImmersionPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
