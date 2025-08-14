import { View, Text, Switch, Button, TextInput, Image, Pressable, Modal, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { useRoute } from '@react-navigation/native'
import DateTimePickerModal from "react-native-modal-datetime-picker";
import moment from 'moment';
import AppRoutes from '../../routes/RouteKeys/appRoutes';
const Notificationpref = ({navigation}:any) => {

  const Clock = require('../../assets/clock.png');
  const calendar = require('../../assets/DayCalender.png')
  const close = require('../../assets/close.png')
  const [isTimePickerVisible, setTimePickerVisibility] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);
  const [visible, setVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState("10:00 am");

  const showTimePicker = () => {
    setTimePickerVisibility(true);
  };
  const hideTimePicker = () => {
    setTimePickerVisibility(false);
  };

  const handleTimeConfirm = (date: any) => {
    const formattedDate = moment(date).format("hh:mm a");
    setSelectedDate(formattedDate);
    hideTimePicker();
    console.log("Selected Time:", formattedDate);
  };

  const days = [
    "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
  ];


  const route = useRoute();
  const { selected }: any = route.params;
  const { SelecteddData = [] }: { SelecteddData?: any[] } = route.params || {};
  const [isEnabled, setIsEnabled] = useState(false);
  const toggleSwitch = () => setIsEnabled(previousState => !previousState);
console.log("Selected from Notificationpref:", selected);

  return (
    <View style={{ flex: 1, paddingVertical: 20,justifyContent: 'space-between' }}>
      {/* modal start */}
      <View style={{ flex: 1, alignItems: 'center', }}>
      <Modal
        animationType='slide'
        transparent={true}
        visible={visible}
        onRequestClose={() => setVisible(!visible)}
      >
        <View style={{ flex: 1, justifyContent: 'flex-end', alignItems: 'center' }}>
          <View style={{
            width: '100%',
            height: '60%',
            elevation: 8,
            backgroundColor: 'rgba(255, 255, 255, 1)',
            borderRadius: 10,
            padding: 10,
          }}>
            <Pressable onPress={() => { setVisible(false) }}>
              <Image source={close} style={{ height: 35, width: 35, resizeMode: 'contain', alignSelf: 'center', marginVertical: 10 }} />
            </Pressable>
            <ScrollView
              showsVerticalScrollIndicator={false}>

              <Text style={{
                alignSelf: 'center',
                fontSize: 20,
                fontFamily: "Poppins-SemiBold"
              }}>
                Select:
              </Text>
              {days.map((dayName: any) => (
                <TouchableOpacity
                  key={dayName}
                  onPress={() => { setSelectedDay(dayName); setVisible(false) }}
                  style={{
                    backgroundColor: selectedDay === dayName ? "orange" : "white",
                    paddingVertical: 13,
                    paddingHorizontal: 10,
                    borderRadius: 10,
                    marginVertical: 5
                  }}
                >
                  <Text style={{ color: "Black", fontSize: 16, alignSelf: 'center', fontFamily: "Poppins-Regular" }}>
                    {dayName}
                  </Text>
                </TouchableOpacity>
              ))}</ScrollView>
          </View>
        </View>
      </Modal>
      {/* Modal close */}
      <Text style={{ fontSize: 24, fontFamily: "Poppins-SemiBold", alignSelf: 'flex-start', paddingHorizontal: 10 }}>Add weekly notifications</Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%', paddingHorizontal: 10 }}>
        <Text style={{ fontSize: 12 }}>Help me remember to plan my meals</Text>
        <Switch
          trackColor={{ false: '#767577', true: 'rgba(255, 190, 54, 1)' }}
          thumbColor="white"
          ios_backgroundColor="#3e3e3e"
          onValueChange={toggleSwitch}
          value={isEnabled}
        />
      </View>
      {/* day selected */}
      <Text style={{ marginTop: 20, fontFamily: "Poppins-Medium", alignSelf: 'flex-start', paddingHorizontal: 20 }}>Select day</Text>
      <View style={{ paddingHorizontal: 5, paddingVertical: 5, borderRadius: 10, flexDirection: 'row', borderWidth: 1, borderColor: 'rgba(255, 190, 71, 1)', alignItems: 'center', justifyContent: 'space-between', width: '90%', marginVertical: 5 }}>
        <TextInput
          value={selectedDay ?? "Monday"}
          style={{ fontSize: 16, fontFamily: 'Poppins-Medium', width: '80%' }}
          editable={false}
        />

        <Pressable onPress={() => { setVisible(true) }}>
          <Image source={calendar} style={{ height: 20, width: 20, resizeMode: 'contain' }} /></Pressable>
      </View>
      {/* time selcted */}
      <Text style={{ marginTop: 20, fontFamily: "Poppins-Medium", alignSelf: 'flex-start', textAlign: 'left', paddingHorizontal: 20 }}>Select Time</Text>
      <View style={{ paddingHorizontal: 5, paddingVertical: 5, borderRadius: 10, flexDirection: 'row', borderWidth: 1, borderColor: 'rgba(255, 190, 71, 1)', alignItems: 'center', justifyContent: 'space-between', width: '90%', marginVertical: 5 }}>
        <TextInput
          value={selectedDate ?? "10:00 AM"}
          style={{ fontSize: 16, fontFamily: 'Poppins-Medium', width: '80%' }}
          editable={false}
        />

        <Pressable onPress={showTimePicker}>
          <Image source={Clock} style={{ height: 20, width: 20, resizeMode: 'contain' }} /></Pressable>
      </View>
      <DateTimePickerModal
        isVisible={isTimePickerVisible}
        mode="time"
        onConfirm={handleTimeConfirm}
        onCancel={hideTimePicker}
      />
      </View>
<View>
      <Pressable style={{
        width: '90%',
        borderWidth: 1,
        borderColor: 'black',
        paddingVertical: 10,
        backgroundColor: 'rgba(255, 190, 54, 1)',
        alignSelf: 'center',
        borderRadius: 20,
      }} onPress={()=>{navigation.navigate(AppRoutes.TabNavigation,{selected,SelecteddData})}}>
        <Text style={{
          fontFamily: 'Poppins-Medium',
          fontSize: 16,
          alignSelf: 'center',
        }}>Continue</Text>
      </Pressable>
      </View>
    </View>
  )
}

export default Notificationpref;
