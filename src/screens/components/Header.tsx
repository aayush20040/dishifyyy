// components/CustomHeader.tsx
import React from 'react';
import { View, Text, StyleSheet,Image, Pressable } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native';
interface Props {
  title: string;
}

const CustomHeader: React.FC<Props> = ({ title }) => {
    const navigation = useNavigation();
  return (
    
    <View  style={styles.container}>

    <View>
        <Pressable onPress={()=>navigation.goBack()}>
    <Image source={require('../../assets/back.png')} style={{height:16,width:16,resizeMode:"contain",}}/>
    </Pressable>
    </View>

    <View>
      <Text style={styles.title}>{title}</Text>
    </View>
    <View style={{height:16,width:16}}></View>

    </View>
 
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: 'rgba(238, 158, 10, 0.1)',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection:'row',
    paddingHorizontal:10,
    // paddingVertical:40,
    
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    fontFamily:'Poppins-Regular'
  },
});

export default CustomHeader;
