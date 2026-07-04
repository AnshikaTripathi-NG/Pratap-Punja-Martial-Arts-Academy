import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-cream">
      <div className="text-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-8xl font-extrabold text-royal-blue mb-4">404</h1>
          <p className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</p>
          <p className="text-gray-500 mb-8 max-w-md mx-auto">
            The page you are looking for does not exist or has been moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-4 bg-saffron text-white font-bold rounded-lg hover:bg-saffron-dark transition-colors"
          >
            Back to Home
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
