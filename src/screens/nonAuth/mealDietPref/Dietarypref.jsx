import { View, Text, TouchableOpacity, FlatList, Pressable } from "react-native";
import React, { useState } from "react";

import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppRoutes from "../../../routes/RouteKeys/appRoutes";
const Dietarypref = ({navigation}) => {
  const data = [
    "Vegetarian",
    "Vegan",
    "Heart-healthy",
    "Low Carb",
    "Omnivore",
    "Dairy-free",
    "Gluten-free",
    "Pescatarian",
    "Nut-free",
  ];

  const [selectedData, setSelectedData] = useState([]);

  
const toggleSelection = (item) => {
    if (selectedData.includes(item)) {
      setSelectedData(selectedData.filter((i) => i !== item)); // remove
    } else {
      setSelectedData([...selectedData, item]); // add
    }
  };
console.log(selectedData);


  
  const renderItem = ({ item }) => {
    const isSelected=selectedData.includes(item);
    return(
    <TouchableOpacity
      onPress={() => toggleSelection(item)}
      style={{
        paddingHorizontal: 7,
        paddingVertical:10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: isSelected ? "#FFBE47" : "white",
        backgroundColor: isSelected ? "#ede2cdff" : "#fff",
        marginVertical: 10,
        marginHorizontal:7,
        alignItems: 'center',
        alignSelf: 'center',
        elevation:4,
      }}
    >
      <Text
        style={{
          fontFamily: 'Poppins-Regular',
          fontSize: 16,
          color: isSelected ? "#FFBE47" : "black"
        }}
      >
        {item}
      </Text>
    </TouchableOpacity>
    )
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        {/* Question Text */}
        <View style={{ paddingVertical: 20 }}>
          <Text
            style={{
              fontFamily: "Poppins-SemiBold",
              fontSize: 22,
              textAlign: "left",
              paddingHorizontal: 10,
            }}
          >
            Do you follow any specific diet?
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Poppins-Regular",
              textAlign: "left",
              paddingHorizontal: 10,
            }}
          >
            We’ll get to know your preferences and serve up dishes you’re sure
            to enjoy.
          </Text>
        </View>

        {/* List Header */}
        <Text
          style={{
            fontFamily: "Poppins-SemiBold",
            fontSize: 16,
            textAlign: "left",
            paddingHorizontal: 10,
            marginBottom: 10,
          }}
        >
          Dietary preferences
        </Text>

        {/* Diet List */}
        <FlatList
          data={data}
          renderItem={renderItem}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
          numColumns={3}
          
        />
{/* Buttons */}
        <View style={{alignItems:'center'}}>
          
          <Pressable onPress={()=>navigation.navigate(AppRoutes.Foodallergies)} style={{width:"90%",borderWidth:1,borderRadius:20,backgroundColor:'#FFBE47',paddingVertical:10}}>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:16,textAlign:"center"}}>
              Next
            </Text>

          </Pressable>
          <Pressable onPress={()=>navigation.navigate(AppRoutes.MealServings)}  style={{width:"90%",borderRadius:20,backgroundColor:'white',paddingVertical:10,marginVertical:10}}>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:16,textAlign:"center"}}>
              Skip
            </Text>

          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default Dietarypref;
