import { View, Text } from 'react-native'
import React from 'react'

const Header = ({user, status}) => {
  console.log(user)
  return (
    <View style = {{ height: '30%', backgroundColor: 'red', justifyContent: 'center' }}>
      <Text>header</Text>
      <Text>{user.nama}</Text>
      <Text>{user.usia}</Text>
      <Text>{user.isAktif}</Text>
      <Text>{status}</Text>
    </View>
  )
}

export default Header