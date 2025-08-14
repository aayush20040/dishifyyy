import { View, Text, Image } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import AppRoutes from '../../routes/RouteKeys/appRoutes'
const SplashScreen = () => {
  const navigation=useNavigation();
  useEffect(()=>{
    const timer=setTimeout(()=>{
      navigation.navigate(AppRoutes.Walkthrough)
    },2000);
    return ()=>clearTimeout(timer);
  },[navigation])
    const Logo=require('../../assets/WhiteLogo.png')
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center',backgroundColor:'rgba(255, 190, 71, 1)',flexDirection:"row" }}>
      <Image source={Logo} style={{height:119,width:75,resizeMode:'contain'}}/>
      <Text style={{fontSize:32,color:'white',right:10}}>dishify</Text>
    </View>
  )
}

export default SplashScreen;