import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Foodallergies from "../../screens/nonAuth/mealDietPref/Foodallergies"
import AppRoutes from "../RouteKeys/appRoutes";
import Header from '../../screens/components/Header'
import ProtienPreference from "../../screens/nonAuth/mealDietPref/ProtienPreference";
import MealServings from "../../screens/nonAuth/MealServings";
import { SafeAreaProvider,SafeAreaView } from "react-native-safe-area-context";
import Notificationpref from "../../screens/nonAuth/Notificationpref";
import Dietarypref from "../../screens/nonAuth/mealDietPref/Dietarypref";
import TabNavigation from "../../screens/nonAuth/TabNavigator/TabNavigation";
import CookingSteps from "../../screens/nonAuth/CookingSteps";
export default function NonAuthStack() {
  const Stack = createNativeStackNavigator();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex:1}}>
    
    <Stack.Navigator >
      <Stack.Screen name={AppRoutes.Dietarypref} component={Dietarypref} options={{ header: () => <Header title="Meal Diet preference" />, }} />
      <Stack.Screen name={AppRoutes.Foodallergies} component={Foodallergies} options={{ header: () => <Header title="Meal Diet preference" />, }} />
      <Stack.Screen name={AppRoutes.ProtienPreference} component={ProtienPreference} options={{ header: () => <Header title="Meal Diet preference" />, }} />
      <Stack.Screen name={AppRoutes.MealServings} component={MealServings} options={{ header: () => <Header title="Meal Servings" />, }} />
      <Stack.Screen name={AppRoutes.Notificationpref} component={Notificationpref} options={{ header: () => <Header title="Notification Preference" />, }} />
      <Stack.Screen name={AppRoutes.TabNavigation} component={TabNavigation} options={{ headerShown: false }} />
      <Stack.Screen name={AppRoutes.CookingSteps} component={CookingSteps} options={{ header:()=><Header title="CookingSteps"/>,}} />
      
    </Stack.Navigator>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}
