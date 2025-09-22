import { Text, View } from "react-native";
import * as SQLite from "expo-sqlite";
import { useEffect } from "react";

const db = SQLite.openDatabase("notes.db");

export default function Index() {
  useEffect(() => {
    //cria a tabela caso não exista
    db.transaction((tx) => {
      tx.executeSql(
        "create table if not exists notes (id integer primary key autoincrement, title text not null, note text, data text)"
      );
    });
  }, []);
  return (
    <View>
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
      }}
    </View>
    
  )
}