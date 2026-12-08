import AsyncStorage from "@react-native-async-storage/async-storage";
export async function saveNotebook(name:string, text:string) {
  const raw = await AsyncStorage.getItem("optigrip.notebooks");
  const items = raw ? JSON.parse(raw) : [];
  items.unshift({id:Date.now().toString(), name, text, updatedAt:new Date().toISOString()});
  await AsyncStorage.setItem("optigrip.notebooks", JSON.stringify(items));
}
export async function getNotebooks() {
  const raw = await AsyncStorage.getItem("optigrip.notebooks");
  return raw ? JSON.parse(raw) : [];
}
