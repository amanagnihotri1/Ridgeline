import '@mantine/core/styles.css';
import '@mantine/dates/styles.css';
import './App.css';
import { FieldGuide } from './pages/FieldGuide/FieldGuide';
import { DiscoveryHub } from './pages/DiscoveryHub/DiscoverHub';
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { ExpeditionDetail } from './pages/ExpeditionDetails/ExpeditionDetail';
import { Navbar } from './Component/layouts/Navbar';
import { Login } from './pages/Login/Login';
import { MyExpeditions } from './pages/MyExpeditions/MyExpeditions';
import { SavedTrails } from './pages/SavedTrails/SavedTrails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/trails" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/myexpeditions" element={<Navigate to="/trails/my-expeditions" replace />} />
        <Route path="/saved" element={<Navigate to="/trails/saved" replace />} />
        <Route path="/trails" element={<Navbar />}>
          <Route index element={<DiscoveryHub />} />
          <Route path="saved" element={<SavedTrails />} />
          <Route path="expeditions" element={<MyExpeditions mode="filter" />} />
          <Route path="my-expeditions" element={<MyExpeditions mode="member" />} />
          <Route path=":trekName" element={<FieldGuide />} />
          <Route path=":trekName/join" element={<ExpeditionDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
