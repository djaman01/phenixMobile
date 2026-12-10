import {
  ActivityIndicator,
  Image,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";

import { Search } from "lucide-react-native";

import { Picker } from "@react-native-picker/picker";

const RangeGrid = ({
  title,
  subtitle,
  prixMin,
  prixMax,
  style,
  handlePrixMin,
  handlePrixMax,
  handleStyle,
  handleFilter,
  handleReset,
  showReset,
  articles,
  error,
  loading,
}) => {
  return (
    <View className="px-4">
      {/* Title */}
      <View className="mb-4 mt-6 items-center">
        <Text className="mb-3 text-center text-[27px] font-bold text-[#D75B26]">
          {title}
        </Text>

        {subtitle && (
          <Text className="text-center text-xl text-gray-800">{subtitle}</Text>
        )}
      </View>

      {/* Filters */}
      <View className="items-center">
        {/* style filter: i do the condition to make it disappear for the Artist page, where i want only price filters */}
        {handleStyle && (
          <View className="mb-3 w-[70%] overflow-hidden rounded-full border border-gray-400">
            <Picker
              selectedValue={style}
              onValueChange={handleStyle}
              mode="dropdown"
              style={{ height: 53, width: "100%" }}
            >
              <Picker.Item label="Tous les styles" value="" />
              <Picker.Item label="Abstrait" value="Abstrait" />
              <Picker.Item label="Figuratif" value="Figuratif" />
              <Picker.Item label="Figuratif libre" value="Figuratif libre" />
              <Picker.Item label="Naif" value="Naif" />
            </Picker>
          </View>
        )}

        {/* Prix Min: the Search icon is inside the view like the TextInput, and we draw the View border in gray, so no need for absolute positioning */}
        <View className="mb-3 w-[70%] flex-row items-center rounded-full border border-gray-400 px-4">
          <Search size={18} color="black" />

          <TextInput
            className="min-w-0 flex-1 bg-transparent py-3 pl-3"
            placeholder="Prix minimum"
            value={prixMin}
            onChangeText={handlePrixMin}
            keyboardType="numeric"
          />
        </View>

        {/* Prix Max */}
        <View className="mb-3 w-[70%] flex-row items-center rounded-full border border-gray-400 px-4">
          <Search size={18} color="black" />

          <TextInput
            className="min-w-0 flex-1 bg-transparent py-3 pl-3"
            placeholder="Prix maximum"
            value={prixMax}
            onChangeText={handlePrixMax}
            keyboardType="numeric"
          />
        </View>

        {/* Buttons */}
        <View className="mt-2 w-full flex-row justify-center gap-3">
          <Pressable
            className="rounded-full bg-green-500 px-6 py-3"
            onPress={handleFilter}
          >
            <Text className="font-bold text-white">Filtrer</Text>
          </Pressable>

          {showReset && (
            <Pressable
              className="rounded-full bg-red-500 px-6 py-3"
              onPress={handleReset}
            >
              <Text className="font-bold text-white">Reset</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Content */}
      <View className="mt-10 flex-row flex-wrap justify-between">
        {error ? (
          <Text className="py-10 text-center text-red-500">Error: {error}</Text>
        ) : loading ? (
          <View className="w-full items-center py-10">
            <ActivityIndicator size="large" color="#FA7A35" />
          </View>
        ) : articles.length === 0 ? (
          <View className="w-full items-center py-20">
            <Text className="text-center text-lg text-gray-500">
              Aucune oeuvre disponible dans cette fourchette de prix.
            </Text>

            <Text className="text-center text-lg text-gray-500">
              Essayez un autre filtre.
            </Text>
          </View>
        ) : (
          articles.map((e) => (
            <Pressable
              key={e._id}
              className="mb-6 w-[48%] overflow-hidden rounded-lg border border-gray-300"
              onPress={() => {
                // Article navigation will be implemented later
              }}
            >
              <Image
                source={{ uri: e.imageCard }}
                accessibilityLabel={e.auteur}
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
            </Pressable>
          ))
        )}
      </View>
    </View>
  );
};

export default RangeGrid;
