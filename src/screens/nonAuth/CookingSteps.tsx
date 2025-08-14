import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { useRoute } from '@react-navigation/native'

const CookingSteps = () => {
    const route = useRoute();
    const { Selecteddata = [] }: { Selecteddata?: any[] } = route.params || {};
    const [Clicked, setClicked] = useState(0);
    const { selected }: any = route.params;
    const buttons = ['Cooking steps ', 'Ingredients ', 'Allergens '];


    return (
        <View style={{ flex: 1, alignItems: 'center', }}>
            <ScrollView>
                {Selecteddata.map((item: any, index: any) => (
                    <View style={{ width: "100%", alignItems: 'center', marginVertical: 10, }} key={index} >

                        <Text style={{ fontSize: 20, fontFamily: 'Poppins-SemiBold', marginBottom: 10, alignSelf: 'flex-start', paddingHorizontal: 10 }}>{item.title}</Text>
                        {/* Image */}
                        <Image source={item.image} style={{ width: 350, height: 200, borderRadius: 10, resizeMode: "cover" }} />
                        {/* end{Image} */}

                        {/* Serving+time */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: "100%", paddingHorizontal: 10, marginVertical: 10 }}>
                            <Text style={{ fontSize: 15 }}>{selected}</Text>
                            <Text style={{ fontSize: 15 }}>⏱{item.time} mins</Text>
                        </View>
                        {/* end{Serving+time} */}

                        {/* Nutrition info */}
                        <Text style={{ fontFamily: 'Poppins-Italic', fontSize: 14, alignSelf: 'flex-start', paddingHorizontal: 10, marginVertical: 10 }}>Nutrition info :</Text>
                        <View style={{ elevation: 10, backgroundColor: 'white', borderRadius: 10, padding: 10, }}>
                            {item.NutritionInfo.map((items: any, index: any) => (
                                <View key={index} style={{ paddingTop: 10, paddingHorizontal: 10, paddingBottom: 20, justifyContent: 'space-between', flexDirection: 'row', width: '90%', backgroundColor: 'white', borderBottomWidth: index === item.NutritionInfo.length - 1 ? 0 : 1 }}>
                                    <Text style={{ fontFamily: 'Poppins-Regular' }}> {items.name}</Text>
                                    <Text style={{ color: 'orange', fontFamily: 'Poppins-Regular' }}>{items.value}</Text>
                                </View>

                            ))}

                        </View>


                        {/* end{Nutrition info} */}
                        <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: '100%', paddingVertical: 20, marginTop: 10, borderRadius: 10 }}>
                            {buttons.map((name, index) => (
                                <TouchableOpacity key={index} style={{}} onPress={() => { setClicked(index) }}><Text style={{ paddingVertical: 10, paddingHorizontal: 10, borderRadius: 20, fontFamily: 'Poppins-Regular', backgroundColor: Clicked === index ? 'orange' : 'white' }}>{name}</Text></TouchableOpacity>
                            ))}
                        </View>

                        {Clicked === 0 ? (
                            // Cooking Steps
                            <View style={{ flex: 1, alignSelf: 'flex-start', }}>
                                {item.DescripStep.map && item.Steps.map((step: any, stepIndex: number) => (
                                    <Text key={stepIndex} style={{ fontFamily: 'Poppins-Regular', alignSelf: 'flex-start', paddingHorizontal: 10, marginVertical: 5, textAlign: 'left' }}>
                                        <Text style={{ fontSize: 14, }}>{step}  {`\n`}</Text>
                                        <Text style={{
                                            fontSize: 13,
                                            marginVertical: 5,
                                            color: 'gray'
                                        }}>{item.DescripStep[stepIndex]}</Text>
                                    </Text>
                                ))}
                            </View>
                        ) : Clicked === 1 ? (
                            // Ingredients
                            <View style={{ flex: 1,width: '90%', alignItems: 'center',elevation:8,backgroundColor:'white',borderRadius:10 }}>
                                {item.ingredients.map((Ingredient:any,index:any) => (
                                    <View key={index} style={{ width:'90%',padding: 10, borderBottomWidth: index ===item.ingredients.length - 1 ? 0 : 1 , borderColor: '#ccc', }}>

                                    <Text style={{width:'90%', fontSize:15,fontFamily:'Poppins-Regular',textAlign:'center' }}>{Ingredient}</Text>
                                    </View>
                                ))}

                            </View>
                        ) : (
                            // Allergens or Don
                            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                                <Text style={{ fontSize: 40, textAlign: 'center' }}>Don</Text>
                            </View>
                        )}



                    </View>
                ))}


            </ScrollView>
        </View >
    )
}

export default CookingSteps