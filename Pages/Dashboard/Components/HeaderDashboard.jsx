import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const HeaderDashboard = () => {
    return (
        <SafeAreaView>
            <View style={{ flexDirection: "column" }}>
                <View style={{ height: "70%", backgroundColor: "blue" }}>
                    {/* row 1 */}
                    <View style={{ flexDirection: "row" }}>
                        <View style={{ width: "50%", backgroundColor: "red" }}>
                            <Text>merah</Text>
                        </View>
                        <View style={{ width: "50%", backgroundColor: "green" }}>
                            <Text>hijau</Text>
                        </View>
                    </View>
                </View>
                <View style={{ height: "30%" }}></View>
            </View>

            {/* row 2 */}
            <View></View>

            {/* row 3 */}
            <View></View>
        </SafeAreaView>
    )
}

export default HeaderDashboard

const styles = StyleSheet.create({})