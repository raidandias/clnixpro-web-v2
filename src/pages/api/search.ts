import { SearchData } from '@/data/search';
import type { SearchResult } from '@/types';
import type { NextApiRequest, NextApiResponse } from 'next';

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<SearchResult[]>,
) {
  const { searchTerm } = req.body;
  const result = SearchData.filter(
    (data) =>
      data.title.search(new RegExp(searchTerm, 'i')) != -1 ||
      data.content.search(new RegExp(searchTerm, 'i')) != -1 ||
      data.type.search(new RegExp(searchTerm, 'i')) != -1,
  );
  res.status(200).json(result);
}
