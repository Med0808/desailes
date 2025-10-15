// Utility functions for handling image URLs

/**
 * Convert Imgur album URL to direct image URL
 * @param {string} url - Imgur URL
 * @returns {string} - Direct image URL
 */
export const convertImgurUrl = (url) => {
  if (!url) return url;
  
  console.log('Converting Imgur URL:', url);
  
  // Handle Imgur album URLs (e.g., https://imgur.com/a/abc123)
  if (url.includes('imgur.com/a/')) {
    const albumId = url.split('/a/')[1];
    const directUrl = `https://i.imgur.com/${albumId}.jpg`;
    console.log('Converted album URL to:', directUrl);
    return directUrl;
  }
  
  // Handle Imgur direct image URLs (e.g., https://imgur.com/abc123)
  if (url.includes('imgur.com/') && !url.includes('/a/') && !url.includes('/gallery/')) {
    const imageId = url.split('imgur.com/')[1];
    const directUrl = `https://i.imgur.com/${imageId}.jpg`;
    console.log('Converted direct URL to:', directUrl);
    return directUrl;
  }
  
  // Handle Imgur gallery URLs (e.g., https://imgur.com/gallery/abc123)
  if (url.includes('imgur.com/gallery/')) {
    const galleryId = url.split('/gallery/')[1];
    const directUrl = `https://i.imgur.com/${galleryId}.jpg`;
    console.log('Converted gallery URL to:', directUrl);
    return directUrl;
  }
  
  // For Imgur album URLs that might not work with direct conversion,
  // try to get the first image from the album
  if (url.includes('imgur.com/a/')) {
    // This is a fallback - try different extensions
    const albumId = url.split('/a/')[1];
    const possibleUrls = [
      `https://i.imgur.com/${albumId}.jpg`,
      `https://i.imgur.com/${albumId}.png`,
      `https://i.imgur.com/${albumId}.gif`,
      `https://i.imgur.com/${albumId}.webp`
    ];
    console.log('Trying multiple extensions for album:', possibleUrls);
    // Return the first one, the error handling will try others
    return possibleUrls[0];
  }
  
  console.log('No conversion needed, returning original URL');
  // Return original URL if it's not an Imgur URL
  return url;
};

/**
 * Get the best available image URL for a product
 * @param {Object} product - Product object
 * @returns {string} - Best available image URL
 */
export const getProductImageUrl = (product) => {
  // Priority: picture -> image -> placeholder
  if (product.picture) {
    // Check if it's a direct image URL (not an album URL)
    if (product.picture.includes('imgur.com/a/')) {
      console.log('⚠️ Imgur album URL detected - this will not work as a direct image URL');
      console.log('Album URL:', product.picture);
      console.log('Please use a direct image URL instead.');
      
      // Try to convert album URL to a direct image URL (this usually won't work)
      const albumId = product.picture.split('/a/')[1];
      const directUrl = `https://i.imgur.com/${albumId}.jpg`;
      console.log('Attempting direct conversion (likely to fail):', directUrl);
      return directUrl;
    }
    
    // For direct image URLs, return as-is
    console.log('✅ Using direct image URL:', product.picture);
    return product.picture;
  }
  
  if (product.image) {
    console.log('Using fallback image URL:', product.image);
    return product.image;
  }
  
  // Return a placeholder if no image is available
  console.log('No image available, using placeholder');
  return 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZjNmNGY2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzk5YTNhZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk5vIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
};

/**
 * Check if an image URL is valid
 * @param {string} url - Image URL
 * @returns {boolean} - Whether the URL is valid
 */
export const isValidImageUrl = (url) => {
  if (!url) return false;
  
  // Check if it's a data URL
  if (url.startsWith('data:')) return true;
  
  // Check if it's a valid HTTP/HTTPS URL
  try {
    new URL(url);
    return url.startsWith('http://') || url.startsWith('https://');
  } catch {
    return false;
  }
};
