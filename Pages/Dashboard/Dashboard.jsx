import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import HeaderDashboard from './Components/HeaderDashboard'
import TitleDashboard from './Components/TitleDashboard'

const Dashboard = () => {
    return (
        <SafeAreaView>
            <View style={{ flexDirection: "column" }}>
                <View style={{ height: "30%", backgroundColor: "blue" }}>
                    <HeaderDashboard />
                    <TitleDashboard />
                </View>
                <View style={{ height: "70%", backgroundColor: "yellow", borderTopLeftRadius: 20, borderTopRightRadius: 20 }}></View>
            </View>

            {/* row 2 */}
            <View></View>

            {/* row 3 */}
            <View></View>
        </SafeAreaView>
    )
}

export default Dashboard

const styles = StyleSheet.create({})