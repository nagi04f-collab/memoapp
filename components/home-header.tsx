import { Text, View } from 'react-native';

type HomeHeaderSettings = {
    title: string;
}

export function HomeHeader({
    title = 'MemoApp'
}: HomeHeaderSettings) {
    return (
        <View style={{ 
            backgroundColor: '#222A38'
        }}>
            <Text style={{ 
                textAlign: 'center',
                fontSize: 20,
                padding: 15,
                color:'#D21D3A',
                fontWeight: 'bold',
                fontFamily: 'selif',
             }}>{title}</Text>
        </View>
    );
}
