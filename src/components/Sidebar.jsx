import { useState } from "react";

import {
  Modal,
  Pressable,
  Text,
  TouchableWithoutFeedback,
  View,
} from "react-native";

//icone pour sideBar (Menu = Hamburger menu / X = Cross icon)
import {
  GraduationCap,
  House,
  Image,
  Info,
  Menu,
  Phone,
  ThumbsUp,
  X,
} from "lucide-react-native";

import { router } from "expo-router";

const Sidebar = () => {
  const [toggled, setToggled] = useState(false);

  const closeSidebar = () => {
    setToggled(false);
  };

  const navigateTo = (path) => {
    closeSidebar();
    router.push(path);
  };

  const menuItems = [
    { title: "Accueil", icon: House, path: "/" },
    { title: "Oeuvres", icon: Image, path: "/oeuvres" },
    { title: "Artistes", icon: GraduationCap, path: "/allArtists" },
    { title: "Best Deals", icon: ThumbsUp, path: "/bestDeals" },
    { title: "Concept", icon: Info, path: "/concept" },
    { title: "Contact", icon: Phone, path: "/contact" },
  ];

  return (
    <>
      {/* Hamburger / Close button: When we click on the menu toggle = true and it becomes a cross*/}
      <Pressable onPress={() => setToggled(!toggled)} className="p-2">
        {toggled ? (
          <X size={28} color="#222222" />
        ) : (
          <Menu size={28} color="#222222" />
        )}
      </Pressable>

      {/* Sidebar */}
      <Modal
        visible={toggled}
        transparent={true}
        animationType="fade"
        onRequestClose={closeSidebar}
      >
        <View className="flex-1 flex-row">
          {/* Sidebar content */}
          <View className="h-full w-[70%] bg-[#ededed] pt-16">
            {/* Navigation items */}
            {menuItems.map((e) => {
              const Icon = e.icon; //React allows to render a component through a variable IF that the variable starts with an uppercase letter

              return (
                <Pressable
                  key={e.title}
                  onPress={() => navigateTo(e.path)}
                  className="flex-row items-center px-6 py-4"
                >
                  <Icon size={23} color="#333333" strokeWidth={1.8} />

                  <Text className="ml-5 text-lg text-gray-800">{e.title}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* It handles clicks outside the sidebar without providing any visual feedback  */}
          <TouchableWithoutFeedback onPress={closeSidebar}>
            <View className="flex-1 bg-black/40" />
          </TouchableWithoutFeedback>
        </View>
      </Modal>
    </>
  );
};

export default Sidebar;
