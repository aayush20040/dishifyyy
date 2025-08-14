import { View, Text, Image, Pressable, TouchableOpacity, StyleSheet, StatusBar } from "react-native";
import React, { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppRoutes from "../../routes/RouteKeys/appRoutes";
import { useRoute } from "@react-navigation/native";
const MealServings = ({ navigation }) => {
  const CookImage = require("../../assets/Cook.png");
   const [selected,SetSelected]=useState(null)
const route = useRoute();
  const { SelecteddData = [] }= route.params || {} ;



   const handlePress=(option)=>{
    SetSelected(option)
   }

   const HandleContinue=()=>{
    if(selected){
      navigation.navigate(AppRoutes.Notificationpref,{selected,SelecteddData})
    }
    else{
      alert("Please select a serving size")
    }
   }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safeArea}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor="white"
        />
        <View>
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>
              How many people are you usually serving?"
            </Text>
            <Text style={styles.headerSubtitle}>
              Quickly check the portion size to know if it’s perfect for you, your
              family, or for sharing with friends.
            </Text>
          </View>

          <TouchableOpacity onPress={()=>{handlePress("2 Serving")}}>
            <View style={[styles.optionContainer, { borderColor: selected === "2 Serving" ? 'rgba(207, 111, 63, 1)' : 'black' }]}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={CookImage} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.optionTitle}>2 Servings</Text>
                <Text style={styles.optionSubtitle}>
                  Perfect for two, or a hearty solo meal
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=>{handlePress("4 Serving")}}>
            <View style={[styles.optionContainer,{ borderColor: selected === "4 Serving"? 'rgba(207, 111, 63, 1)' : 'black' }]}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={CookImage} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.optionTitle}>4 Servings</Text>
                <Text style={styles.optionSubtitle}>Serves 4 / extra for 2–3</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={()=>{handlePress("6 Serving")}}>
            <View style={[styles.optionContainer,{ borderColor: selected === "6 Serving"? 'rgba(207, 111, 63, 1)' : 'black' }]}>
              <View style={styles.iconContainer}>
                <Image style={styles.icon} source={CookImage} />
              </View>
              <View style={styles.textContainer}>
                <Text style={styles.optionTitle}>6 Servings</Text>
                <Text style={styles.optionSubtitle}>Family-sized for 5+</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        <Pressable style={styles.continueButton} onPress={HandleContinue}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </Pressable>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingVertical: 10,
    justifyContent: 'space-between',
  },
  headerContainer: {
    alignItems: "center",
    paddingHorizontal: 10,
  },
  headerTitle: {
    fontFamily: "Poppins-SemiBold",
    fontSize: 22,
  },
  headerSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
    marginVertical: 10,
  },
  optionContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 5,
    marginVertical: 10,
    marginHorizontal: 10,
  },
  iconContainer: {
    justifyContent: 'center',
  },
  icon: {
    height: 26,
    widht: 26, // typo kept exactly as you had it
    resizeMode: "contain",
  },
  textContainer: {
    alignItems: 'flex-start',
  },
  optionTitle: {
    fontFamily: "Poppins-Medium",
    fontSize: 16,
  },
  optionSubtitle: {
    fontFamily: "Poppins-Regular",
    fontSize: 12,
  },
  continueButton: {
    width: '90%',
    borderWidth: 1,
    borderColor: 'black',
    paddingVertical: 10,
    backgroundColor: 'rgba(255, 190, 54, 1)',
    alignSelf: 'center',
    borderRadius: 20,
  },
  continueButtonText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 16,
    alignSelf: 'center',
  },
});

export default MealServings;
