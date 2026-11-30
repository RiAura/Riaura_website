import { createRoot } from 'react-dom/client';
import { SiteNavigation } from './navigation';
import './web.css';
import './landing.css';

const root = createRoot(document.getElementById('root')!);
root.render(<SiteNavigation/>);
