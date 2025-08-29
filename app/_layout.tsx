// importando Stack nativo do expo-router -ROTAS

import { Stack } from 'expo-router';
//Função principal do layout  
export default function Layout(){ 
  return(
    //retirando a visualização do cabeçalho
    <Stack sreenOptions={{ headerShown: false}}>
      {/* Chamar a tela inicial */}
      <Stack.Screen name="index"/>
      </Stack>  
       )
      }