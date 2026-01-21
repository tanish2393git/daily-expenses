import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen';

const CATEGORIES = [
  { id: '1', name: 'Food', icon: '🍔' },
  { id: '2', name: 'Shopping', icon: '🛒' },
  { id: '3', name: 'Travel', icon: '🚕' },
  { id: '4', name: 'Entertainment', icon: '🎮' },
  { id: '5', name: 'No Icon', icon: null },
];

const ViewCategory = () => {
  const [categories, setCategories] = useState([]);

useEffect(()=>{
CategoryShow()
},[])
const Deletecategory=async(id)=>{
try {
  const seedata=await AsyncStorage.getItem('categorey')
  if (!seedata) {
    return
  }

  const filterData=categories.filter(item=>item.id !==id)
  if (filterData) {
    
  setCategories(filterData)

  await AsyncStorage.setItem('categorey',JSON.stringify(filterData))
  Alert.alert('Category Delete Successfully')
  }

} catch (error) {
  console.log('error from Delete',error)
} 
}
  const CategoryShow=async()=>{
const storedata=await AsyncStorage.getItem('categorey');
console.log('local',storedata)
  if (storedata !== null) {
    const parsed = JSON.parse(storedata);
    setCategories(parsed);
  }
// const parsdata=JSON.parse(storedata)
  }
  return (
    <View style={{ flex: 1, backgroundColor: '#F8F7FB' }}>

      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Categories</Text>
        <Text style={styles.headerSub}>
          Manage & organize your expenses
        </Text>
      </View>

      {/* LIST CARD */}
      <View style={styles.card}>
        <FlatList
          data={categories}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.row}>

              {/* ICON */}
              <View style={styles.iconBox}>
                <Text style={styles.iconText}>
                  {item.icon ?? '🚫'}
                </Text>
              </View>

              {/* NAME */}
              <Text style={styles.name}>{item.name}</Text>

              {/* ACTION */}
              <TouchableOpacity style={styles.deleteBtn} onPress={()=>{Deletecategory(item.id)}}>
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
          )}
        />
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>© Designed by Tanish</Text>
    </View>
  );
};

export default ViewCategory;

const styles = {
  header: {
    backgroundColor: '#2C2A4A',
    height: hp(24),
    borderBottomLeftRadius: wp(12),
    borderBottomRightRadius: wp(12),
    paddingHorizontal: wp(6),
    paddingTop: hp(6),
  },
  headerTitle: {
    color: '#F2AF6D',
    fontSize: wp(7),
    fontWeight: '800',
  },
  headerSub: {
    color: '#E6E4F0',
    fontSize: wp(4),
    marginTop: hp(1),
  },

  card: {
    backgroundColor: '#FFFFFF',
    marginTop: -hp(8),
    marginHorizontal: wp(5),
    borderRadius: wp(6),
    padding: wp(4),
    elevation: 12,
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F4F4FA',
    padding: wp(4),
    borderRadius: wp(4),
    marginBottom: hp(1.8),
  },

  iconBox: {
    height: hp(6),
    width: hp(6),
    borderRadius: hp(3),
    backgroundColor: '#F2AF6D',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: wp(4),
  },

  iconText: {
    fontSize: wp(5),
  },

  name: {
    flex: 1,
    fontSize: wp(4.2),
    fontWeight: '600',
    color: '#333',
  },

  deleteBtn: {
    backgroundColor: '#2C2A4A',
    paddingVertical: hp(0.8),
    paddingHorizontal: wp(4),
    borderRadius: wp(3),
  },

  deleteText: {
    color: '#F2AF6D',
    fontWeight: '700',
    fontSize: wp(3.2),
  },

  footer: {
    textAlign: 'center',
    fontSize: wp(3),
    color: '#AAA',
    marginBottom: hp(2),
  },
};
