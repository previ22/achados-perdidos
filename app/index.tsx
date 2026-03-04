import { Link } from "expo-router";
import { Dimensions, FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const itens = [

  {
    id: 1,
    produto: "Mochila vermelha",
    subtitle: "Quadra de esportes · ADM",
    status: "PERDIDO",
    text: "🎒"
  },
  {
    id: 2,
    produto: "Chaveiro",
    subtitle: "Sala da Isabel",
    status: "ENCONTRADO",
    text: "🔑"
  },
  {
    id: 3,
    produto: "Óculos de grau",
    subtitle: "Sala da Isabel",
    status: "RETIRADO",
    text: "👓"
  }
];

export default function Index() {
  return (
    <SafeAreaView style={style.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View>
          <View style={style.titleContainer}>
            <Text style={style.title}>Achados</Text>
            <Text style={style.title2}> & Perdidos</Text>
          </View>
          <Text style={style.welcomeText}>
            SENAI - Ricardo Lerner · 3 itens ativos
          </Text>
        </View>


        <View style={style.section}>
          <FlatList
            data={itens}
            scrollEnabled={false}
            renderItem={({ item }) => (

              <Link href={"/item/mochila"}>

                <View style={style.card}>
                  <View style={{ flex: 1 }}>
                    <Text style={style.text}>{item.text}</Text>
                    <Text style={style.cardTitle}>{item.produto}</Text>
                    <Text style={style.cardSubtitle}>{item.subtitle}</Text>
                  </View>

                  <View style={style.status}>
                    <Text style={[
                      style.itemStatus,
                      item.status === "ENCONTRADO" && style.itemStatusAtivo
                    ]}>{item.status}</Text>
                  </View>
                </View>
              </Link>
            )} />
        </View>

      </ScrollView>
    </SafeAreaView>




  )
}

const style = StyleSheet.create({

  container: {
    paddingTop: 10,
    paddingHorizontal: 15,
    backgroundColor: "#e8dfdf",
    flex: 1,
  },

  titleContainer: {
    flexDirection: "row",
  },
  title: {
    color: "#000000",
    fontSize: 22,
    fontWeight: "bold",
  },
  title2: {
    color: "#c94b3c",
    fontSize: 22,
    fontWeight: "bold",

  },
  welcomeText: {
    color: "#777",
    fontSize: 15,
    marginBottom: 28,
  },
  section: {
    marginBottom: 45,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
    gap: 15,
    backgroundColor: "#fff",
  },
  cardText: {
    width: 56,
    height: 56,
    borderRadius: 12,
  },
  cardTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#000000",
  },
  cardSubtitle: {
    color: "#777",
    fontSize: 13,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  itemStatus: {
    fontSize: 12,
    color: "#b91717",
    backgroundColor: "#ee8d8da6",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10
  },
  itemStatusAtivo: {
    color: "#309c15",
    backgroundColor: "#8dee9a94",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 10
  },
  text: {
    padding: 10,
    backgroundColor: "#a09292",
    alignItems: "center",
    borderRadius: 5,
    width: 40
  }
})
