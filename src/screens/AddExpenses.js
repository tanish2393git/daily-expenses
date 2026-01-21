import AsyncStorage from '@react-native-async-storage/async-storage'
import React, { useEffect, useState } from 'react'
import { FlatList, Image, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { heightPercentageToDP as hp, widthPercentageToDP as wp } from 'react-native-responsive-screen'

const AddExpenses = () => {
  const [categorys,setCategorie]=useState([])
  const [slectedcategory,setslectedcategory]=useState('')
  const [Search,setsearch]=useState('')
  const [ammount,setAmmount]=useState('')
  const [note,setnote]=useState('')
  const [date,setdate]=useState('')

  const [filterdata,setFilterdata]=useState([])

  const [modalvisible,setmodalvisible]=useState(false)
  
useEffect(()=>{
  category()
},[])
  const category=async()=>{
    const storeddata=await AsyncStorage.getItem('categorey')
    const parsdata=JSON.parse(storeddata)
    if (parsdata) {
      setCategorie(parsdata)
      setFilterdata(parsdata)
    }
    // console.log('parsdata',parsdata)
  }
const search=async(text)=>{
   setsearch(text)
  const filterdata= categorys.filter(
    item=>item.name.toLowerCase().includes(text.toLowerCase())
  )
setFilterdata(filterdata);
}

  return (
<View style={{flex:1, backgroundColor:'#f2af6d'}}>
    <View style={{alignItems:'center', backgroundColor:'#f2af6d', paddingVertical:hp(2.5)}}>

 <Text
          style={{
            fontSize: wp(6),
            fontWeight: 'bold',
            color: '#2b2b2b',
          }}
        >
          Add Expense
        </Text>

          <Text
          style={{
            fontSize: wp(3.5),
            color: '#5a3d1a',
            marginTop: hp(0.5),
          }}
        >
          Track your daily spending
        </Text>
    </View>

    <View style={{flex:1, backgroundColor:'white', marginTop:hp(2),elevation:8,borderTopLeftRadius:wp(8), borderTopRightRadius:wp(8),padding:wp(5)}}>
<Text style={{fontWeight:'600', fontSize:wp(3.9), color:'#444', marginTop:hp(2), marginBottom:hp(0.8)}}>Ammount</Text>
<TextInput onChangeText={setAmmount} value={ammount} keyboardType='numeric' style={{borderWidth:1, paddingHorizontal:wp(4), paddingVertical:hp(1.4), borderRadius:wp(2),  backgroundColor: '#f9f9f9', fontSize:wp(3.8)}} placeholder='Enter Ammount'/>
    
    <Text style={{fontWeight:'600', fontSize:wp(3.9), color:'#444', marginTop:hp(2), marginBottom:hp(0.8)}}>Category</Text>
{/* <TextInput keyboardType='numeric' style={{borderWidth:1, paddingHorizontal:wp(4), paddingVertical:hp(1.4), borderRadius:wp(2),  backgroundColor: '#f9f9f9', fontSize:wp(3.8)}} placeholder="Food, Travel, Shopping..."/> */}
<TouchableOpacity style={dropdown} onPress={()=>{setmodalvisible(true)}}>

          <Text style={{ fontSize: wp(3.8), color: slectedcategory ? '#000' : '#999'}}>
            {slectedcategory
            ?`${slectedcategory.icon?? '🚫'}  ${slectedcategory.name}`:'Food, Travel, Shopping...'
            }
            </Text>

<Image source={require('../Assets/images/down-arrow.png')} style={{height:hp(2), width:wp(5),resizeMode:'contain',tintColor:'black'}}></Image>

</TouchableOpacity>
    <Text style={{fontWeight:'600', fontSize:wp(3.9), color:'#444', marginTop:hp(2), marginBottom:hp(0.8)}}>Note</Text>
<TextInput onChange={setnote} value={note} keyboardType='numeric' style={{borderWidth:1, paddingHorizontal:wp(4), paddingVertical:hp(1.4), borderRadius:wp(2),  backgroundColor: '#f9f9f9', fontSize:wp(3.8), height:hp(8)}} placeholder="Optional note" multiline/>
   
   
    <Text style={{fontWeight:'600', fontSize:wp(3.9), color:'#444', marginTop:hp(2), marginBottom:hp(0.8)}}>Date</Text>
<TextInput onChangeText={setdate} value={date} keyboardType='numeric' style={{borderWidth:1, paddingHorizontal:wp(4), paddingVertical:hp(1.4), borderRadius:wp(2),  backgroundColor: '#f9f9f9', fontSize:wp(3.8)}} placeholder="DD / MM / YYYY"/>

<TouchableOpacity style={{backgroundColor:'#f2af6d',  paddingVertical:hp('1.8'), marginTop:hp(4), elevation:5, borderRadius:wp(3)}}>

    <Text style={{textAlign:'center', fontWeight:'bold', fontSize:wp(4.5),color: 'black',}}>Save Expense</Text>
</TouchableOpacity>

   <Text
          style={{
            marginTop: hp(4),
            textAlign: 'center',
            fontSize: wp(3.2),
            color: '#777',
          }}
        >
          © Designed by Tanish
        </Text>
    </View>
        <Modal visible={modalvisible} transparent animationType='slide'>
          <View style={{ flex:1,backgroundColor:'rgba(0,0,0,0.4)', justifyContent:'center', padding:wp(6)}}>

<View style={styles.modalcard}>
  <Text style={{fontWeight:'bold', fontSize:wp(4.5), marginBottom:wp(3)}}>Select Category</Text>
  <TextInput style={{borderWidth:1, paddingHorizontal:wp(3), paddingVertical:hp(1.2), borderRadius:wp(2),backgroundColor:'#f9f9f9', marginBottom:hp(1.5)}} placeholder='Search category....' value={Search} onChangeText={search}/>
  <FlatList  data={filterdata} 
  keyExtractor={(item)=>item.id}
  showsVerticalScrollIndicator={false}
  renderItem={({item})=>(
    <TouchableOpacity onPress={()=>{setmodalvisible(false),setslectedcategory(item)}} style={{flexDirection:'row', alignItems:'center', paddingVertical:hp(1.4), borderBottomWidth:0.5, borderColor:'#ddd'}}>
<Text style={{fontSize:wp(5), marginRight:wp(4)}}>{item.icon??'🚫'}</Text>
<Text style={{fontSize:wp(4)}}>{item.name}</Text>


    </TouchableOpacity>
  )}
   ListEmptyComponent={
                <Text style={{ textAlign: 'center', marginTop: hp(2), color: '#888' }}>
                  No category found
                </Text>
              }
  />
    <TouchableOpacity style={{backgroundColor:'red', alignSelf:'center', paddingVertical:hp(1.5), paddingHorizontal:wp(5), borderRadius:wp(2)}} onPress={() => setmodalvisible(false)}>
              <Text style={cancelText}>Cancel</Text>
            </TouchableOpacity>
</View>
          </View>

        </Modal>
        </View>
)
}
const dropdown={
  // padding:22,
  paddingVertical:hp(1.4),paddingHorizontal:wp(4),justifyContent:'space-between',alignItems:'center',
  borderWidth:1,borderRadius:wp(2),backgroundColor:'#f9f9f9',flexDirection:'row',
  
}
export default AddExpenses;
const styles=StyleSheet.create({
  modalcard:{
    backgroundColor:'white',
    borderRadius:wp(4),
    maxHeight:'75%',
    padding:wp(4),
    borderWidth:1,
    borderColor:'black'
  },
  
})
const cancelText = {
  textAlign: 'center',
  // marginTop: hp(2),
  fontWeight: 'bold',
  color:'white'
}
