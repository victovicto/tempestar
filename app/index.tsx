
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import BacklogLeve from "../src/screens/BacklogLeve";
import EquipeTodasAsVozes from "../src/screens/EquipeTodasAsVozes";
import EscolhaGuiadaDaTecnica from "../src/screens/EscolhaGuiadaDaTecnica";
import Fase1Garoa from "../src/screens/Fase1Garoa";
import Fase2Tempestade from "../src/screens/Fase2Tempestade";
import Fase3Raio from "../src/screens/Fase3Raio";
import Fase4CeuLimpo from "../src/screens/Fase4CeuLimpo";
import FichaDaIdeiaFinal from "../src/screens/FichaDaIdeiaFinal";
import Inicio from "../src/screens/Inicio";
import NovaSessao from "../src/screens/NovaSessao";
import TrilhaDaSessao from "../src/screens/TrilhaDaSessao";

const Stack = createNativeStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Inicio"
        screenOptions={{ headerShown: false }}
      >
        <Stack.Screen name="Inicio" component={Inicio} />
        <Stack.Screen name="BacklogLeve" component={BacklogLeve} />
        <Stack.Screen name="EquipeTodasAsVozes" component={EquipeTodasAsVozes} />
        <Stack.Screen name="EscolhaGuiadaDaTecnica" component={EscolhaGuiadaDaTecnica} />
        <Stack.Screen name="Fase1Garoa" component={Fase1Garoa} />
        <Stack.Screen name="Fase2Tempestade" component={Fase2Tempestade} />
        <Stack.Screen name="Fase3Raio" component={Fase3Raio} />
        <Stack.Screen name="Fase4CeuLimpo" component={Fase4CeuLimpo} />
        <Stack.Screen name="FichaDaIdeiaFinal" component={FichaDaIdeiaFinal} />
        <Stack.Screen name="NovaSessao" component={NovaSessao} />
        <Stack.Screen name="TrilhaDaSessao" component={TrilhaDaSessao} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
