import { View, Text, Image } from 'react-native'

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import RecipeLibrary from './RecipeLibrary';
import MealPlan from './MealPlan';
import MyrecipeBox from './MyrecipeBox';
import ShoppingList from './ShoppingList';
import Header from '../../components/Header';
import { useRoute } from '@react-navigation/native';
const TabNavigation = () => {
  const tab = createBottomTabNavigator();
  const recipeLibrary = require('../../../assets/RecipeLibrary.png');
  const mealPlan = require('../../../assets/MealPlan.png');
  const myrecipeBox = require('../../../assets/MyRecipeBox.png');
  const Route= useRoute();
  const { selected }: any = Route.params;
console.log("Selected from TabNavigation:", selected); 


   const shoppingList = require('../../../assets/ShoppingList.png');
  
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <tab.Navigator
          screenOptions={({ route }) => ({
            tabBarStyle: {
              height: 70,
              paddingTop: 10,
            },
            tabBarActiveTintColor: 'black',   // Active label color
            tabBarInactiveTintColor: '#888888',
            tabBarIcon: ({ focused }) => {
              let iconSource;

              if (route.name === 'RecipeLibrary') {
                iconSource = recipeLibrary;
              } else if (route.name === 'MealPlan') {
                iconSource = mealPlan;
              } else if (route.name === 'MyrecipeBox') {
                iconSource = myrecipeBox;
              }
              else if (route.name === 'ShoppingList') {
                iconSource = shoppingList;
              }

              return (
                <Image
                  source={iconSource}
                  style={{
                    width: 20,
                    height: 20,
                    resizeMode: 'cover',
                    tintColor: focused ? 'orange' : 'gray',
                  }}
                />
              );
            },

          })}
        >
          <tab.Screen name="RecipeLibrary" component={RecipeLibrary} options={{ headerShown: false }} />
          <tab.Screen name="MealPlan" component={MealPlan}  initialParams={{ selected }} options={{ header: () => <Header title="MealPlan" />, }} />
          <tab.Screen name="MyrecipeBox" component={MyrecipeBox} />
          <tab.Screen name="ShoppingList" component={ShoppingList} />
          
        </tab.Navigator>



      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default TabNavigation