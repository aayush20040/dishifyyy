import React, { useEffect, useState } from 'react';
import { View, Text, Image, StatusBar, TextInput, StyleSheet, Pressable, Alert, ScrollView } from 'react-native';
import { GoogleSignin } from "@react-native-google-signin/google-signin";
import firestore from "@react-native-firebase/firestore";
import { SafeAreaProvider,SafeAreaView,} from 'react-native-safe-area-context';
import auth, {
    GoogleAuthProvider,
} from "@react-native-firebase/auth";
import { useDispatch,  } from 'react-redux';
import { setAuth } from '../../redux/Reducers/userData';
import AppRoutes from '../../routes/RouteKeys/appRoutes';
import AppUtils from '../../utils/appUtils';
const SignIn = ({ navigation }: any) => {
    const orangelogo = require('../../assets/orangelogo.png');
    const googlelogo = require('../../assets/googlelogo.png');
    const applelogo = require('../../assets/applelogo.png')
    const [email, setEmail] = useState('')
    const [Password, SetPassword] = useState('')
    const dispatch=useDispatch();


    useEffect(() => {
        GoogleSignin.configure({
            webClientId:
                '28754173519-ofc318t0s78gvoaudqg14himl9j5d1v1.apps.googleusercontent.com', // ✅ Replace with your Web Client ID
        });
    }, []);

    const onGoogleButtonPress = async () => {
        try {
            await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });

            const userInfo = await GoogleSignin.signIn();

            const idToken = await GoogleSignin.getTokens();
            if (!idToken.idToken) throw new Error("No ID token found");

            const googleCredential = auth.GoogleAuthProvider.credential(idToken.idToken);
            const userCredential = await auth().signInWithCredential(googleCredential);
            const { user } = userCredential;
            firestore().collection('users').doc(user.uid).set({
                email: user.email,
                uid: user.uid,
                name: user.displayName,
            });

            console.log(user);

            navigation.navigate(AppRoutes.Dietarypref);
        } catch (error: any) {
            console.error("Google Sign-In Error", error);
            Alert.alert("Google Sign-In Failed", error.message || "Try again.");
        }
        dispatch(setAuth(true))
        console.log(setAuth);
    };


    const handleLogin = async () => {
        if (!Password) {
            Alert.alert("Please enter a password");
            return;
        }

        try {
            await auth().signInWithEmailAndPassword(email, Password);
            AppUtils.showToast("Login Successfull")
            navigation.navigate(AppRoutes.NonAuthStack, {
            screen: AppRoutes.Dietarypref,
        });
        } catch (error: any) {
            console.error("Login error:", error);
            Alert.alert("Login Failed", error.message);
        }
    };


    return (
        <ScrollView 
        showsVerticalScrollIndicator={false}>
        <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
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
                    {`Sign in to explore recipes, plan meals,\nand shop smarter.`}
                </Text>
            </View>

            {/* Input Fields */}
            <View style={styles.inputContainer}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                    placeholder="Enter your email"
                    style={styles.input}
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                />
                <Text style={styles.label}>Password</Text>
                <TextInput
                    placeholder="Enter your password"
                    style={styles.input}
                    secureTextEntry
                    value={Password}
                    onChangeText={SetPassword}
                />
                <Text style={{ textAlign: 'right', color: 'rgba(255, 190, 71, 1)' }}>ForgotPassword?</Text>
            </View>

            {/* Buttons */}

            {/* signinBUTTON */}
            <View style={{ alignItems: 'center' }}>
                <Pressable onPress={handleLogin} style={{ width: '90%', borderWidth: 1, borderRadius: 10, paddingVertical: 10, backgroundColor: 'rgba(255, 190, 71, 1)' }}>
                    <Text style={{ textAlign: 'center', fontSize: 16, fontFamily: 'Poppins-Medium' }}>Sign In</Text>
                </Pressable>
                <Text style={{ textAlign: 'center', marginVertical: 15 }}>Or Continue With</Text>
                
                

                {/* SignUp with Google BUTTON */}
                <Pressable onPress={onGoogleButtonPress}>
                    <View style={{ alignItems: 'center', width: '90%', justifyContent: 'space-between', paddingHorizontal: 10, paddingVertical: 10, flexDirection: 'row', borderWidth: 1, borderColor: "rgba(255, 190, 71, 1)", borderRadius: 10 }}>
                        <View>
                            <Image source={googlelogo} style={{ height: 24, width: 24, resizeMode: 'contain' }} />
                        </View>
                        <View>
                            <Text style={{ textAlign: 'center', fontSize: 16, fontFamily: 'Poppins-Medium' }}>SignUp with Google</Text>
                        </View>
                        <View style={{ height: 24, width: 24 }}></View>
                    </View>
                </Pressable>

                {/* SignUp with apple button */}
                <Pressable >
                    <View style={{ alignItems: 'center', width: '90%', justifyContent: 'space-between', marginVertical: 19, paddingHorizontal: 10, paddingVertical: 10, flexDirection: 'row', borderWidth: 1, borderColor: "rgba(255, 190, 71, 1)", borderRadius: 10 }}>
                        <View>
                            <Image source={applelogo} style={{ height: 24, width: 24, resizeMode: 'contain' }} /></View>
                        <View>
                            <Text style={{ textAlign: 'center', fontSize: 16, fontFamily: 'Poppins-Medium' }}>SignUp with Apple</Text></View>
                        <View style={{ height: 24, width: 24 }}></View>
                    </View>
                </Pressable>
            </View>


            {/* dont have a account */}
            <View style={{ marginVertical: 10 }}>
                <Text style={{ textAlign: 'center' }}>Dont have a account ?
                    <Text onPress={() => { navigation.navigate(AppRoutes.SignUp) }} style={{ fontFamily: "Poppins-Regular", color: "rgba(255, 190, 71, 1)" }}>SignUp
                    </Text>
                </Text>
            </View>


        </SafeAreaView  >
        </SafeAreaProvider>
        </ScrollView>
    );
};

export default SignIn;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingVertical: 15,
        backgroundColor: 'white',
    },
    logoContainer: {
        width: '90%',
        flexDirection: 'row',
        alignSelf: 'center',
        paddingVertical: 15,
        borderRadius: 20,
        backgroundColor: 'rgba(255, 242, 220, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logo: {
        width: 53,
        height: 73,
        resizeMode: 'contain',
    },
    logoText: {
        fontSize: 25,
        fontFamily: 'Poppins-Bold',
    },
    welcomeContainer: {
        alignItems: 'center',
        marginVertical: 25,
    },
    welcomeTitle: {
        fontSize: 20,
        fontFamily: 'Poppins-SemiBold',
    },
    welcomeSubtitle: {
        fontSize: 13,
        fontFamily: 'Poppins-Regular',
        lineHeight: 25,
        textAlign: 'center',
    },
    inputContainer: {
        width: '90%',
        alignSelf: 'center',
        marginVertical: 15,
    },
    label: {
        fontFamily: 'Poppins-Regular',
        fontSize: 14,
        
    },
    input: {
        width: '100%',
        paddingVertical: 13,
        paddingHorizontal: 10,
        fontSize: 13,
        fontFamily: 'Poppins-Regular',
        borderRadius: 10,
        backgroundColor: '#fff',
        elevation: 2,
        marginBottom: 12,
    },
});
