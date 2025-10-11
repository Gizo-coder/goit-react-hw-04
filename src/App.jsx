import { useState, useEffect } from "react";
import axios from "axios";
import SearchBar from "./Components/SearchBar/SearchBar";
import ImageGallery from "./Components/ImageGallery/ImageGallery";
import ImageModal from "./components/ImageModal/ImageModal";
import Loader from "./components/Loader/Loader";
import ErrorMessage from "./components/ErrorMessage/ErrorMessage";
import LoadMoreBtn from "./components/LoadMoreBtn/LoadMoreBtn";
import styles from "./App.module.css";
import toast, { Toaster } from "react-hot-toast";

const ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
const BASE_URL = "https://api.unsplash.com";

export default function App() {
  const [query, setQuery] = useState("");
  const [images, setImages] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [totalPages, setTotalPages] = useState(0);

  // 🔍 Arama butonuna basıldığında
  const handleSearch = (searchTerm) => {
    if (!searchTerm.trim()) {
      toast.error("Please enter a search item!");
      return;
    }
    setQuery(searchTerm);
    setImages([]);
    setPage(1);
  };

  // 🧭 API'den veri çekme
  useEffect(() => {
    if (!query) return;

    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(`${BASE_URL}/search/photos`, {
          params: {
            query,
            page,
            per_page: 12,
          },
          headers: {
            Authorization: `Client-ID ${ACCESS_KEY}`,
          },
        });

        const newImages = response.data.results;
        setImages((prev) => [...prev, ...newImages]);
        setTotalPages(response.data.total_pages);
      } catch (err) {
        console.error(err);
        setError("Görseller alınırken bir hata oluştu!");
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [query, page]);

  // 📸 Modal aç/kapat
  const openModal = (image) => setSelectedImage(image);
  const closeModal = () => setSelectedImage(null);

  // 🔁 Daha fazla yükle
  const handleLoadMore = () => {
    if (page < totalPages) {
      setPage((prev) => prev + 1);
    } else {
      toast("Tüm sonuçlar yüklendi!");
    }
  };

  return (
    <div className={styles.container}>
      <Toaster position="top-right" />
      <SearchBar onSubmit={handleSearch} />

      {error && <ErrorMessage message={error} />}
      <ImageGallery images={images} onImageClick={openModal} />
      {loading && <Loader />}

      {!loading && images.length > 0 && page < totalPages && (
        <LoadMoreBtn onClick={handleLoadMore} />
      )}

      {selectedImage && (
        <ImageModal
          isOpen={!!selectedImage}
          onRequestClose={closeModal}
          image={selectedImage}
        />
      )}
    </div>
  );
}
