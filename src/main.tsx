import { createRoot } from 'react-dom/client';
import Landing from './app';
import Detail from './app/detail/page';
import { appPathname } from './paths';
import './web.css';
import './landing.css';

const path = appPathname();
const detail = /^\/detail\/([a-z0-9-]+)\/?$/.exec(path);
const root = createRoot(document.getElementById('root')!);
root.render(path === '/' ? <Landing/> : <Detail slug={detail?.[1] ?? ''}/>);
