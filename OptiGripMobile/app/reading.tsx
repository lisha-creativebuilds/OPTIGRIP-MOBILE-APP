import React,{useState} from "react";
import {View,Text,StyleSheet,Pressable,ScrollView,Alert} from "react-native";
import {CameraView,useCameraPermissions} from "expo-camera";
import * as Speech from "expo-speech";
import {uploadReading} from "../src/api";
export default function Reading(){
 const [perm,request]=useCameraPermissions(); const [text,setText]=useState("Point the Hub Camera at a document and tap Scan.");
 const [scanning,setScanning]=useState(false);
 if(!perm?.granted)return <View style={s.center}><Text style={s.h1}>Hub camera access</Text><Text style={s.sub}>Camera access is required to scan printed documents.</Text><Pressable style={s.btn} onPress={request}><Text style={s.btnText}>Allow camera</Text></Pressable></View>;
 async function scan(){setScanning(true); try{const result=await uploadReading("file:///document-camera-frame.jpg"); if(result?.text)setText(result.text); else setText("OCR service returned no text.");}catch(e){Alert.alert("OCR connection","Connect the Raspberry Pi OCR service to enable real scanning.");}finally{setScanning(false)}}
 function speak(){Speech.stop();Speech.speak(text,{rate:0.9});}
 return <ScrollView style={s.page}><View style={s.content}><Text style={s.h1}>Reading Studio</Text><Text style={s.sub}>Hub Camera • OCR • text-to-speech</Text>
 <View style={s.camera}><CameraView style={{flex:1}} facing="back"/></View>
 <View style={s.row}><Pressable style={s.btn} onPress={scan}><Text style={s.btnText}>{scanning?"Scanning…":"📷 Scan"}</Text></Pressable><Pressable style={s.secondary} onPress={speak}><Text>🔊 Read aloud</Text></Pressable></View>
 <View style={s.textbox}><Text style={s.text}>{text}</Text></View></View></ScrollView>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#F4F7FB"},content:{padding:20,paddingTop:58},h1:{fontSize:27,fontWeight:"800"},sub:{color:"#64748B",lineHeight:22},camera:{height:270,borderRadius:18,overflow:"hidden",marginTop:18},row:{flexDirection:"row",gap:10,marginTop:14},btn:{backgroundColor:"#315EFB",padding:14,borderRadius:12,alignItems:"center"},btnText:{color:"#fff",fontWeight:"800"},secondary:{backgroundColor:"#E8EEFC",padding:14,borderRadius:12,alignItems:"center"},textbox:{backgroundColor:"#fff",borderWidth:1,borderColor:"#DBE3EF",borderRadius:16,padding:18,marginTop:14},text:{fontSize:19,lineHeight:30},center:{flex:1,justifyContent:"center",padding:30,backgroundColor:"#F4F7FB"}});
