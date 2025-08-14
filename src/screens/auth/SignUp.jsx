import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StatusBar,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import CheckBox from "@react-native-community/checkbox";
import CountryPicker from "react-native-country-picker-modal";

import firestore from "@react-native-firebase/firestore";
import auth from "@react-native-firebase/auth";
import CameraModalSignup from "../modals/CameraModalSignup";

const SignUp = ({ navigation }) => {
  const orangelogo = require("../../assets/orangelogo.png");
  const cameraupload = require("../../assets/upload.png");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [checked, setChecked] = useState(false);
  const [countryCode, setCountryCode] = useState("IN");
  const [country, setCountry] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("+91");
  const [showModal, setShowmodal] = useState(false);
const [imageUri, setImageUri] = useState(null);
  const createUser = async () => {
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(
        email,
        password
      );
      setName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')
      setPhoneNumber('')
      const data = firestore()
        .collection("users")
        .doc(userCredential.user.uid)
        .set({
          email: email,
          uid: userCredential.user.uid,
          password: password,
          name: name,
          phoneNumber: phoneNumber,
          image:imageUri,
        });
      console.log(data);
      Alert.alert('SignUp successfull')
    } catch (error) {
      if (typeof error === "object" && error !== null && "code" in error) {
        const err = error;
        if (err.code === "auth/email-already-in-use") {
          console.log("That email address is already in use!");
        } else if (err.code === "auth/invalid-email") {
          console.log("That email address is invalid!");
        } else {
          console.error(err);
        }
      } else {
        console.error(error);
      }
    }
  };

  const onSelect = (country) => {
    setCountryCode(country.cca2);
    setCountry(country);
    setPhoneNumber(`+${country.callingCode[0] + " "}`);
  };

  // const signupsucess = useEffect(() => {
  //   const timer = setTimeout(() => {
  //     navigation.navigate("Home");
  //   }, 2000);
  //   return () => clearTimeout(timer);
  // }, []);
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={styles.container}>
        <StatusBar backgroundColor="white" barStyle="dark-content" />

        {/* 1st View Contains Image and Title */}
        <View style={styles.logoContainer}>
          <Image source={orangelogo} style={styles.logo} />
          <Text style={styles.logoText}>dishify</Text>
        </View>

        {/* Welcome Text */}
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeTitle}>Welcome!</Text>
          <Text style={styles.welcomeSubtitle}>
            {`Sign up to explore dishes you’ll love and\n simplify your shopping with auto-\ngenerated grocery lists.`}
          </Text>
        </View>

        {/* //upload Image */}

        <View style={{ alignItems: "center" }}>
          <TouchableOpacity onPress={() => setShowmodal(true)}>
            <Image
              style={{ height: 100, width: 100, resizeMode: "contain" ,borderRadius:10}}
              source={
            imageUri
              ? { uri: imageUri }
              : cameraupload
          }
          

            />
            
          </TouchableOpacity>
        </View>
        console.log(imageUri)

        <CameraModalSignup
          visible={showModal}
          onClose={() => setShowmodal(false)}
          setImageUri={setImageUri}
        />

        {/* Input Fields */}
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            placeholder="Enter your Name"
            style={styles.input}
            keyboardType="default"
            value={name}
            onChangeText={setName}
          />
          <Text style={styles.label}>Email</Text>
          <View style={{ flexDirection: "row" }}>
            <TextInput
              placeholder="Enter your Email"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <Text style={styles.label}>Phone Number</Text>
          <View style={styles.phoneRow}>
            <CountryPicker
              countryCode={countryCode}
              withCallingCode
              withFlag
              withEmoji
              withFilter
              withCountryNameButton={false}
              onSelect={onSelect}
            />

            <TextInput
              placeholder="Enter your Phone Number"
              style={styles.phoneInput}
              keyboardType="number-pad"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
            />
          </View>
          <Text style={styles.label}>Password</Text>

          <TextInput
            placeholder="Enter your Password"
            style={styles.input}
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            
          />
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            placeholder="Enter your Password Again"
            style={styles.input}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <Text
            style={{
              fontSize: 12,
              textAlign: "Left",
              marginVertical: 10,
              paddingHorizontal: 10,
              fontFamily: "Poppins-Regular",
            }}
          >
            {`Password must be at least 8 character long and include 1 capital letter and 1 symbol.`}
          </Text>
          <View style={{ flexDirection: "row" }}>
            <CheckBox
              value={checked}
              onValueChange={() => setChecked(!checked)}
              style={styles.checkbox}
            />
            <Text
              style={{
                fontSize: 13,
                textAlign: "center",
                paddingHorizontal: 10,
                alignSelf: "center",
                fontFamily: "Poppins-Regular",
              }}
            >
              I agree to the{" "}
              <Text style={{ color: "rgba(255, 190, 71, 1)" }}>Terms</Text> and{" "}
              <Text style={{ color: "rgba(255, 190, 71, 1)" }}>
                Privacy policy
              </Text>
            </Text>
          </View>
        </View>

        {/* Buttons */}

        {/* signinBUTTON */}
        <View style={{ alignItems: "center" }}>
          <TouchableOpacity
            onPress={() => {
              if (!checked) {
                Alert.alert("Please Accept the Terms and Conditions");
              } else if (password !== confirmPassword) {
                Alert.alert("Passwords do not match");
              } else if (password.length < 8) {
                Alert.alert("Password must be at least 8 characters long");
              } else {
                createUser();
              }
            }}
            style={{
              width: "90%",
              borderWidth: 1,
              borderRadius: 10,
              paddingVertical: 13,
              backgroundColor: "rgba(255, 190, 71, 1)",
            }}
          >
            <Text
              style={{
                textAlign: "center",
                fontSize: 16,
                fontFamily: "Poppins-Medium",
              }}
            >
              Sign Up
            </Text>
          </TouchableOpacity>
        </View>

        <View style={{ marginVertical: 30 }}>
          <Text style={{ textAlign: "center", fontFamily: "Poppins-Regular" }}>
            Already have an account ?
            <Text
              onPress={() => {
                navigation.navigate("SignIn");
              }}
              style={{
                fontFamily: "Poppins-Regular",
                color: "rgba(255, 190, 71, 1)",
                fontFamily: "Poppins-Regular",
              }}
            >
              SignIn
            </Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: "white",
  },
  logoContainer: {
    width: "90%",
    flexDirection: "row",
    alignSelf: "center",
    paddingVertical: 20,
    borderRadius: 20,
    backgroundColor: "rgba(255, 242, 220, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 53,
    height: 83,
    resizeMode: "contain",
    marginRight: 10,
  },
  logoText: {
    fontSize: 25,
    fontFamily: "Poppins-Bold",
  },
  welcomeContainer: {
    alignItems: "center",
    marginVertical: 25,
  },
  welcomeTitle: {
    fontSize: 26,
    fontFamily: "Poppins-SemiBold",
  },
  welcomeSubtitle: {
    fontSize: 16,
    fontFamily: "Poppins-Regular",
    lineHeight: 25,
    textAlign: "center",
  },
  inputContainer: {
    width: "90%",
    alignSelf: "center",
    marginVertical: 25,
  },
  label: {
    fontFamily: "Poppins-Regular",
    fontSize: 14,
    marginVertical: 5,
  },
  input: {
    width: "100%",
    paddingVertical: 10,
    paddingHorizontal: 10,
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    borderRadius: 10,
    backgroundColor: "#fff",
    elevation: 2,
    marginBottom: 15,
  },
  phoneRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 2,
    paddingHorizontal: 10,
  },
  callingCode: {
    fontSize: 14,
    marginHorizontal: 8,
    fontFamily: "Poppins-Regular",
  },
  phoneInput: {
    flex: 1,
    fontSize: 13,
    fontFamily: "Poppins-Regular",
    paddingVertical: 10,
  },
});
