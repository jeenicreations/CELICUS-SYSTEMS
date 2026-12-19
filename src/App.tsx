import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AIVisualizer } from './components/AIVisualizer';
import { LiftCatalog } from './components/LiftCatalog';
import { BrandsAndAbout } from './components/BrandsAndAbout';
import { ContactFooter } from './components/ContactFooter';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ApiSettingsModal } from './components/ApiSettingsModal';
import {
  checkServerKeyStatus,
  type GeminiImageModel,
  getSavedApiKey,
  getSavedModel,
} from './lib/gemini';

export function App() {
  const [apiKey, setApiKey] = useState<string>(() => getSavedApiKey());
  const [model, setModel] = useState<GeminiImageModel>(() => getSavedModel());
  const [serverConfigured, setServerConfigured] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [externalLiftId, setExternalLiftId] = useState<string | null>(null);

  useEffect(() => {
    void checkServerKeyStatus().then(setServerConfigured);
  }, []);

  const handleVisualizeLiftFromCatalog = (liftId: string) => {
    setExternalLiftId(liftId);
    const section = document.getElementById('ai-visualizer');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      <Navbar
        onOpenSettings={() => setSettingsOpen(true)}
        hasApiKey={Boolean(apiKey || serverConfigured)}
      />

      <main>
        <HeroSection />

        <AIVisualizer
          apiKey={apiKey}
          model={model}
          serverConfigured={serverConfigured}
          externalLiftId={externalLiftId}
          onClearExternalLift={() => setExternalLiftId(null)}
          onOpenSettings={() => setSettingsOpen(true)}
        />

        <LiftCatalog onVisualizeLift={handleVisualizeLiftFromCatalog} />

        <BrandsAndAbout />

        <ContactFooter />
      </main>

      <FloatingWhatsApp />

      <ApiSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        serverConfigured={serverConfigured}
        onSaved={(nextKey, nextModel) => {
          setApiKey(nextKey);
          setModel(nextModel);
        }}
      />
    </div>
  );
}

export default App;
