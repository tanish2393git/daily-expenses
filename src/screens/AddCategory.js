import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const ICONS = ['🍔', '🛒', '🚕', '🎮', '🏠', '💊', '🎓','🍹'];

const AddCategory = () => {
  const [selectedIcon, setSelectedIcon] = useState(null);
  const[category,setCategory]=useState('')
  const[loading,setLoading]=useState(false)
const navigation=useNavigation();



const handleSave =async()=>{

  try {
  setLoading(true)
    if(!category){
Alert.alert('please fill categorey name')
console.log(category)
return 
    }


      const data={
          id: Date.now().toString(),
        name:category,
        icon:selectedIcon??null
    }
const exitingdata=await AsyncStorage.getItem('categorey')
console.log('localdata',exitingdata)
    let updateList=[];

    if (exitingdata) {
       updateList=JSON.parse(exitingdata)
console.log('category',updateList)
       if (!Array.isArray(updateList)) {
        updateList=[]
       }
    }
  // updateList.push(data)
 updateList.push(data)
await AsyncStorage.setItem('categorey', JSON.stringify(updateList));
Alert.alert("Category Saved Successfully!");
navigation.navigate('View Category')

    setCategory('');
    setSelectedIcon(null);
    } catch (error) {
    console.log('error',error)
     Alert.alert("Something Went Wrong!","category not saved");

  }finally{

    setLoading(false)
  }
}


if (loading) {
  <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
<ActivityIndicator size={'large'} color={'black'}/>
  </View>
}
  return (
    <View style={{ flex: 1, backgroundColor: '#F8F7FB' }}>

      {/* HEADER */}
      <View
        style={{
          backgroundColor: '#2C2A4A',
          height: hp(28),
          borderBottomLeftRadius: wp(12),
          borderBottomRightRadius: wp(12),
          paddingHorizontal: wp(6),
          paddingTop: hp(4),
        }}
      >
        <Text style={{ color: '#F2AF6D', fontSize: wp(7), fontWeight: '800' }}>
          New Category
        </Text>
        <Text style={{ color: '#E6E4F0', fontSize: wp(4), marginTop: hp(1) }}>
          Organize your spending beautifully
        </Text>
      </View>

      {/* FLOATING CARD */}
      <View
        style={{
          backgroundColor: '#FFFFFF',
          marginTop: -hp(12),
          marginHorizontal: wp(5),
          borderRadius: wp(6),
          padding: wp(6),
          elevation: 12,
        }}
      >

        {/* CATEGORY NAME */}
        <Text style={label}>CATEGORY NAME</Text>
        <TextInput
          placeholder="Food, Travel, Shopping"
          placeholderTextColor="#AAA"
          value={category}
  onChangeText={(txt)=>setCategory(txt)}
          style={input}
        />

        {/* ICON PREVIEW */}
        <Text style={[label, { marginTop: hp(4) }]}>CATEGORY ICON</Text>

        <TouchableOpacity
          onPress={() => {}}
          style={{
            height: hp(10),
            width: hp(10),
            borderRadius: hp(5),
            backgroundColor: '#F2AF6D',
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            elevation: 6,
          }}
        >
          <Text style={{ fontSize: wp(6), fontWeight: '800', color: '#2C2A4A' }}>
            {selectedIcon ?? '🚫'}
          </Text>
        </TouchableOpacity>

        <Text
          style={{
            textAlign: 'center',
            marginTop: hp(1),
            color: '#888',
            fontSize: wp(3.2),
          }}
        >
          Tap an icon below or choose No Icon
        </Text>

        {/* ICON PICKER */}
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            marginTop: hp(3),
          }}
        >
          {ICONS.map((icon, index) => (
            <TouchableOpacity
              key={index}
              onPress={() => setSelectedIcon(icon)}
              style={{
                width: '22%',
                aspectRatio: 1,
                backgroundColor: selectedIcon === icon ? '#F2AF6D' : '#F4F4FA',
                borderRadius: wp(3),
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: hp(2),
              }}
            >
              <Text style={{ fontSize: wp(5) }}>{icon}</Text>
            </TouchableOpacity>
          ))}

          {/* NO ICON */}
          <TouchableOpacity
            onPress={() => setSelectedIcon(null)}
            style={{
              width: '48%',
              backgroundColor: '#EEE',
              borderRadius: wp(3),
              paddingVertical: hp(1.6),
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ color: '#444', fontWeight: '600' }}>
              🚫 No Icon
            </Text>
          </TouchableOpacity>
        </View>

        {/* SAVE BUTTON */}
        <TouchableOpacity
        onPress={handleSave}
          style={{
            backgroundColor: '#2C2A4A',
            paddingVertical: hp(2),
            borderRadius: wp(4),
            // marginTop: hp(4),
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              color: '#F2AF6D',
              fontSize: wp(4.6),
              fontWeight: '700',
              letterSpacing: 1,
            }}
          >
            SAVE CATEGORY
          </Text>
        </TouchableOpacity>
      </View>

      {/* FOOTER */}
      <Text
        style={{
        //   marginTop: hp(4),
          textAlign: 'center',
          fontSize: wp(3),
          color: '#AAA',
        }}
      >
        © Designed by Tanish
      </Text>
    </View>
  );
};

const label = {
  fontSize: wp(3.2),
  color: '#888',
  marginBottom: hp(1),
  letterSpacing: 1,
};

const input = {
  backgroundColor: '#F4F4FA',
  borderRadius: wp(3),
  paddingHorizontal: wp(4),
  paddingVertical: hp(1.6),
  fontSize: wp(4),
  color: '#333',
};

export default AddCategory;
