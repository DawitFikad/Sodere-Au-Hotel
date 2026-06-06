import { useState, useEffect } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { useTranslation } from '../../context/LanguageContext';

const STORAGE_KEY = 'auhotel_wishlist';

const getWishlist = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch { return []; }
};

const toggleWishlist = (roomId) => {
  let wishlist = getWishlist();
  if (wishlist.includes(roomId)) {
    wishlist = wishlist.filter((id) => id !== roomId);
  } else {
    wishlist.push(roomId);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
  return wishlist;
};

const WishlistButton = ({ roomId, className = '' }) => {
  const { t } = useTranslation();
  const [isWishlisted, setIsWishlisted] = useState(false);

  useEffect(() => {
    setIsWishlisted(getWishlist().includes(roomId));
  }, [roomId]);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const updated = toggleWishlist(roomId);
    setIsWishlisted(updated.includes(roomId));
  };

  return (
    <button
      onClick={handleClick}
      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-300 backdrop-blur-sm ${isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-primary hover:bg-red-500 hover:text-white'} ${className}`}
      title={isWishlisted ? t('wishlist_button.remove') : t('wishlist_button.add')}
    >
      {isWishlisted ? <FaHeart size={20} /> : <FaRegHeart size={20} />}
    </button>
  );
};

export { getWishlist };
export default WishlistButton;
