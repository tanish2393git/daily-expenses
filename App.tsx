import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import Splash from './src/screens/Splash'
import Home from './src/screens/Home'
import AddExpenses from './src/screens/AddExpenses'
import AddCategory from './src/screens/AddCategory'
import ViewCategory from './src/screens/ViewCategory'
const App = () => {
  const Stack=createNativeStackNavigator()
  
return(
<NavigationContainer>
  <Stack.Navigator>
    <Stack.Screen name='Splash' component={Splash} options={{headerShown:false}}/>
    <Stack.Screen name='Home' component={Home} options={{headerShown:false}}/>
    <Stack.Screen name='Add Expenses' component={AddExpenses} options={{headerShown:true}}/>
    <Stack.Screen name='Add Category' component={AddCategory} options={{headerShown:true}}/>
    <Stack.Screen name='View Category' component={ViewCategory} options={{headerShown:true}}/>


  </Stack.Navigator>
</NavigationContainer>
)
}

export default App


// ✅ React Native Expense Tracker (Step-by-Step Roadmap)
// (1+ साल अनुभव वाले डेवलपर के हिसाब से)
// ⭐ Total Time: लगभग 6 से 7 घंटे
// 🧭 STEP 1 — Project सेटअप (30 मिनट)
// क्या करना है:
// React Native CLI या Expo में प्रोजेक्ट बनाओ
// Navigation install करो
// फ़ोल्डर structure सेट करो
// फ़ोल्डर Structure:
// /src
//    /screens
//    /components
//    /storage
//    /charts
//    /utils
// 🧭 STEP 2 — Screens Create करना (2 घंटे)
// नीचे order में चलना है 👇
// 1️⃣ Home Dashboard Screen
// Time: 40–50 मिनट
// इस स्क्रीन पर दिखेगा:
// इस महीने का कुल खर्च
// Category-वाईज़ Pie Chart
// यह स्क्रीन सबसे पहले इसलिए बनाते हैं क्योंकि यह पूरा ऐप का main goal है।
// 2️⃣ Add Expense Screen
// Time: 40–50 मिनट
// इसमें Input होंगे:
// Amount
// Category (Picker)
// Note
// Date
// और "Save" button।
// Save करने पर ये डेटा AsyncStorage में सेव होगा।
// 3️⃣ Expense List Screen
// Time: 40–50 मिनट
// इसमें:
// FlatList
// Delete Button
// Edit Button (Optional)
// List से data delete → AsyncStorage अपडेट।
// 🔥 अब तक 3 स्क्रीन बन गई:
// ✔ Home
// ✔ Add Expense
// ✔ List
// 🧭 STEP 3 — AsyncStorage Setup (1 घंटा)
// काम:
// Data Save करना
// Data Read करना
// Data Update करना
// Delete करना
// एक File बनाओ
// src/storage/expenseStorage.js
// इसके अंदर functions बनाओ:
// export const saveExpense = async (expense) => {}
// export const getExpenses = async () => {}
// export const deleteExpense = async (id) => {}
// export const updateExpense = async (id, updated) => {}
// 🧭 STEP 4 — Chart Add करना (1 से 1.5 घंटे)
// Library Install:
// npm install react-native-svg react-native-svg-charts
// PieChart बनाना
// Home screen में PieChart लगाओ।
// Data format:
// const pieData = [
//   { key: 1, amount: 400, svg: { fill: "#ff6384" } },
//   { key: 2, amount: 300, svg: { fill: "#36a2eb" } },
// ];
// 🧭 STEP 5 — Filters (1 घंटा)
// Home screen और List screen दोनों में Filter:
// Today
// Weekly
// Monthly
// Category wise
// Filter लगाने के बाद चार्ट और list दोनों बदलनी चाहिए।
// 🧭 STEP 6 — Final Testing + UI Polish (30–45 मिनट)
// Data add, delete, edit check
// ऐप बंद करके खोलकर देखो data है या नहीं
// Chart सही दिख रहा है या नहीं
// Colors set करना
// Fonts, padding fix करना
// 📱 Final App Ready!
// Features:
// ✔ Expense Add
// ✔ List with delete
// ✔ Dashboard
// ✔ PieChart
// ✔ Filters
// ✔ AsyncStorage
// ✨ अब बताएँ
// क्या मैं आपको:
// Screens की पूरी UI का कोड दे दूँ?
// AsyncStorage वाला पूरा code दे दूँ?
// PieChart को AsyncStorage data से connect करके पूरा working example दे दूँ?
// जो चाहिए बता दीजिए!