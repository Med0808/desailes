import { useState } from 'react';

const ImageTest = () => {
  const [imageErrors, setImageErrors] = useState({});

  const productImages = [
    { name: 'T-shirt blanc', path: '/white-tshirt.jpg.webp' },
    { name: 'T-shirt blanc 2', path: '/white-tshirt2.jpg.webp' },
    { name: 'T-shirt noir', path: '/black-tshirt.jpg.webp' },
    { name: 'T-shirt noir 2', path: '/black-tshirt2.jpg.webp' },
    { name: 'T-shirt gris', path: '/grey-tshirt.jpg.webp' },
    { name: 'T-shirt gris 2', path: '/grey-tshirt2.jpg.webp' },
    { name: 'T-shirt bleu', path: '/blue-tshirt.jpg.webp' },
    { name: 'T-shirt bleu 2', path: '/blue-tshirt2.jpg.webp' },
  ];

  const handleImageError = (imagePath) => {
    setImageErrors(prev => ({ ...prev, [imagePath]: true }));
  };

  const handleImageLoad = (imagePath) => {
    setImageErrors(prev => ({ ...prev, [imagePath]: false }));
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Test des Images Produits</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {productImages.map((image, index) => (
          <div key={index} className="border rounded-lg p-4 text-center">
            <div className="aspect-square bg-gray-100 rounded-lg mb-2 flex items-center justify-center">
              {imageErrors[image.path] ? (
                <div className="text-red-500 text-sm">
                  ❌ Erreur de chargement
                </div>
              ) : (
                <img
                  src={image.path}
                  alt={image.name}
                  className="max-w-full max-h-full object-contain"
                  onError={() => handleImageError(image.path)}
                  onLoad={() => handleImageLoad(image.path)}
                />
              )}
            </div>
            <p className="text-sm font-medium">{image.name}</p>
            <p className="text-xs text-gray-500">{image.path}</p>
            <div className={`text-xs mt-1 ${
              imageErrors[image.path] ? 'text-red-500' : 'text-green-500'
            }`}>
              {imageErrors[image.path] ? '❌ Erreur' : '✅ OK'}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h3 className="font-semibold text-blue-900 mb-2">Instructions</h3>
        <p className="text-blue-700 text-sm">
          Vérifiez que toutes les images s'affichent correctement. 
          Si une image ne se charge pas, vérifiez que le fichier existe dans le dossier public.
        </p>
      </div>
    </div>
  );
};

export default ImageTest;

