import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView,SafeAreaProvider } from 'react-native-safe-area-context';
const { width } = Dimensions.get('window');
import { useNavigation } from '@react-navigation/native';
import AppRoutes from '../../routes/RouteKeys/appRoutes';

const Walkthrough = () => {
  const image1 = require('../../assets/sliderimg1.png');
  const image2 = require('../../assets/sliderimg1.png');
  const image3 = require('../../assets/Sliderimg3.png');
  const navigation=useNavigation();

  const data = [
    {
      id: 1,
      heading: 'Smart meals\npersonally crafted',
      subHeading: 'Meals designed just for you, with health and flavor in mind.',
      image: image1,
    },
    {
      id: 2,
      heading: 'Groceries without\nthe headache',
      subHeading: 'All your groceries in one place—organized & simplified.',
      image: image2,
    },
    {
      id: 3,
      heading: 'Wholesome cooking\nsimplified for you',
      subHeading: 'Smart cooking solutions for busy lives and better health.',
      image: image3,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const onScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const renderItem = ({ item, index }) => (
    <View style={styles.slide}>
      <View
        style={styles.imageContainer}
      >
        <Image source={item.image} style={styles.image} resizeMode="cover" />
      </View>
      <Text style={styles.heading}>{item.heading}</Text>
      <Text style={styles.subHeading}>{item.subHeading}</Text>
    </View>
  );

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      flatListRef.current.scrollToIndex({ index: currentIndex + 1 });
    } else {
      navigation.navigate(AppRoutes.Welcome)
    }
  };

  const handleSkip = () => {
    // navigate to login or home screen
    navigation.navigate(AppRoutes.Welcome)
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{flex:1}}>
         <View style={styles.container}>
      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
      />

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {data.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>

      {/* Bottom Buttons */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity onPress={handleSkip} style={styles.skipBtn} >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={handleNext} style={styles.nextBtn}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>




      </SafeAreaView>
    </SafeAreaProvider>
   
  );
};

export default Walkthrough;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  slide: {
    width: width,
    alignItems: 'center',
    justifyContent: 'space-Between',
    paddingHorizontal: 24,
    marginVertical:10
  },
  imageContainer: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 30,
  },
  activeImageBorder: {
    borderWidth: 2,
    borderColor: '#007AFF', // iOS blue
  },
  image: {
    width: 350,
    height: 400,
    borderRadius: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 28,
  },
  subHeading: {
    fontSize: 14,
    color: '#777',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FDD5B1',
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: '#F97316',
    width: 16,
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 40,
    marginBottom: 40,
  },
  skipBtn: {
    borderWidth: 1,
    borderColor: '#F97316',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  skipText: {
    color: '#F97316',
    fontWeight: 'bold',
  },
  nextBtn: {
    backgroundColor: '#F97316',
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 30,
  },
  nextText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
