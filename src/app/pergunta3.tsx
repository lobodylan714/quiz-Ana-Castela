import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { router } from 'expo-router';

export default function Pergunta3() {
  
  // ATENÇÃO ALUNOS: Lógica de Pontuação e Navegação!
  // A função abaixo recebe 'true' se o aluno apertou o botão certo, ou 'false' se errou.
  const responder = (acertou: boolean) => {
    
    // ======== DESAFIO PARA A TURMA! ========
    // Neste momento, o botão só leva para a próxima tela, mas não salva a pontuação!
    // Como vocês vão fazer para salvar os acertos e enviar para a próxima tela?
    // 
    // DICA MESTRE: Com o expo-router, você pode passar "params" (informações) na navegação!
    // Exemplo de como poderia ser a lógica:
    // let pontosAtuais = 0;
    // if (acertou) { pontosAtuais = 1; }
    // router.push({ pathname: '/pergunta2', params: { acertos: pontosAtuais } });
    // ========================================

    // Por enquanto, apenas avança para a pergunta 4
    router.push('/pergunta4');
  };

  return (
       <View style={styles.container}>
      <Text style={styles.pergunta}>Pergunta 3 de 10</Text>
      <Text style={styles.pergunta}>
        Quantos irmãos a Ana Castela tem?</Text>

        <TouchableOpacity style={styles.botao} onPress={() => responder(false)}>
          <Text style={styles.textoBotao}>
            A) 2 irmãos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => responder(false)}>
          <Text style={styles.textoBotao}>
            B) 3 irmãos
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => responder(false)}>
          <Text style={styles.textoBotao}>
            C) Ela é filha única
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botao} onPress={() => responder(true)}>
          <Text style={styles.textoBotao}>
            D) 1 irmão
          </Text>
        </TouchableOpacity>
      </View>
  )
}

// Estilização da Tela
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fdf2f8', padding: 20 },
  contador: { fontSize: 16, color: '#be185d', fontWeight: 'bold', marginBottom: 20 },
  imagem: { width: 120, height: 120, marginBottom: 20 }, // Estilo da imagem
  pergunta: { fontSize: 24, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#1f2937' },
  botao: { 
    backgroundColor: '#ec4899', 
    padding: 18, 
    borderRadius: 12, 
    width: '100%', 
    marginBottom: 15, 
    alignItems: 'center',
  },
  textoBotao: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', textAlign: 'center' },
});