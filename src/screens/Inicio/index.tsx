
import React from "react";

import {
  View,
  ScrollView,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";


export default function Inicio({ navigation }) {

 

  const sessoes = [
    {
      titulo: "App de mentoria",
      descricao: "Tempestade · 5 pessoas",
      imagem:
        "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/hvf52hyl_expires_30_days.png",
      progresso: 1,
    },
    {
      titulo: "Feira de ciências",
      descricao: "Garoa · 3 pessoas",
      imagem:
        "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/8w78dirn_expires_30_days.png",
      progresso: 0,
    },
  ];


  // ITEM DO MENU INFERIOR

  const MenuItem = ({ titulo, imagem, ativo, destino }) => (
    <TouchableOpacity
      style={styles.menuItem}
      onPress={() => navigation.navigate(destino)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: imagem }}
        style={styles.iconeMenu}
        resizeMode="contain"
      />

      <Text
        style={[
          styles.textoMenu,
          ativo && styles.textoMenuAtivo,
        ]}
      >
        {titulo}
      </Text>

      {ativo && <View style={styles.indicadorAtivo} />}
    </TouchableOpacity>
  );


  return (
    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >

      {/* CONTEÚDO PRINCIPAL */}

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.conteudo}
        showsVerticalScrollIndicator={false}
      >

        {/* CABEÇALHO */}

        <View style={styles.cabecalho}>

          <View>
            <Text style={styles.saudacao}>
              Olá, Guilherme.
            </Text>

            <Text style={styles.subtitulo}>
              Que tempestade vamos criar hoje?
            </Text>
          </View>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => alert("Perfil")}
            activeOpacity={0.8}
          >
            <Text style={styles.avatarTexto}>G</Text>
          </TouchableOpacity>

        </View>


        {/* CARTÃO NOVA SESSÃO */}

        <View style={styles.cartaoPrincipal}>

          <View style={styles.principalTopo}>

            <View style={styles.principalTexto}>

              <Text style={styles.etiqueta}>
                NOVA SESSÃO
              </Text>

              <Text style={styles.tituloPrincipal}>
                Comece uma sessão de ideação
              </Text>

            </View>

            <Image
              source={{
                uri: "https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/4a6cphyw_expires_30_days.png",
              }}
              style={styles.imagemPrincipal}
              resizeMode="contain"
            />

          </View>

          <Text style={styles.descricaoPrincipal}>
            Escolha a técnica certa e ouça todas as vozes da equipe.
          </Text>

          <TouchableOpacity
            style={styles.botaoPrincipal}
            onPress={() => navigation.navigate("NovaSessao")}
            activeOpacity={0.8}
          >
            <Text style={styles.textoBotao}>
              Nova tempestade
            </Text>

            <Text style={styles.setaBotao}>
              →
            </Text>
          </TouchableOpacity>

        </View>


        {/* SESSÕES EM ANDAMENTO */}

        <View style={styles.secaoTitulo}>

          <Text style={styles.tituloSecao}>
            Em andamento
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate("TrilhaDaSessao")}
          >
            <Text style={styles.verTodas}>
              Ver todas →
            </Text>
          </TouchableOpacity>

        </View>


        {/* CARTÕES DAS SESSÕES */}

        {sessoes.map((sessao) => (

          <TouchableOpacity
            key={sessao.titulo}
            style={styles.cartaoSessao}
            activeOpacity={0.8}
            onPress={() => navigation.navigate("TrilhaDaSessao")}
          >

            <Image
              source={{ uri: sessao.imagem }}
              style={styles.imagemSessao}
              resizeMode="cover"
            />

            <View style={styles.infoSessao}>

              <Text style={styles.nomeSessao}>
                {sessao.titulo}
              </Text>

              <Text style={styles.descricaoSessao}>
                {sessao.descricao}
              </Text>

              <View style={styles.barraProgresso}>

                {[0, 1, 2, 3].map((item) => (

                  <View
                    key={item}
                    style={[
                      styles.barra,
                      {
                        backgroundColor:
                          item < sessao.progresso
                            ? "#2788A1"
                            : "#C9CEF5",
                      },
                    ]}
                  />

                ))}

              </View>

            </View>

            <Text style={styles.setaSessao}>
              ›
            </Text>

          </TouchableOpacity>

        ))}

        <View style={{ height: 15 }} />

      </ScrollView>


      {/* MENU INFERIOR COM NUVEM VETORIAL */}

      <View style={styles.menuNuvemContainer}>

        {/* SILHUETA ÚNICA DA NUVEM */}

        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 1499 452"
          preserveAspectRatio="none"
          style={styles.nuvemSvg}
        >

          <Path
            d="
              M 1498 200
              L 1490 170
              L 1476 146
              L 1451 125
              L 1422 114
              L 1417 87
              L 1400 57
              L 1380 38
              L 1349 23
              L 1309 18
              L 1255 31
              L 1216 54
              L 1190 87
              L 1176 79
              L 1142 71
              L 1118 72
              L 1101 78
              L 1076 48
              L 1040 35
              L 1004 36
              L 973 52
              L 959 30
              L 944 17
              L 924 7
              L 894 0
              L 869 1
              L 829 16
              L 812 28
              L 769 74
              L 735 56
              L 710 52
              L 683 59
              L 654 75
              L 627 39
              L 587 21
              L 555 23
              L 526 32
              L 480 60
              L 447 27
              L 413 11
              L 359 15
              L 312 40
              L 294 25
              L 261 10
              L 236 6
              L 216 9
              L 178 26
              L 150 52
              L 128 46
              L 105 47
              L 71 57
              L 45 72
              L 32 89
              L 2 171
              L 0 199
              L 6 238
              L 32 282
              L 21 314
              L 24 340
              L 58 394
              L 82 417
              L 100 427
              L 126 433
              L 153 431
              L 177 422
              L 203 404
              L 241 424
              L 287 429
              L 324 417
              L 351 393
              L 379 415
              L 409 426
              L 455 423
              L 498 406
              L 538 438
              L 594 451
              L 613 448
              L 639 436
              L 662 419
              L 683 395
              L 747 407
              L 774 406
              L 804 395
              L 828 432
              L 847 442
              L 875 448
              L 905 446
              L 934 435
              L 952 420
              L 969 394
              L 1007 422
              L 1058 432
              L 1104 422
              L 1145 391
              L 1175 411
              L 1208 419
              L 1256 414
              L 1288 394
              L 1306 418
              L 1331 434
              L 1366 443
              L 1401 440
              L 1441 419
              L 1464 388
              L 1471 329
              L 1467 312
              L 1457 299
              L 1491 251
              L 1497 232
              Z
            "
            fill="#FFFFFF"
          />

        </Svg>


        {/* ÍCONES E TEXTOS SOBRE A NUVEM */}

        <View style={styles.menuNuvemConteudo}>

          <MenuItem
            titulo="Início"
            imagem="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/l8xdb78c_expires_30_days.png"
            ativo={true}
            destino="Inicio"
          />

          <MenuItem
            titulo="Backlog"
            imagem="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/aor1fki9_expires_30_days.png"
            ativo={false}
            destino="BacklogLeve"
          />

          <MenuItem
            titulo="Equipes"
            imagem="https://storage.googleapis.com/tagjs-prod.appspot.com/v1/MgU9hQXr7P/8ygnbu01_expires_30_days.png"
            ativo={false}
            destino="EquipeTodasAsVozes"
          />

        </View>

      </View>

    </SafeAreaView>
  );
}



// ==========================================
// ESTILOS
// ==========================================

const styles = StyleSheet.create({

  // TELA

  container: {
    flex: 1,
    backgroundColor: "#EEF0FF",
  },

  scroll: {
    flex: 1,
  },

  conteudo: {
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 12,
  },


  // CABEÇALHO

  cabecalho: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },

  saudacao: {
    color: "#242031",
    fontSize: 27,
    fontWeight: "bold",
    letterSpacing: -0.7,
  },

  subtitulo: {
    color: "#696575",
    fontSize: 13,
    marginTop: 5,
  },

  avatar: {
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: "#B96CFF",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarTexto: {
    color: "#060B3A",
    fontSize: 18,
    fontWeight: "bold",
  },


  // CARTÃO PRINCIPAL

  cartaoPrincipal: {
    backgroundColor: "#001393",
    borderRadius: 22,
    padding: 19,
    marginBottom: 25,
  },

  principalTopo: {
    flexDirection: "row",
    alignItems: "center",
  },

  principalTexto: {
    flex: 1,
  },

  etiqueta: {
    color: "#98ED0B",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.2,
    marginBottom: 8,
  },

  tituloPrincipal: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "bold",
    lineHeight: 25,
  },

  imagemPrincipal: {
    width: 83,
    height: 83,
    marginLeft: 7,
  },

  descricaoPrincipal: {
    color: "#C9CEF5",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 9,
    marginBottom: 15,
  },

  botaoPrincipal: {
    backgroundColor: "#98ED0B",
    borderRadius: 13,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  textoBotao: {
    color: "#060B3A",
    fontSize: 13,
    fontWeight: "bold",
  },

  setaBotao: {
    color: "#060B3A",
    fontSize: 17,
    fontWeight: "bold",
    marginLeft: 9,
  },


  // SESSÕES EM ANDAMENTO

  secaoTitulo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },

  tituloSecao: {
    color: "#242031",
    fontSize: 16,
    fontWeight: "bold",
  },

  verTodas: {
    color: "#001393",
    fontSize: 12,
    fontWeight: "600",
  },

  cartaoSessao: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: "#DDD9E6",
    padding: 12,
    marginBottom: 11,
  },

  imagemSessao: {
    width: 49,
    height: 49,
    borderRadius: 12,
    marginRight: 12,
  },

  infoSessao: {
    flex: 1,
  },

  nomeSessao: {
    color: "#242031",
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 4,
  },

  descricaoSessao: {
    color: "#696575",
    fontSize: 11,
    marginBottom: 7,
  },

  barraProgresso: {
    flexDirection: "row",
    gap: 4,
  },

  barra: {
    height: 4,
    flex: 1,
    borderRadius: 5,
  },

  setaSessao: {
    color: "#696575",
    fontSize: 25,
    marginLeft: 10,
  },


  // MENU INFERIOR - NUVEM VETORIAL

  menuNuvemContainer: {
    width: "95%",
    height: 105,
    alignSelf: "center",
    marginBottom: 4,
    position: "relative",
  },

  nuvemSvg: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  menuNuvemConteudo: {
    position: "absolute",
    bottom: 0,
    left: "7%",
    right: "7%",
    height: 65,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    zIndex: 2,
  },

  menuItem: {
    flex: 1,
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  iconeMenu: {
    width: 23,
    height: 23,
    marginBottom: 4,
  },

  textoMenu: {
    color: "#696575",
    fontSize: 11,
    fontWeight: "500",
  },

  textoMenuAtivo: {
    color: "#001393",
    fontWeight: "bold",
  },

  indicadorAtivo: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: "#98ED0B",
    marginTop: 3,
  },

});
