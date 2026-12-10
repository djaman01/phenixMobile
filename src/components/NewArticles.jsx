import axios from "axios";
import { useEffect, useState } from "react";

import RangeGrid from "./RangeGrid";

const NewArticles = () => {
  const API_BASE_URL = process.env.EXPO_PUBLIC_API;

  const [articleObject, setArticleObject] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [isFiltering, setIsFiltering] = useState(false);

  const [prixMin, setPrixMin] = useState("");
  const [prixMax, setPrixMax] = useState("");
  const [style, setStyle] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const articlesToDisplay = isFiltering ? filteredArticles : articleObject;

  //In React Native, when we use onChangeText in an input (see RangeGrid.jsx), we can use teh value directly because it receive a string not an event like in onChange
  const handlePrixMin = (value) => {
    setPrixMin(value);
  };

  const handlePrixMax = (value) => {
    setPrixMax(value);
  };

  const handleStyle = (value) => {
    setStyle(value);
  };

  useEffect(() => {
    const fetchHomeArticles = async () => {
      try {
        const response = await axios.get(
          `${API_BASE_URL}/homeArticles?limit=20`,
        );

        console.log("Last 20 articles fetched", response.data);
        setArticleObject(response.data);
      } catch (error) {
        console.error(
          error.response
            ? `${error.response.status}: ${error.response.data.message}`
            : `Error: ${error.message}`,
        );

        setError("An error occurred while fetching data");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeArticles();
  }, [API_BASE_URL]);

  // Apply filters
  const handleFilter = () => {
    const minPrice = prixMin
      ? parseFloat(prixMin.replace(/\s+/g, ""))
      : -Infinity;

    const maxPrice = prixMax
      ? parseFloat(prixMax.replace(/\s+/g, ""))
      : Infinity;

    const filtered = articleObject.filter((e) => {
      const filterByPrice = e.prix >= minPrice && e.prix <= maxPrice;

      const filterByStyle = !style || e.style === style;

      return filterByPrice && filterByStyle;
    });

    const sortedFiltered = [...filtered].sort((a, b) => a.prix - b.prix);

    setFilteredArticles(sortedFiltered);
    setIsFiltering(true);
  };

  // Reset filters
  const handleReset = () => {
    setPrixMin("");
    setPrixMax("");
    setStyle("");
    setFilteredArticles([]);
    setIsFiltering(false);
  };

  return (
    <RangeGrid
      title="Les 20 Nouvelles oeuvres"
      subtitle="Utilisez le filtre pour découvrir les oeuvres adaptées à votre budget"
      articles={articlesToDisplay}
      prixMin={prixMin}
      prixMax={prixMax}
      style={style}
      handlePrixMin={handlePrixMin}
      handlePrixMax={handlePrixMax}
      handleStyle={handleStyle}
      handleFilter={handleFilter}
      handleReset={handleReset}
      showReset={isFiltering}
      error={error}
      loading={loading}
    />
  );
};

export default NewArticles;
