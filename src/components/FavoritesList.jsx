import React from 'react';
import { Heart, X } from 'lucide-react';

const FavoritesList = ({ favorites, onFavoriteSelect, onRemoveFavorite }) => {
  if (!favorites || favorites.length === 0) {
    return null;
  }

  return (
    <div className="card">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <Heart className="w-5 h-5 text-red-500 fill-red-500" />
        Favorite Cities
      </h3>
      <div className="flex flex-wrap gap-2">
        {favorites.map((city, index) => (
          <div
            key={index}
            className="group relative bg-primary-50 hover:bg-primary-100 px-4 py-2 rounded-lg cursor-pointer transition-colors"
            onClick={() => onFavoriteSelect(city)}
          >
            <span className="text-primary-700 font-medium pr-6">{city}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveFavorite(city);
              }}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-100 rounded"
            >
              <X className="w-4 h-4 text-red-500" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesList;

