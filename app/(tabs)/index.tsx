import { View, Text } from 'react-native';  

import { HomeHeader } from '@/components/home-header';
import { CreateButton } from '@/components/create-new';
import { MemoCard } from '@/components/memo-card';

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
       <MemoCard
        title="Sample Memo"
        content="This is a sample memo content."
        createdAt="2024-06-01"
      />
      <MemoCard
        title="Another Memo"
        content="This is another sample memo content."
        createdAt="2024-06-02"
      />
      <MemoCard
        title="Third Memo"
        content="This is the third sample memo content."
        createdAt="2024-06-03"
      />
      <CreateButton />
    </View>
  );
}