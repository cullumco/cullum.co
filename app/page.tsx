import { Home } from './components/Home';
import { HowIHelp } from './components/HowIHelp';
import { Work } from './components/Work';
import { Footer } from './components/Footer';
import { Navigation } from './components/Navigation';

export default function Page() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <Home />
        <HowIHelp />
        <Work />
      </main>
      <Footer />
    </>
  );
}
