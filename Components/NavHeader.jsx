import { View, Text } from 'react-native'
import React from 'react'
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid";
// or use the static version to embed the font at build time instead of loading it at runtime
import { FontAwesomeFreeSolid } from "@react-native-vector-icons/fontawesome-free-solid/static";

const NavHeader = () => {
  return (
    <View>
      <FontAwesomeFreeSolid name="rocket" size={30} color="#900" />;
    </View>
  )
}

export default NavHeader

