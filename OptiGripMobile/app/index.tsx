import React,{useEffect,useState} from "react";
import {View,Text,StyleSheet,Pressable,ScrollView,Alert} from "react-native";
import {useRouter} from "expo-router";
import {getStatus} from "../src/api";

const blue="#315EFB";
export default function Home(){
 const router=useRouter(); const [status,setStatus]=useState<any>({});
 useEffect(()=>{getStatus().then(setStatus).catch(()=>setStatus({offline:true}));},[]);
 const go=(p:string)=>router.push(p as any);
 return <ScrollView style={s.page} contentContainerStyle={s.content}>
  <Text style={s.brand}>Opti<Text style={{color:blue}}>Grip</Text></Text>
  <Text style={s.h1}>Your assistive workspace</Text>
  <Text style={s.sub}>Reading and writing support, connected to your OptiGrip hardware.</Text>
  <View style={s.grid}>
   <Card title="Pi 5 Hub" value={status.offline?"Offline":"Connected"} ok={!status.offline}/>
   <Card title="Hub Camera" value={status.offline?"—":"Ready"} ok={!status.offline}/>
   <Card title="Pen Camera" value={status.offline?"—":"Ready"} ok={!status.offline}/>
   <Card title="Battery" value={status.battery ? `${status.battery}%`:"—"} ok/>
  </View>
  <Action icon="✍️" title="Start Writing" text="Live guidance and handwriting digitization" onPress={()=>go("/writing")}/>
  <Action icon="📖" title="Scan & Read" text="Capture a page and read it aloud" onPress={()=>go("/reading")}/>
  <Action icon="🗂️" title="My Notebooks" text="Saved notes and reading archive" onPress={()=>go("/notebooks")}/>
  <Text style={s.section}>Device</Text>
  <Action icon="⚙️" title="Device & calibration" text="Pi connection, haptics, camera and lighting" onPress={()=>go("/device")}/>
  <Action icon="🧑‍⚕️" title="Accessibility profile" text="Caregiver setup and personalized defaults" onPress={()=>go("/care")}/>
 </ScrollView>
}
function Card({title,value,ok}:{title:string,value:string,ok:boolean}){return <View style={s.card}><Text style={s.small}>{title}</Text><Text style={s.value}>{value}</Text><Text style={{color:ok?"#159957":"#d97706"}}>● {ok?"Ready":"Check connection"}</Text></View>}
function Action({icon,title,text,onPress}:{icon:string,title:string,text:string,onPress:()=>void}){return <Pressable onPress={onPress} style={({pressed})=>[s.action,pressed&&{opacity:.7}]}><Text style={s.icon}>{icon}</Text><View style={{flex:1}}><Text style={s.actionTitle}>{title}</Text><Text style={s.sub}>{text}</Text></View><Text style={s.arrow}>›</Text></Pressable>}
const s=StyleSheet.create({page:{flex:1,backgroundColor:"#F4F7FB"},content:{padding:22,paddingTop:58,paddingBottom:40},brand:{fontSize:30,fontWeight:"800"},h1:{fontSize:26,fontWeight:"800",marginTop:18},sub:{color:"#64748B",fontSize:15,lineHeight:22},grid:{flexDirection:"row",flexWrap:"wrap",gap:12,marginVertical:22},card:{backgroundColor:"#fff",borderWidth:1,borderColor:"#DBE3EF",borderRadius:16,padding:15,width:"48%"},small:{color:"#64748B"},value:{fontSize:21,fontWeight:"800",marginVertical:6},action:{backgroundColor:"#fff",borderWidth:1,borderColor:"#DBE3EF",borderRadius:16,padding:17,marginBottom:12,flexDirection:"row",alignItems:"center"},icon:{fontSize:27,marginRight:14},actionTitle:{fontSize:17,fontWeight:"800"},arrow:{fontSize:30,color:"#64748B"},section:{fontSize:19,fontWeight:"800",marginTop:15,marginBottom:12}});
