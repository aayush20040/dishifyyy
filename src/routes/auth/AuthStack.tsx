import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignIn from "../../screens/auth/SignIn";
import SignUp from "../../screens/auth/SignUp";
import PrivacyPolicy from "../../screens/auth/PrivacyPolicy";
import SplashScreen from "../../screens/auth/SplashScreen1";
import TermsOfservice from "../../screens/auth/TermsOfservice";
import Walkthrough from "../../screens/auth/Walkthrough";
import Welcome from "../../screens/auth/Welcome";
import AppRoutes from "../RouteKeys/appRoutes";
import Header from '../../screens/components/Header'
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
export default function AuthStack() {
  const Stack = createNativeStackNavigator();
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1 }}>
        <Stack.Navigator>
          <Stack.Screen name={AppRoutes.SplashScreen} component={SplashScreen} options={{ headerShown: false }} />
          <Stack.Screen name={AppRoutes.Walkthrough} component={Walkthrough} options={{ headerShown: false }} />
          <Stack.Screen name={AppRoutes.Welcome} component={Welcome} options={{ headerShown: false }} />
          <Stack.Screen name={AppRoutes.PrivacyPolicy} component={PrivacyPolicy} options={{ header: () => <Header title="Privacy Policy" />, }} />
          <Stack.Screen name={AppRoutes.TermsOfservice} component={TermsOfservice} options={{ header: () => <Header title="Terms & Conditions" />, }} />
          <Stack.Screen name={AppRoutes.SignIn} component={SignIn} options={{ headerShown: false }} />
          <Stack.Screen name={AppRoutes.SignUp} component={SignUp} options={{ headerShown: false }} />
        </Stack.Navigator>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
