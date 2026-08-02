import { View, Text } from 'react-native';  

import { HomeHeader } from '@/components/home-header';
import { CreateButton } from '@/components/create-new';

export default function HomeScreen() {
  return (
    <View>
      <HomeHeader title={'Your Memos'} />
      <Text style ={{ 
        textAlign: 'left',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 18,
        marginHorizontal: 16,
        color: '#F6D2E3',
       }}>最近のメモ</Text>
      <CreateButton />
    </View>
  );
}