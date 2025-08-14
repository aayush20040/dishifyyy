import { View, Text, Image, ScrollView, Pressable, ImageSourcePropType, TouchableOpacity } from 'react-native';
import React from 'react';
import { useRoute } from '@react-navigation/native';

const MealPlan = ({navigation}:any) => {
  const route = useRoute();
  const { selectedItems = [] }: { selectedItems?: any[] } = route.params || {};
  const { selected }: any = route.params;
  const [Selecteddata,setSelectedData]= React.useState(selectedItems);
  console.log("Selected from MealPLan:", selected); 

  return (
    <ScrollView style={{ padding: 10 }}>

      {selectedItems.map((item:any) => (
        <TouchableOpacity 
          key={item.id}
          onPress={()=>navigation.navigate('CookingSteps', { Selecteddata:[item],selected })}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginVertical: 10,
            backgroundColor: 'white',
            borderRadius: 20,
            padding: 10,
            elevation: 8,
          }}
        >
          {/* Image */}
          <Image
            source={item.image}
            style={{ width: 120, height: 150, borderRadius: 10 }}
          />

          {/* Title */}
          <View style={{ paddingHorizontal: 10, flex: 1 }}>
            <Text style={{ fontSize: 15, fontFamily: 'Poppins-Regular' }}>
              {item.title}
            </Text>

            {/* Time & Category */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginVertical: 5 }}>
              <Text style={{fontSize:12}}>⏱{item.time} mins</Text>
              <Text style={{fontSize:12}}>{item.category}</Text>
              
            </View>

            {/* Ingredients */}
            <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
              {item.ingredients.map((ingredient:any, index:any) => (
                <Text
                  key={index}
                  style={{
                    width: '50%',
                    fontFamily: 'Poppins-Regular',
                    fontSize: 9,
                    color: 'gray',
                    marginBottom: 5,
                  }}
                >
                  • {ingredient}
                </Text>
              ))}
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
};

export default MealPlan;
