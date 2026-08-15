import { useEffect, useState } from 'react';
import { FlatList, Text, View } from 'react-native';

import { CreateButton } from '@/components/create-new';
import { HomeHeader } from '@/components/home-header';
import { MemoCard } from '@/components/memo-card';
import { setupDatabase } from '@/database/db';

type Memo = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export default function HomeScreen() {
  const [memos , setMemos] = useState<Memo[]>([]);
  useEffect(() => {
    async function checkDatabase() {
      const db = await setupDatabase();
      console.log('Checking database...');
      const rows = await db.getAllAsync<Memo>('SELECT * FROM memos;');
      const memoCount = rows.length;
      console.log(`Number of memos in the database: ${memoCount}`);
      console.log('Memos in the database:', rows);
      setMemos(rows);
    }
    checkDatabase();
  }, []);

  return (
    <View>
      <HomeHeader title="" />
      <Text style ={{ 
        textAlign: 'left',
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 18,
        marginHorizontal: 16,
        color: '#F6D2E3',
       }}>最近のメモ</Text>
       <FlatList
        data={memos}
        renderItem={({ item }) => (
          <MemoCard
            title={item.title}
            content={item.content}
            createdAt={item.created_at}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
      />
      <CreateButton />
    </View>
  );
}