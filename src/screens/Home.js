import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen'
import { SafeAreaView } from 'react-native-safe-area-context'
import MarqueeView from 'react-native-marquee-view';
import { useNavigation } from '@react-navigation/native';



const Home = () => {
  const navigation=useNavigation()
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'#F7F7F7'}}>


<View style={{backgroundColor:'#f2af6d', flex:1}}>
    <View style={{backgroundColor:'white', paddingVertical:wp(2.5), paddingHorizontal:wp(2), elevation:5, shadowOpacity:0.2, shadowOffset:5, shadowRadius:0.5, padding:wp(0), borderBottomLeftRadius:wp(0), borderBottomRightRadius:wp(0),   shadowColor: '#000',borderBottomWidth:1, borderColor:'lightgray',
  shadowOpacity: 0.2,
  shadowOffset: { width: 0, height: 3 },
  shadowRadius: 5,}}>
    <View style={{flexDirection:'row', alignItems:'center', gap:wp(2), justifyContent:'space-between'}}>

<Image style={{resizeMode:'contain', height:hp(5), width:wp(12), }} source={require('../Assets/images/spending-2.png')}></Image>
    <Text style={{ fontWeight:'bold', fontSize:wp(5.8)}}>Daily Expenses</Text>
<Image style={{resizeMode:'contain', height:hp(4), width:wp(10), }} source={require('../Assets/images/bell-2.png')}></Image>

    </View>
    </View>

    <View style={{ marginTop:wp(0), backgroundColor:'white', padding:wp(4), borderBottomWidth:1, borderColor:'gray',elevation:5, shadowOpacity:0.2, shadowOffset:5, shadowRadius:0.5, shadowColor: '#000'}}>
      <Image style={{resizeMode:'stretch', height:hp('15%'), width:wp('97%'), borderRadius:wp(2), alignSelf:'center' }} source={require('../Assets/images/banner.jpg')}></Image>
  
  <View style={{flexDirection:'row', justifyContent:'space-around', marginTop:wp(4)}}>
    <TouchableOpacity onPress={()=>{navigation.navigate('Add Category')}} style={{backgroundColor:'#222', alignSelf:'center', padding:wp(3), borderTopRightRadius:wp(2), borderBottomLeftRadius:wp(2), borderWidth:1, flexDirection:'row', gap:wp(2), alignSelf:'center'}}>
      <Image style={{resizeMode:'contain', height:hp('2%'), width:wp('5'), boalignSelf:'center', tintColor:'white'}} source={require('../Assets/images/add.png')}></Image>
            <Text style={{color:'white', fontWeight:'bold'}}>Add Category</Text>
    </TouchableOpacity>

      <TouchableOpacity onPress={()=>{navigation.navigate('View Category')}} style={{backgroundColor:'#222', alignSelf:'center', padding:wp(3), borderTopRightRadius:wp(2), borderBottomLeftRadius:wp(2), borderWidth:1, flexDirection:'row', gap:wp(2), alignSelf:'center'}}>
      <Image style={{resizeMode:'contain', height:hp('2%'), width:wp('5'), boalignSelf:'center', tintColor:'white'}} source={require('../Assets/images/search.png')}></Image>
            <Text style={{color:'white', fontWeight:'bold'}}>View Category</Text>
    </TouchableOpacity>
  </View>
    </View>
    <MarqueeView speed={0.2}>
  <Text style={{ fontSize: 20,  marginTop:wp(1.5),marginBottom:wp(1.5), fontWeight:'600'}}>
🔔  Welcome to Daily Expense App — Track your expenses easily!
  </Text>
</MarqueeView>
    <View style={{ marginTop:wp(0), backgroundColor:'white',flex:1, padding:wp(4), borderTopWidth:1, borderColor:'gray',elevation:5, shadowOpacity:0.2, shadowOffset:5, shadowRadius:0.5, shadowColor: '#000'}}>
<View style={{flexDirection:'row', alignItems:'center', justifyContent:'flex-start', columnGap:wp(3.5),rowGap:wp(3.5), flexWrap:'wrap', marginTop:wp(3)}}>
  <TouchableOpacity onPress={()=>navigation.navigate('Add Expenses')} style={{backgroundColor:'white', width:'48%',alignItems:'center', elevation:6, shadowOpacity:0.2, shadowOffset:2, shadowColor:'black', padding:wp(7), borderRadius:10, borderWidth:0.5,borderColor:'lightgray',marginBottom:wp(1)}}>
<Image source={require('../Assets/images/young-boy-counting-savings-money-600nw-2501991953.jpg-removebg-preview.png')} style={{resizeMode:'stretch', height:hp(8), width:wp(25), alignSelf:'center', marginBottom:wp(1)}}></Image>
    <Text style={{color:'black',fontWeight:'bold', marginTop:wp(2), alignItems:'center',fontSize:wp(4)}}>Add Expense</Text>
  </TouchableOpacity>

    <TouchableOpacity style={{backgroundColor:'white', width:'48%', alignItems:'center', elevation:6, shadowOpacity:0.2, shadowOffset:2, shadowColor:'black', padding:wp(7), borderRadius:10, borderWidth:0.5,borderColor:'lightgray',marginBottom:wp(1)}}>
<Image source={require('../Assets/images/expenseslist.png')} style={{resizeMode:'contain', height:hp(8), width:wp(29), alignSelf:'center',marginBottom:wp(1)}}></Image>
    <Text style={{color:'black',fontWeight:'bold', marginTop:wp(2), alignItems:'center',fontSize:wp(4)}}>Expense List</Text>
  </TouchableOpacity>

    <TouchableOpacity style={{backgroundColor:'white', width:'48%', alignItems:'center', elevation:6, shadowOpacity:0.2, shadowOffset:2, shadowColor:'black', padding:wp(7), borderRadius:10, borderWidth:0.5,borderColor:'lightgray',marginBottom:wp(1)}}>
<Image source={require('../Assets/images/monthly.png')} style={{resizeMode:'contain', height:hp(8), width:wp(28), alignSelf:'center',marginBottom:wp(1)}}></Image>
    <Text style={{color:'black',fontWeight:'bold', marginTop:wp(2), alignItems:'center',fontSize:wp(4)}}>Monthly Report</Text>
  </TouchableOpacity>
     <TouchableOpacity style={{backgroundColor:'white', width:'48%', alignItems:'center', elevation:6, shadowOpacity:0.2, shadowOffset:2, shadowColor:'black', padding:wp(7), borderRadius:10, borderWidth:0.5,borderColor:'lightgray',marginBottom:wp(1)}}>
<Image source={require('../Assets/images/annual.png')} style={{resizeMode:'contain', height:hp(8), width:wp(28), alignSelf:'center',marginBottom:wp(1)}}></Image>
    <Text style={{color:'black',fontWeight:'bold', marginTop:wp(2), alignItems:'center',fontSize:wp(4)}}>Annual Report</Text>
  </TouchableOpacity>
</View>

<Text
  style={{
    marginTop: hp(5),
    textAlign: 'center',
    fontSize: wp(3.2),
    color: '#777',
    letterSpacing: 0.6,
    fontWeight: '500',
  }}
>
  © Designed by Tanish
</Text>
</View>
</View>
    </SafeAreaView>
)
}

export default Home