import axios from "axios";
import { useEffect, useState } from "react";

import { ActivityIndicator, Image, Text, View } from "react-native";

const NewArticles = () => {
  const API_BASE_URL = process.env.EXPO_PUBLIC_API;

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHomeArticles = async () => {
      try {
        //prettier-ignore
        const response = await axios.get(`${API_BASE_URL}/homeArticles?limit=20`);
        console.log("Last 20 articles fetched", response.data);
        setArticles(response.data);
      } catch (error) {
        console.error(
          error.response
            ? `${error.response.status}: ${error.response.data.message}` // Server-side error
            : `Error: ${error.message}`, // Client-side error
        );
        setError("An error occurred while fetching data"); // Set the error message in case of failure
      } finally {
        setLoading(false); //Après avoir fecth les données setLoading devient false pour afficher les tableaux au lieu du spinner
      }
    };

    fetchHomeArticles();
  }, [API_BASE_URL]);

  //ActivityIndicator est un spinner de react native
  if (loading) {
    return (
      <View className="items-center py-10">
        <ActivityIndicator size="large" color="#FA7A35" />
      </View>
    );
  }

  if (error) {
    return <Text className="py-10 text-center text-red-500">{error}</Text>;
  }

  return (
    <View className="mt-8 px-4">
      <Text className="mb-3 text-center text-[27px] font-bold text-[#D75B26]">
        Les 20 Nouvelles oeuvres
      </Text>

      <Text className="mb-8 text-center text-xl text-gray-800">
        Découvrez nos nouvelles oeuvres
      </Text>

      {articles.length === 0 ? (
        <Text className="py-10 text-center text-gray-500">
          Aucune oeuvre disponible
        </Text>
      ) : (
        <View className="flex-row flex-wrap justify-between">
          {articles.map((e) => (
            <View
              key={e._id}
              className="mb-6 w-[48%] overflow-hidden rounded-lg border border-gray-300"
            >
              <Image
                source={{ uri: e.imageCard }} //Ecriture de react native
                accessibilityLabel={e.auteur} //C'est comme la property alt de React
                className="h-52 w-full"
                resizeMode="cover"
              />

              <View className="h-[163px] items-center justify-between px-3 py-3">
                <Text className="text-center text-xl font-bold text-[#2660cb]">
                  {e.type}
                </Text>

                <View className="h-[1px] w-1/2 bg-gray-300" />

                <Text className="text-center text-xl leading-tight text-gray-800">
                  {e.infoArticle}
                </Text>

                <View className="h-[1px] w-1/2 bg-gray-300" />

                <Text className="text-center text-xl leading-tight text-[#ce0e18]">
                  {e.auteur}
                </Text>

                <View className="h-[1px] w-1/2 bg-gray-300" />

                <Text className="text-center text-xl text-[#027254]">
                  {e.priceStatus === "sold"
                    ? "Vendu"
                    : e.priceStatus === "onRequest"
                      ? "Prix sur demande"
                      : typeof e.prix === "number"
                        ? `${e.prix} Dhs`
                        : ""}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
};

export default NewArticles;
