import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react'
import { Alert, Button, FlatList, Image, SafeAreaView, StatusBar, Text, TextInput, TouchableOpacity, View } from 'react-native'
import { Item } from 'react-native-paper/lib/typescript/components/Drawer/Drawer';
import { widthPercentageToDP as wp,heightPercentageToDP as hp} from 'react-native-responsive-screen'

const App = () => {
  const [task, setTask] = useState("");
  const [data, setData] = useState([]);

  // const data=[
  //   {
  //    id: '1',
  //   task: 'Today UI complete for food app',
  // },
  // {
  //   id: '2',
  //   task: 'Backend API integration pending',
  // },
  // {
  //   id: '3',
  //   task: 'Fix login screen validation',
  // },

  // ]
useEffect(()=>{
getdata()
},[])
const Dlete=async(id)=>{
try {
  
  const filteredData = data.filter(item => item.id !== id);
  setData(filteredData)
 await AsyncStorage.setItem('newData',JSON.stringify(filteredData))
} catch (error) {
  
}

}
  const addTask=async()=>{
    if (task.trim()==='') {
      Alert.alert('validation','empity input field')
      return
    }
    const newTask={
      id:Date.now().toString(),
      task:task
    };
 await AsyncStorage.setItem('newData',JSON.stringify([...data, newTask]))

    setData([...data, newTask]);       
    setTask('')      
  };

  const getdata=async()=>{
const storedata=await AsyncStorage.getItem('newData')
if (storedata !==null) {
  setData(JSON.parse(storedata))
}
  }
  return (
    <SafeAreaView style={{flex:1, backgroundColor:'white'}}>

   <View style={{flex:1, backgroundColor:'white'}}>
    <View style={{padding:wp('2')}}>
<View style={{backgroundColor:'white', padding:wp(2), elevation:5, borderRadius:wp(1), shadowOpacity:0, borderWidth:1, borderColor:'lightgray', borderStyle:'dotted'}}>
<Text style={{color:'red', fontSize:wp(5), fontWeight:'bold', textAlign:'center', textDecorationLine:'underline'}}>Add Task</Text>
<View style={{marginTop:wp(2), padding:wp(2) }}>
<TextInput
  style={{
    borderWidth: 1,
    borderColor: 'gray',
    padding: wp(2),
    borderRadius:wp(2)
    
  }}
  value={task}
  onChangeText={(text) => setTask(text)}
  placeholder="Enter task"
/>

<TouchableOpacity style={{backgroundColor:'red', padding:wp(3.5), alignItems:'center', marginTop:wp(4), borderRadius:wp(4), }} onPress={()=>addTask()}>
<Text style={{color:'white', fontWeight:'bold'}}>Save Task</Text>
</TouchableOpacity>
</View>

</View>
<View style={{marginTop:wp(3),backgroundColor:'white', padding:wp(2), elevation:5, borderRadius:wp(1), shadowOpacity:0, borderWidth:1, borderColor:'lightgray', }}>
  <Text style={{color:'black',  marginBottom:wp(2), fontWeight:'bold', fontSize:wp(5)}}>Task List:-</Text>
{data.length>0?(
<FlatList  data={data} 
keyExtractor={(Item)=>Item.id} 
renderItem={({item,index})=>(
  <>
  <View style={{ borderColor:'black', marginBottom:wp(2), flexDirection:'row', alignItems:'center',  backgroundColor:'white', padding:wp(2), elevation:5, borderRadius:wp(1), shadowOpacity:0, borderWidth:1, borderColor:'lightgray',}}>
  <Text>{index+1}.  </Text>
<View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center', flex:1}}>

  <Text >
    {item.task}
  </Text>
  <TouchableOpacity onPress={()=>{Dlete(item.id)}}>

  <Image style={{resizeMode:'contain', height:hp(3), width:wp(8)}} source={(require('./src/Assets/images/trash.png'))}></Image>
  </TouchableOpacity>
    </View>
</View>

  </>


)}

/>
):(
<Text style={{textAlign:'center'}} >No Data Avialable</Text>
)}

</View>

    </View>

   </View>
    </SafeAreaView>

  )
}

export default App