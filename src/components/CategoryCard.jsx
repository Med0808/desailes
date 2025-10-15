import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const CategoryCard = ({ category }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      className="group"
    >
      <Link
        to={`/products?category=${category.id}`}
        className="block bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-center"
      >
        <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
          {category.icon}
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-200">
          {category.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4">
          {category.description}
        </p>
        
        <div className="flex items-center justify-center text-blue-600 font-medium group-hover:translate-x-1 transition-transform duration-200">
          <span className="text-sm">Explore</span>
          <ArrowRight className="ml-1 h-4 w-4" />
        </div>
      </Link>
    </motion.div>
  );
};

export default CategoryCard;
