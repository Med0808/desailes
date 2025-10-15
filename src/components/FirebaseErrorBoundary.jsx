import React from 'react';

const FirebaseErrorBoundary = ({ children, fallback }) => {
  const [hasError, setHasError] = React.useState(false);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    const handleError = (error) => {
      console.error('Firebase Error:', error);
      setHasError(true);
      setError(error);
    };

    // Listen for unhandled promise rejections (Firebase errors)
    window.addEventListener('unhandledrejection', handleError);
    
    return () => {
      window.removeEventListener('unhandledrejection', handleError);
    };
  }, []);

  if (hasError) {
    return fallback || (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 max-w-md">
            <h3 className="font-bold">Erreur de connexion Firebase</h3>
            <p className="text-sm">
              Impossible de se connecter à la base de données. Vérifiez votre connexion internet et réessayez.
            </p>
            {error && (
              <details className="mt-2 text-xs">
                <summary>Détails de l'erreur</summary>
                <pre className="mt-1 text-left">{error.message}</pre>
              </details>
            )}
          </div>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return children;
};

export default FirebaseErrorBoundary;
