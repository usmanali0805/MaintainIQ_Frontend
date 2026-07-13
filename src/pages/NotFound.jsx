import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="min-h-screen bg-base flex items-center justify-center text-center px-4">
    <div>
      <p className="font-mono text-accent text-sm mb-2">404</p>
      <h1 className="font-display font-bold text-2xl text-ink mb-3">Page not found</h1>
      <Link to="/" className="text-accent text-sm hover:underline">← Back to home</Link>
    </div>
  </div>
);

export default NotFound;
