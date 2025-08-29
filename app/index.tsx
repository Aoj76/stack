import Botao from '@/components/Botao'
import styles from '@/constants/styles'
import { useRouter } from 'expo-router'
import { Text, View } from 'react-native'

// função principal da tela
export default function Index() {
const router = useRouter()
    return (
      // buscar o estilo centralizado do arquivo styles.ts
        <View style={[styles.centralizado, { gap: 10 }]}>
            <Text>Tela Inicial</Text>
            {/* componente de botão personalizado */}
            <Botao onPress={() => {
                router.push('/nova')
            }}>
                <Text style={{ color: '#fff' }}>
                    Ir para Tela Nova
                </Text>
            </Botao>
            </View>
    )
}