import { View, Text, TouchableOpacity, FlatList, Pressable,Image, TextInput } from "react-native";
import React, { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import AppRoutes from "../../../routes/RouteKeys/appRoutes";
import { useRoute } from "@react-navigation/native";
const ProtienPreference = ({navigation}) => {
  const route=useRoute();
  const data = [
    "Beef",
    "Fish",
    "ShellFish",
    "Pork",
    "Lamb",
    "Turkey",
    "Duck",
    "Chicken",
    "Eggs",
  ];

  const [selectedData, setSelectedData] = useState([]);
  const[searchdata,setSearchdata]=useState('')
  const searchicon=require('../../../assets/search.png')

  
const toggleSelection = (item) => {
    if (selectedData.includes(item)) {
      setSelectedData(selectedData.filter((i) => i !== item)); // remove
    } else {
      setSelectedData([...selectedData, item]); // add
    }
  };
console.log(selectedData);



 const filteredData = data.filter((item) =>
    item.toLowerCase().includes(searchdata.toLowerCase())
  );


  
  const renderItem = ({ item }) => {
    const isSelected=selectedData.includes(item);
    return(
    <TouchableOpacity
      onPress={() => toggleSelection(item)}
      style={{
        
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: isSelected ? "#FFBE47" : "white",
        backgroundColor: isSelected ? "#f3ece1ff" : "#fff",
        marginVertical: 10,
        marginHorizontal:10,
        alignItems: 'center',
        alignSelf: 'center',
        paddingHorizontal:25,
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
            Is there any protein you'd like to avoid?
          </Text>
          <Text
            style={{
              fontSize: 14,
              fontFamily: "Poppins-Regular",
              textAlign: "left",
              paddingHorizontal: 10,
            }}
          >
            Don't like certain proteins? No problem. Choose what to avoid and we’ll personalize your meal plan accordingly.
          </Text>
        </View>

        {/* List Header */}
        <Text
          style={{
            fontFamily: "Poppins-SemiBold",
            fontSize: 16,
            textAlign: "left",
            paddingHorizontal: 10,
          }}
        >
          Protein Preferences
        </Text>


        <View style={{backgroundColor:'white',width:'90%',flexDirection:'row',alignSelf:"center",borderColor:'black',borderRadius:10,alignItems:"center",elevation:10,paddingVertical:5,marginVertical:10}}>
          {/* SearchIcon */}
         <View style={{marginLeft:4,height:35,width:35,justifyContent:'center',borderRadius:5,alignItems:"center",backgroundColor:'rgba(255, 190, 54, 1)',}}>
        <Image source={searchicon} style={{height:16,width:16,resizeMode:'contain'}}/></View>
        {/* searchbox */}
        <TextInput
        style={{width:'90%',}}
        value={searchdata}
        onChangeText={setSearchdata}
        placeholder="Search"
        />
        </View>

        {/* Diet List */}
        <FlatList
          data={filteredData}
          renderItem={renderItem}
          keyExtractor={(item) => item}
          showsVerticalScrollIndicator={false}
          numColumns={3}
          
        />

        <View style={{alignItems:'center'}}>
          
          <Pressable onPress={()=>navigation.navigate(AppRoutes.MealServings)} style={{width:"90%",borderWidth:1,borderRadius:20,backgroundColor:'#FFBE47',paddingVertical:10}}>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:16,textAlign:"center"}}>
              Next
            </Text>

          </Pressable>
          <Pressable onPress={()=>navigation.navigate(AppRoutes.MealServings)} style={{width:"90%",borderRadius:20,backgroundColor:'white',paddingVertical:10,marginVertical:10}}>
            <Text style={{fontFamily:'Poppins-Medium',fontSize:16,textAlign:"center"}}>
              Skip
            </Text>

          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default ProtienPreference;
