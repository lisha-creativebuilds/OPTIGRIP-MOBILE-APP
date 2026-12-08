import React,{useState} from "react";
import {View,Text,StyleSheet,Pressable,TextInput,Alert,ScrollView} from "react-native";
import {CameraView,useCameraPermissions} from "expo-camera";
import {saveNotebook} from "../src/storage";
import {sendWritingSession} from "../src/api";
export default function Writing(){
 const [perm,request]=useCameraPermissions(); const [haptic,setHaptic]=useState(true); const [text,setText]=useState("");
 if(!perm?.granted)return <View style={s.center}><Text style={s.h1}>Pen camera access</Text><Text style={s.sub}>Camera access is needed for the live writing workflow.</Text><Pressable style={s.btn} onPress={request}><Text style={s.btnText}>Allow camera</Text></Pressable></View>;
 async function save(){await saveNotebook("Writing Session",text); try{await sendWritingSession({text,createdAt:new Date().toISOString()})}catch{} Alert.alert("Saved","Writing session saved.");}
 return <ScrollView style={s.page}><View style={s.content}><Text style={s.h1}>Live Writing</Text><Text style={s.sub}>Pen camera + IMU guidance</Text>
 <View style={s.camera}><CameraView style={{flex:1}} facing="back"/><View style={s.cross}/></View>
 <View style={s.banner}><Text>● Pen tracking active</Text><Text>Haptics: {haptic?"ON":"OFF"}</Text></View>
 <TextInput value={text} onChangeText={setText} multiline placeholder="Digitized handwriting appears here..." style={s.input}/>
 <View style={s.row}><Pressable style={s.btn} onPress={save}><Text style={s.btnText}>Save Session</Text></Pressable><Pressable style={s.secondary} onPress={()=>setHaptic(!haptic)}><Text>Haptics {haptic?"ON":"OFF"}</Text></Pressable></View>
 </View></ScrollView>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#F4F7FB"},content:{padding:20,paddingTop:58},h1:{fontSize:27,fontWeight:"800"},sub:{color:"#64748B",lineHeight:22},camera:{height:260,borderRadius:18,overflow:"hidden",marginTop:18,backgroundColor:"#111"},cross:{position:"absolute",left:"48%",top:"48%",width:25,height:25,borderWidth:2,borderColor:"#fff"},banner:{backgroundColor:"#fff",padding:14,borderRadius:14,marginTop:12,flexDirection:"row",justifyContent:"space-between"},input:{marginTop:14,minHeight:220,backgroundColor:"#fff",borderWidth:1,borderColor:"#DBE3EF",borderRadius:15,padding:16,fontSize:18,textAlignVertical:"top"},row:{flexDirection:"row",gap:10,marginTop:14},btn:{backgroundColor:"#315EFB",padding:14,borderRadius:12,alignItems:"center"},btnText:{color:"#fff",fontWeight:"800"},secondary:{backgroundColor:"#E8EEFC",padding:14,borderRadius:12,alignItems:"center"},center:{flex:1,justifyContent:"center",padding:30,backgroundColor:"#F4F7FB"}});
