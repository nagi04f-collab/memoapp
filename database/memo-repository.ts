import { useEffect, useState } from 'react';

import { setupDatabase } from '@/database/db';

type Memo = {
  id: number;
  title: string;
  content: string;
  created_at: string;
  updated_at: string;
};

export function useGetDatabase() {
  const [memos , setMemos] = useState<Memo[]>([]);
  useEffect(() => {
    async function checkDatabase() {
      const db = await setupDatabase();
    //   console.log('Checking database...');
      const rows = await db.getAllAsync<Memo>('SELECT * FROM memos;');
    //   console.log('Rows fetched from database:', rows);
    //   const memoCount = rows.length;
    //   console.log(`Number of memos in the database: ${memoCount}`);
    //   console.log('Memos in the database:', rows);
      setMemos(rows);
    }
    // console.log('Memos in getDatabase:', memos);
    checkDatabase();
  }, []);

  return memos;
}