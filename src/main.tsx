import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import {installNativeApiInterceptor} from './utils/nativeApiFallback';

installNativeApiInterceptor();

createRoot(document.getElementById('root')!).render(<App />);
