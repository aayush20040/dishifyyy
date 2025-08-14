import { View, Text, StatusBar, Image, Pressable, TextInput, FlatList, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaProvider, SafeAreaView, SafeAreaInsetsContext } from 'react-native-safe-area-context';
import AppRoutes from '../../../routes/RouteKeys/appRoutes';
import CheckBox from '@react-native-community/checkbox';
import { useRoute } from '@react-navigation/native';
const RecipeLibrary = ({ navigation }: any) => {
    const Logo = require('../../../assets/HomeLogo.png');
    const notification = require('../../../assets/notification.png');
    const search = require('../../../assets/search.png');
    const sort = require('../../../assets/sort.png');
    const image1 = require('../../../assets/sliderimg1.png');
    // const image2 = require('../../../assets/2.png');
    // const image3 = require('../../../assets/3.png');
    // const image4 = require('../../../assets/4.png');
    // const image5 = require('../../../assets/5.png');
    // const image6 = require('../../../assets/6.png');
    // const image7 = require('../../../assets/7.png');
    const [selectedItems, setSelectedItems] = useState<any[]>([]);
    console.log(selectedItems)
    const [searchText, setSearchText] = useState('');
    
    const toggleSelection = (item: any) => {
        setSelectedItems(prev => {
            const exists = prev.find((i) => i.id === item.id);
            if (exists) {
                return prev.filter((i) => i.id !== item.id);
            } else {
                return [...prev, item];
            }
        });
    };



    const DATA = [
        {
            id: '1',
            title: 'Chicken Alfredo',
            time: '25-35',
            category: 'Dinner',
            image: image1,
            ingredients: [
                'Red wine',
                'Oil',
                'Soy sauce',
                'Black pepper',
                'Spices',
            ],
            NutritionInfo:[
                {name: 'Calories', value: 300},
                {name: 'Protein', value: 20},
                {name: 'Fat', value: 10},
                {name: 'Carbohydrates', value: 40},
            ],
            Steps:[
                'Step 1',
                'Step 2',
                'Step 3',
            ],
            DescripStep:[
                'Add the grated parmesan cheese in batches, stirring constantly until smooth and fully incorporated',
                'Cook the pasta according to package instructions until al dente, then drain and set aside.',
                'In a large skillet, heat olive oil over medium heat. Add minced garlic and sauté until fragrant.',
            ]
        },
        {
            id: '2',
            title: 'Gol-Gappe',
            time: ' 10-12',
            category: 'Snacks',
            image: image1,
            ingredients: [
                'Atta',
                'Coriander leaves',
                'Chaat masala',
                'Salt',
                'Black pepper',
                'Water',
            ],
        },
        {
            id: '3',
            title: 'Patiz',
            time: ' 25-35',
            category: 'Dinner',
            image: image1,
            ingredients: [
                'Flour',
                'Potatoes',
                'Green chilies',
                'Cumin seeds',
                'Black pepper',
                'Salt',
            ],
        }, {
            id: '4',
            title: 'Dahi Papdi',
            time: '  10-15',
            category: 'Snacks',
            image: image1,
            ingredients: [
                'Papdi',
                'Curd',
                'Chaat masala',
                'Salt',
                'Black pepper',
                'Coriander leaves',
            ],
        }, {
            id: '5',
            title: 'Dahi Bhalla',
            time: '15-20',
            category: 'Snacks',
            image: image1,
            ingredients: [
                'Bhalla',
                'Curd',
                'Chaat masala',
                'Salt',
                'Black pepper',
                'Chutney',
            ],
        }, {
            id: '6',
            title: 'Samose',
            time: '25-35',
            category: 'Dinner',
            image: image1,
            ingredients: [
                'Aloo',
                'Flour',
                'Masaled peas',
                'Salt',
                'Black pepper',
                'Cashews',
            ],
        }, {
            id: '7',
            title: 'Classic tomato soup',
            time: '25-35',
            category: 'Dinner',
            image: image1,
            ingredients: [
                'Tomato paste',
                'Heavy cream',
                'Basil',
                'Salt',
                'Black pepper',
                'Vegetable broth',
            ],
        }
    ]
    const data = [
        { id: 1, title: 'Chinese', image: image1 },
        { id: 2, title: 'Italian', image: image1 },
        { id: 3, title: 'Mexican', image: image1 },
        { id: 4, title: 'Indian', image: image1 },
        { id: 5, title: 'Japanese', image: image1 },
        { id: 6, title: 'Thai', image: image1 },
        { id: 7, title: 'French', image: image1 },
    ]

    const RenderItem = ({ item }: any) => {
        return (
            <View>
                <View style={{ height: 80, width: 100, backgroundColor: 'red', borderRadius: 10, marginHorizontal: 5 }}>
                    <Image source={item.image} style={{ height: '100%', width: '100%', borderRadius: 10 }} />
                </View>
                <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 12, marginVertical: 5, textAlign: 'center' }}>{item.title}</Text>
            </View>
        );
    }

    const renderItem = ({ item }: any) => {
        return (
            <View style={{ flexDirection: 'row', flex: 1, borderRadius: 20, marginVertical: 10, elevation: 10, backgroundColor: 'white', overflow: 'hidden' }}>
                <View style={{ padding: 3 }}>
                    <Image source={item.image} style={{ height: 150, width: 110, borderRadius: 25, resizeMode: 'cover', }} />
                </View>

                <View style={{ flex: 1, paddingHorizontal: 10 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ fontFamily: 'Poppins-Medium', fontSize: 16, marginVertical: 5 }}>{item.title}</Text>
                        <CheckBox
                            value={selectedItems.some((i) => i.id === item.id)}
                            onValueChange={() => toggleSelection(item)}
                        /></View>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: 'gray' }}>⏱ {item.time} mins</Text>
                        <Text style={{ fontFamily: 'Poppins-Regular', fontSize: 12, color: 'Black' }}>{item.category}</Text>
                    </View>
                    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginVertical: 5 }}>
                        {item.ingredients.map((ingredient: any, index: any) => (
                            <Text
                                key={index}
                                style={{
                                    width: '50%', // two per row
                                    fontFamily: 'Poppins-Regular',
                                    fontSize: 10,
                                    color: 'gray',
                                    marginBottom: 5,
                                }}
                            >
                                •{ingredient}
                            </Text>
                        ))}
                    </View>


                </View>

            </View>

        )
    }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, alignItems: 'center' }}>

                <StatusBar barStyle="dark-content" backgroundColor="white" />
                {/* Header */}
                <View style={{ height: '7%', width: '100%', backgroundColor: 'rgba(255, 190, 54, 1)', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', paddingHorizontal: 20 }}>
                    <Image source={Logo} style={{ height: 40, width: 40, resizeMode: 'contain' }} />
                    <Image source={notification} style={{ height: 20, width: 20, resizeMode: 'contain' }} />
                </View>
                {/* header close */}
                <ScrollView style={{ flex: 1 }} contentContainerStyle={{ flexGrow: 1, alignItems: 'center' }}>
                    <View style={{ height: '3%', width: '100%', backgroundColor: 'rgba(255, 239, 205, 0.7)', justifyContent: 'space-between', alignItems: 'center', flexDirection: 'row', paddingHorizontal: 20 }}>
                        <Text style={{ fontSize: 13, fontFamily: 'Poppins-SemiBoldItalic', color: 'rgba(255, 190, 54, 1)', }}>Recipe library</Text>
                        <Pressable style={{ backgroundColor: 'rgba(255, 190, 54, 1)', borderRadius: 20, paddingHorizontal: 13, paddingVertical: 3, }} onPress={() => { navigation.navigate(AppRoutes.SignIn) }}>
                            <Text style={{ color: 'white', fontSize: 12 }}>SignIn</Text>
                        </Pressable>
                    </View>

                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '90%', marginVertical: 20, paddingVertical: 5, borderRadius: 10, paddingHorizontal: 10, elevation: 8, backgroundColor: 'white' }}>
                        <View style={{ height: 40, width: 40, backgroundColor: 'rgba(255, 190, 54, 1)', borderRadius: 10, alignItems: 'center', justifyContent: 'center' }}>
                            <Image source={search} style={{ resizeMode: 'contain', height: 20, width: 20 }} /></View>
                        <TextInput style={{ width: '80%', alignSelf: 'center', fontFamily: 'Poppins-Regular', fontSize: 12 }}
                            placeholder='Search...'
                            value={searchText}
                            onChangeText={setSearchText}
                        />
                        <Image source={sort} style={{ height: 20, width: 20, resizeMode: 'contain' }} />
                    </View>

                    <Text style={{ textAlign: 'center', alignSelf: 'flex-start', fontFamily: 'Poppins-SemiBold', fontSize: 15, paddingHorizontal: 15 }}>What are you in the mood for?</Text>
                    <View style={{ height: 115 }}>

                        <FlatList
                            data={data}
                            renderItem={RenderItem}
                            keyExtractor={(item: any,) => item.id.toString()}
                            showsHorizontalScrollIndicator={false}
                            horizontal

                        />
                    </View>

                    <Text style={{ fontFamily: 'Poppins-SemiBold', alignSelf: 'flex-start', fontSize: 15, paddingHorizontal: 15, marginTop: 20 }}>1263 recipes to explore</Text>
                    <Text style={{ fontFamily: 'Poppins-Medium', alignSelf: 'flex-start', fontSize: 12, paddingHorizontal: 15, marginTop: 10 }}>Featured recipes</Text>

                    <View style={{ flex: 1, width: '100%', paddingHorizontal: 10, marginTop: 10 }}>
                        <FlatList
                            data={DATA}
                            renderItem={renderItem}
                            keyExtractor={(item) => item.id.toString()}
                            showsVerticalScrollIndicator={false}
                            scrollEnabled={false}

                        />
                    </View>
                </ScrollView>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '100%', paddingVertical: 10, paddingHorizontal: 10, zIndex: 1, backgroundColor: 'rgba(255, 255, 255, 0.1)', marginBottom: 10 }}>
                    <TouchableOpacity style={{ borderWidth: 1, padding: 20, borderRadius: 40, borderColor: 'rgba(255, 175, 2, 1)' }}>
                        <Text style={{ color: 'rgba(255, 175, 2, 1)' }}>
                            ZipKitch my week
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('MealPlan', { selectedItems })} style={{ padding: 20, borderRadius: 40, backgroundColor: 'rgba(255, 190, 54, 1)' }}>
                        <Text>
                            Create Meal Plan</Text></TouchableOpacity>
                </View>

            </SafeAreaView>
        </SafeAreaProvider>
    )
}

export default RecipeLibrary