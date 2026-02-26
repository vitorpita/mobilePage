import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function Page() {
  return (
    <ScrollView style={styles.background}>
      <View style={styles.header}>
        <Text style={styles.username}>vitorpita</Text>
      </View>

      <View style={styles.statusBar}>
        <Text style={styles.statusText}>:) Definir seu status</Text>
      </View>

      <View style={styles.followersContainer}>
        <Text style={styles.followersText}>3 seguidores • 4 seguindo</Text>
      </View>

      <Text style={styles.sectionTitle}>Fixado</Text>

      <View style={styles.pinnedCard}>
        <Text style={styles.repoTitle}>bluemoon-web</Text>

        <View style={styles.repository}>
          <View style={styles.languageDot} />
          <Text style={styles.languageText}>TypeScript</Text>
        </View>
      </View>

      <View style={styles.menuItem}>
        <Text style={styles.menuText}>Repositórios</Text>
        <Text style={styles.menuCount}>15</Text>
      </View>

      <View style={styles.menuItem}>
        <Text style={styles.menuText}>Organizações</Text>
        <Text style={styles.menuCount}>0</Text>
      </View>

      <View style={styles.menuItem}>
        <Text style={styles.menuText}>Classificado com estrela</Text>
        <Text style={styles.menuCount}>1</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: "#0d1117",
    paddingHorizontal: 16,
  },

  header: {
    marginTop: 24,
  },

  username: {
    color: "#e6edf3",
    fontSize: 24,
    fontWeight: "bold",
  },

  statusBar: {
    marginTop: 20,
    backgroundColor: "#21262d",
    padding: 10,
    borderRadius: 6,
  },

  statusText: {
    color: "#c9d1d9",
    fontSize: 14,
  },

  followersContainer: {
    marginTop: 16,
  },

  followersText: {
    color: "#8b949e",
    fontSize: 14,
  },

  sectionTitle: {
    marginTop: 32,
    marginBottom: 12,
    color: "#e6edf3",
    fontSize: 18,
    fontWeight: "bold",
  },

  pinnedCard: {
    backgroundColor: "#161b22",
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: "#30363d",
  },

  repoTitle: {
    color: "#e6edf3",
    fontSize: 16,
    fontWeight: "bold",
  },

  repository: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
  },

  languageDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#3178c6",
    marginRight: 6,
  },

  languageText: {
    color: "#8b949e",
    fontSize: 13,
  },

  menuItem: {
    marginTop: 16,
    backgroundColor: "#161b22",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#30363d",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  menuText: {
    color: "#e6edf3",
    fontSize: 15,
  },

  menuCount: {
    color: "#8b949e",
    fontSize: 14,
  },
});
