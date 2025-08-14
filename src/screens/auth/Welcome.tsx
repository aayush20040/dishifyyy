import { View, Text, Image, Touchable, TouchableOpacity,StatusBar } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import AppRoutes from '../../routes/RouteKeys/appRoutes'


interface WelcomeProps {
  navigation: any
}
const Welcome: React.FC<WelcomeProps> = ({ navigation }) => {
  // Logo
  const orangelogo = require('../../assets/orangelogo.png')
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar
          backgroundColor={'white'}
          barStyle={'dark-content'}
        />
        <View style={{ flex: 1, paddingVertical: 20, justifyContent: 'space-between' }}>


          {/* 1stView start */}
          <View style={{ flex: 1 }}>
            {/*Image box  */}
            <View style={{ width: '90%', justifyContent: 'center', alignSelf: 'center', flexDirection: "row", paddingVertical: 25, borderRadius: 20, backgroundColor: 'rgba(255, 242, 220, 0.6))' }}>
              <Image source={orangelogo} style={{ width: 53, height: 83, resizeMode: 'contain', alignSelf: 'center' }} />
              <Text style={{ fontSize: 25, fontFamily: 'Poppins-Bold', textAlign: 'center', alignSelf: 'center' }}>dishify</Text>
            </View>

            {/* Texts */}
            <View style={{ marginVertical: 30 }}>
              <Text style={{ fontSize: 26, fontFamily: 'Poppins-SemiBold', textAlign: 'center' }}>Welcome to dishify!</Text>
              <Text style={{ fontSize: 16, fontFamily: 'Poppins-Regular', textAlign: 'center', marginVertical: 18, lineHeight: 25, }}>{`Find delicious recipes, follow step-by-\n step instructions, and instantly generate\n grocery lists — all in one app`}.</Text>
            </View>

            {/* Buttons */}
            <View style={{ justifyContent: 'center', alignItems: "center", marginVertical: 35 }}>
              <TouchableOpacity onPress={()=>navigation.navigate(AppRoutes.SignIn)} style={{ width: '90%', backgroundColor: ' rgba(255, 190, 71, 1)', borderWidth: 1, borderColor: ' rgba(255, 190, 71, 1)', borderRadius: 20 }}>
                <Text style={{ paddingVertical: 13, fontSize: 16, textAlign: 'center', color: "white", fontFamily: 'Poppins-Regular' }}>SignIn</Text>
              </TouchableOpacity>

              <TouchableOpacity onPress={()=>navigation.navigate(AppRoutes.SignUp)} style={{ width: '90%', backgroundColor: ' rgba(255, 190, 71, 0.05)', borderWidth: 1, borderColor: 'rgba(255, 190, 71, 1)', marginVertical: 30, borderRadius: 20 }}>
                <Text style={{ paddingVertical: 13, fontSize: 16, textAlign: 'center', color: "rgba(255, 190, 71, 1)", fontFamily: 'Poppins-Regular' }}>SignUp</Text>
              </TouchableOpacity>
              <TouchableOpacity style={{ width: '90%', backgroundColor: 'white', borderWidth: 1, borderColor: 'rgba(255, 190, 71, 1)', borderRadius: 20 }}>
                <Text style={{ paddingVertical: 13, fontSize: 16, textAlign: 'center', color: "black", fontFamily: 'Poppins-Regular' }}>SignIn as Guest</Text>
              </TouchableOpacity>
            </View>
          </View>
          {/* 1stviewdone */}




          {/*2ndviewStart */}
          <View style={{ flexDirection: 'row', justifyContent: 'center', }}>
            <Text onPress={() => navigation.navigate('PrivacyPolicy')}>Privacy Policy </Text>
            <View style={{ height: 8, width: 8, borderRadius: 4, borderWidth: 1, backgroundColor: 'black', alignSelf: "center", justifyContent: 'center', top: 1 }} />
            <Text onPress={() => navigation.navigate('TermsOfservice')}> Terms Of Service</Text>
          </View>
          {/* 2ndViewDone */}

        </View>
      </SafeAreaView>
    </SafeAreaProvider>

  )
}

export default Welcome