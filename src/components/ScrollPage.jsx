import axios from "axios";
import { useEffect, useState } from "react";

import {
  ActivityIndicator,
  Image,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

import { Carousel } from "react-native-reanimated-carousel";

const ScrollPage = () => {
  const API_BASE_URL = process.env.EXPO_PUBLIC_API;
  const { width } = useWindowDimensions(); //Device screen width

  const [sliderImages, setSliderImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const fetchSliderImages = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/slider`);

        console.log("Slider data", response.data);

        setSliderImages(response.data);
      } catch (error) {
        console.error(
          error.response
            ? `${error.response.status}: ${error.response.data.message}` // Server-side error
            : `Error: ${error.message}`, // Client-side error
        );
        setError("An error occurred while fetching slider images");
      } finally {
        setLoading(false);
      }
    };

    fetchSliderImages();
  }, [API_BASE_URL]);

  //I don't use if and else if statements because each block had it's own condition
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

  if (sliderImages.length === 0) {
    return (
      <Text className="py-10 text-center text-gray-500">
        No slider images available
      </Text>
    );
  }

  return (
    <View className="mt-4 items-center">
      <Carousel
        loop={sliderImages.length > 1} //So that the carousel restarts
        autoplay={sliderImages.length > 1} //automatically switch images
        autoplayInterval={5000} //time between slides' transitions
        style={{ width: width, height: 280 }} //Set the carousel to the device's screen width
        layout={{
          type: "parallax", //Central image is prominent and neighboring images are partially visible
          offset: 90, //Controls the horizontal position of neighboring items relative to the central item
          scale: 0.85, //Make the neighboring items looks smaller
        }}
        data={sliderImages} //Tells the carousel which data to display
        onSnapToItem={setActiveIndex} //When the carousel settles on a new slide, the state receives it's index (we'll use it for the dots below the carousel)
        animation={{ type: "timing", duration: 500 }}
        renderItem={({ item }) => (
          //renderItem tells the carousel how to display each individual item (item is the current element of the slidersImages array)
          <View className="mx-3 flex-1 overflow-hidden rounded-2xl">
            <Image
              source={{ uri: item.imageSlider }}
              accessibilityLabel={item.auteur}
              className="h-full w-full"
              resizeMode="cover"
            />
          </View>
        )}
      />

      {/* Pagination dots */}
      <View className="mt-4 flex-row items-center justify-center gap-2">
        {sliderImages.map((e, index) => (
          //Là on donne la forme des points: Si leactiveIndex de la current image = l'index de ce .map; alors le point devient long et orange, sinon il est gris
          <View
            key={e._id}
            className={`h-2 rounded-full ${
              activeIndex === index ? "w-5 bg-[#D75B26]" : "w-2 bg-gray-400"
            }`}
          />
        ))}
      </View>
    </View>
  );
};

export default ScrollPage;
