import { useNavigation } from '@react-navigation/native'
import React, { useEffect, useRef } from 'react'
import { Animated, Image, Text, View } from 'react-native'
import { heightPercentageToDP as hp, widthPercentageToDP as wp  } from 'react-native-responsive-screen'
import { SafeAreaView } from 'react-native-safe-area-context'

const Splash = () => {
const navigation=useNavigation()
  const scaleAim=useRef(new Animated.Value(0)).current;
  const opicityAim=useRef(new Animated.Value(0)).current;

  useEffect(()=>{
    Animated.parallel([
Animated.spring(scaleAim,{
toValue:1,
speed:3,
bounciness:15,
useNativeDriver:true
}),
Animated.timing(opicityAim,{
  toValue:1,
  duration:400,
  useNativeDriver:true
  
})
    ]).start()

    const timer=setTimeout(()=>{
navigation.replace('Home')
    },3000)

    return()=>clearTimeout(timer)
  },[])




  return (
<SafeAreaView style={{flex:1, backgroundColor:'#f2af6d' }}>
  <View style={{flex:1, backgroundColor:'#f2af6d'}}>
   
    <View style={{flex:1, justifyContent:'center'}}>
 {/* <View style={{backgroundColor:'white', borderRadius:wp(50), height:wp(15), width:wp(15), position:'absolute', top:9, right:9}}>
<Image style={{resizeMode:'contain', height:wp(15), width:wp(15), alignSelf:'center', }} source={(require('../Assets/images/logo.png'))}></Image>

    </View> */}
<Animated.View style={{backgroundColor:'white', borderRadius:wp(50), height:wp(80), width:wp(80), alignSelf:'center', justifyContent:'center', transform:[{scale:scaleAim}]}}>
<Animated.Image style={{resizeMode:'contain', height:wp(85), width:wp(85), alignSelf:'center', opacity:opicityAim}} source={(require('../Assets/images/logo1.png'))}></Animated.Image>
    {/* <Text style={{textAlign:'center', fontWeight:'bold', fontSize:wp(9)}}>Expense Tracker</Text> */}
</Animated.View>
    </View>
  </View>
</SafeAreaView>
)
}

export default Splash